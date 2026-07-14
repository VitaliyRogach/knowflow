import Link from "next/link";
import { Bot, FileText, MessageSquare, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getPlan } from "@/lib/plans";
import { createClient } from "@/lib/supabase/server";
import { formatDate } from "@/lib/utils";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user!.id)
    .single();

  const { data: chatbots } = await supabase
    .from("chatbots")
    .select("*, documents(count)")
    .eq("user_id", user!.id)
    .order("created_at", { ascending: false });

  const plan = getPlan(profile?.plan ?? "free");

  return (
    <div className="p-8">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Your chatbots</h1>
          <p className="mt-1 text-slate-600">
            Build, test, and embed AI support bots from your docs.
          </p>
        </div>
        <Button href="/dashboard/bots/new">
          <Plus className="h-4 w-4" />
          New chatbot
        </Button>
      </div>

      {/* Usage stats */}
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Messages this month</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            {profile?.messages_used ?? 0}
            <span className="text-base font-normal text-slate-400">
              {" "}
              / {plan.limits.messagesPerMonth.toLocaleString()}
            </span>
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Chatbots</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            {chatbots?.length ?? 0}
            <span className="text-base font-normal text-slate-400">
              {" "}
              / {plan.limits.chatbots === Infinity ? "∞" : plan.limits.chatbots}
            </span>
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Current plan</p>
          <p className="mt-1 text-2xl font-bold capitalize text-slate-900">
            {plan.name}
          </p>
        </div>
      </div>

      {/* Chatbot list */}
      <div className="mt-8">
        {!chatbots?.length ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
              <Bot className="h-7 w-7" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-slate-900">
              Create your first chatbot
            </h3>
            <p className="mx-auto mt-2 max-w-sm text-sm text-slate-600">
              Upload company docs and turn them into an AI assistant your
              customers can chat with.
            </p>
            <Button href="/dashboard/bots/new" className="mt-6">
              <Plus className="h-4 w-4" />
              Create chatbot
            </Button>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {chatbots.map((bot) => {
              const docCount =
                (bot.documents as { count: number }[])?.[0]?.count ?? 0;
              return (
                <Link
                  key={bot.id}
                  href={`/dashboard/bots/${bot.id}`}
                  className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-600/5"
                >
                  <div className="flex items-start justify-between">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-xl text-white"
                      style={{ backgroundColor: bot.accent_color }}
                    >
                      <Bot className="h-5 w-5" />
                    </div>
                    <span className="text-xs text-slate-400">
                      {formatDate(bot.created_at)}
                    </span>
                  </div>
                  <h3 className="mt-4 font-semibold text-slate-900 group-hover:text-indigo-600">
                    {bot.name}
                  </h3>
                  {bot.description && (
                    <p className="mt-1 line-clamp-2 text-sm text-slate-600">
                      {bot.description}
                    </p>
                  )}
                  <div className="mt-4 flex items-center gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <FileText className="h-3.5 w-3.5" />
                      {docCount} docs
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageSquare className="h-3.5 w-3.5" />
                      Chat
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
