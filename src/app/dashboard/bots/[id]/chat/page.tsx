import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ChatInterface } from "@/components/chat/chat-interface";
import { getPlan } from "@/lib/plans";
import { createClient } from "@/lib/supabase/server";

export default async function BotChatPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: bot } = await supabase
    .from("chatbots")
    .select("*")
    .eq("id", id)
    .eq("user_id", user!.id)
    .single();

  if (!bot) notFound();

  const { data: profile } = await supabase
    .from("profiles")
    .select("plan")
    .eq("id", user!.id)
    .single();

  const plan = getPlan(profile?.plan ?? "free");

  return (
    <div className="flex h-screen flex-col p-8">
      <div className="mb-4 flex items-center gap-4">
        <Link
          href={`/dashboard/bots/${id}`}
          className="flex items-center gap-1 text-sm text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to {bot.name}
        </Link>
      </div>

      <div className="mx-auto w-full max-w-3xl flex-1">
        <ChatInterface
          chatbotId={bot.id}
          welcomeMessage={bot.welcome_message}
          accentColor={bot.accent_color}
          source="app"
          showBranding={!plan.limits.customBranding}
          className="h-full min-h-[600px]"
        />
      </div>
    </div>
  );
}
