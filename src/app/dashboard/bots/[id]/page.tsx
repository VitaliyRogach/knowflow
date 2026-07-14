import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MessageSquare } from "lucide-react";
import { BotDetailClient } from "@/components/dashboard/bot-detail-client";
import { Button } from "@/components/ui/button";
import { getPlan } from "@/lib/plans";
import { createClient } from "@/lib/supabase/server";

export default async function BotDetailPage({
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

  const { data: documents } = await supabase
    .from("documents")
    .select("*")
    .eq("chatbot_id", id)
    .order("created_at", { ascending: false });

  const { data: profile } = await supabase
    .from("profiles")
    .select("plan")
    .eq("id", user!.id)
    .single();

  const plan = getPlan(profile?.plan ?? "free");

  return (
    <div className="p-8">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link
            href="/dashboard"
            className="flex items-center gap-1 text-sm text-slate-500 hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{bot.name}</h1>
            {bot.description && (
              <p className="text-slate-600">{bot.description}</p>
            )}
          </div>
        </div>
        <Button href={`/dashboard/bots/${id}/chat`}>
          <MessageSquare className="h-4 w-4" />
          Open chat
        </Button>
      </div>

      <BotDetailClient
        bot={bot}
        documents={documents ?? []}
        canUpload={(documents?.length ?? 0) < plan.limits.documents}
        canEmbed={plan.limits.embedWidget}
        showBranding={!plan.limits.customBranding}
      />
    </div>
  );
}
