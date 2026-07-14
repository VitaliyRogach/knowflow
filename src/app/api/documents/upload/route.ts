import { NextRequest, NextResponse } from "next/server";
import { createEmbeddings } from "@/lib/ai/openai";
import { chunkText, parseUploadedFile } from "@/lib/documents/chunk";
import { canUploadDocument } from "@/lib/billing/usage";
import { createClient, createServiceClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const chatbotId = formData.get("chatbotId") as string;
    const pastedContent = formData.get("content") as string | null;

    if (!chatbotId) {
      return NextResponse.json({ error: "Chatbot ID required" }, { status: 400 });
    }

    const serviceClient = await createServiceClient();

    const { data: chatbot } = await serviceClient
      .from("chatbots")
      .select("id, user_id")
      .eq("id", chatbotId)
      .eq("user_id", user.id)
      .single();

    if (!chatbot) {
      return NextResponse.json({ error: "Chatbot not found" }, { status: 404 });
    }

    if (!(await canUploadDocument(user.id, chatbotId))) {
      return NextResponse.json(
        { error: "Document limit reached. Upgrade your plan to upload more." },
        { status: 403 }
      );
    }

    let filename = "pasted-content.txt";
    let rawContent = pastedContent ?? "";

    if (file) {
      filename = file.name;
      rawContent = await file.text();
    }

    if (!rawContent.trim()) {
      return NextResponse.json({ error: "No content provided" }, { status: 400 });
    }

    const content = parseUploadedFile(filename, rawContent);
    const chunks = chunkText(content);

    if (chunks.length === 0) {
      return NextResponse.json(
        { error: "Could not extract meaningful content from file" },
        { status: 400 }
      );
    }

    const { data: document, error: docError } = await serviceClient
      .from("documents")
      .insert({
        chatbot_id: chatbotId,
        filename,
        content: content.slice(0, 50000),
        chunk_count: chunks.length,
        status: "processing",
      })
      .select()
      .single();

    if (docError || !document) {
      return NextResponse.json({ error: "Failed to save document" }, { status: 500 });
    }

    const embeddings = await createEmbeddings(chunks);

    const chunkRows = chunks.map((chunk, index) => ({
      document_id: document.id,
      chatbot_id: chatbotId,
      content: chunk,
      embedding: embeddings[index],
      chunk_index: index,
    }));

    const { error: chunkError } = await serviceClient
      .from("document_chunks")
      .insert(chunkRows);

    if (chunkError) {
      await serviceClient
        .from("documents")
        .update({ status: "error" })
        .eq("id", document.id);
      return NextResponse.json({ error: "Failed to process document" }, { status: 500 });
    }

    await serviceClient
      .from("documents")
      .update({ status: "ready" })
      .eq("id", document.id);

    return NextResponse.json({
      document: { ...document, status: "ready" },
      chunksCreated: chunks.length,
    });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
