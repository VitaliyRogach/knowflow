import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { name, description, welcome_message, accent_color } = await request.json();

    if (!name?.trim()) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 });
    }

    const { canCreateChatbot } = await import("@/lib/billing/usage");
    if (!(await canCreateChatbot(user.id))) {
      return NextResponse.json(
        { error: "Chatbot limit reached. Upgrade your plan." },
        { status: 403 }
      );
    }

    const { data, error } = await supabase
      .from("chatbots")
      .insert({
        user_id: user.id,
        name: name.trim(),
        description: description?.trim() || null,
        welcome_message:
          welcome_message?.trim() || "Hi! How can I help you today?",
        accent_color: accent_color || "#6366f1",
      })
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ chatbot: data });
  } catch (error) {
    console.error("Create bot error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
