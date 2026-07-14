import { notFound } from "next/navigation";
import { ChatInterface } from "@/components/chat/chat-interface";
import { getPlan } from "@/lib/plans";
import { createServiceClient } from "@/lib/supabase/server";

export default async function EmbedPage({
  params,
}: {
  params: Promise<{ publicId: string }>;
}) {
  const { publicId } = await params;
  const supabase = await createServiceClient();

  const { data: bot } = await supabase
    .from("chatbots")
    .select("*")
    .eq("public_id", publicId)
    .eq("is_public", true)
    .single();

  if (!bot) notFound();

  const { data: profile } = await supabase
    .from("profiles")
    .select("plan")
    .eq("id", bot.user_id)
    .single();

  const plan = getPlan(profile?.plan ?? "free");

  if (!plan.limits.embedWidget) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50 p-6 text-center">
        <div>
          <p className="font-medium text-slate-900">Widget unavailable</p>
          <p className="mt-1 text-sm text-slate-600">
            This chatbot&apos;s owner needs a Pro plan to use the embed widget.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-white p-2">
      <ChatInterface
        chatbotId={bot.id}
        publicId={bot.public_id}
        welcomeMessage={bot.welcome_message}
        accentColor={bot.accent_color}
        source="widget"
        showBranding={!plan.limits.customBranding}
        className="h-full border-0 shadow-none"
      />
    </div>
  );
}
