import { NextRequest, NextResponse } from "next/server";
import { createEmbedding, generateChatResponse } from "@/lib/ai/openai";
import {
  canSendMessage,
  getProfile,
  incrementMessageCount,
  canUseEmbedWidget,
} from "@/lib/billing/usage";
import { createClient, createServiceClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { chatbotId, publicId, message, sessionId, source = "app", history = [] } = body;

    if (!message?.trim()) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    const supabase = await createServiceClient();

    let chatbot;
    if (publicId) {
      const { data } = await supabase
        .from("chatbots")
        .select("*")
        .eq("public_id", publicId)
        .eq("is_public", true)
        .single();
      chatbot = data;
    } else if (chatbotId) {
      const { data } = await supabase
        .from("chatbots")
        .select("*")
        .eq("id", chatbotId)
        .single();
      chatbot = data;
    }

    if (!chatbot) {
      return NextResponse.json({ error: "Chatbot not found" }, { status: 404 });
    }

    if (source === "app" && chatbotId) {
      const authClient = await createClient();
      const {
        data: { user },
      } = await authClient.auth.getUser();

      if (!user || user.id !== chatbot.user_id) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
    }

    const profile = await getProfile(chatbot.user_id);
    if (!profile) {
      return NextResponse.json({ error: "Owner not found" }, { status: 404 });
    }

    if (source === "widget" && !(await canUseEmbedWidget(profile.plan))) {
      return NextResponse.json(
        { error: "Embed widget requires a Pro plan or higher." },
        { status: 403 }
      );
    }

    if (!(await canSendMessage(profile))) {
      return NextResponse.json(
        { error: "Monthly message limit reached. Please upgrade your plan." },
        { status: 429 }
      );
    }

    let context = "";
    const queryEmbedding = await createEmbedding(message);

    if (queryEmbedding) {
      const { data: matches } = await supabase.rpc("match_document_chunks", {
        query_embedding: queryEmbedding,
        match_count: 5,
        filter_bot_id: chatbot.id,
      });

      if (matches?.length) {
        context = matches.map((m: { content: string }) => m.content).join("\n\n---\n\n");
      }
    } else {
      const { data: chunks } = await supabase
        .from("document_chunks")
        .select("content")
        .eq("chatbot_id", chatbot.id)
        .limit(5);

      context = chunks?.map((c) => c.content).join("\n\n---\n\n") ?? "";
    }

    const systemPrompt = `You are ${chatbot.name}, a helpful AI assistant for customer support. Be concise, friendly, and accurate. Only answer based on the provided context.`;

    const reply = await generateChatResponse(
      systemPrompt,
      [...history, { role: "user" as const, content: message }],
      context
    );

    await supabase.from("chat_messages").insert([
      {
        chatbot_id: chatbot.id,
        session_id: sessionId ?? crypto.randomUUID(),
        role: "user",
        content: message,
        source,
      },
      {
        chatbot_id: chatbot.id,
        session_id: sessionId ?? crypto.randomUUID(),
        role: "assistant",
        content: reply,
        source,
      },
    ]);

    await incrementMessageCount(chatbot.user_id);

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Chat error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
