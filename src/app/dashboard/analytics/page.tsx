import Link from "next/link";
import { BarChart3, Globe, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getPlan } from "@/lib/plans";
import { createClient } from "@/lib/supabase/server";

export default async function AnalyticsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from("profiles")
    .select("plan")
    .eq("id", user!.id)
    .single();

  const plan = getPlan(profile?.plan ?? "free");

  if (!plan.limits.analytics) {
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold text-slate-900">Analytics</h1>
        <div className="mt-8 max-w-lg rounded-2xl border border-amber-200 bg-amber-50 p-8 text-center">
          <BarChart3 className="mx-auto h-10 w-10 text-amber-600" />
          <h2 className="mt-4 text-lg font-semibold text-amber-900">
            Analytics available on Pro
          </h2>
          <p className="mt-2 text-sm text-amber-800">
            Track message volume, widget vs in-app usage, and per-bot performance.
          </p>
          <Button href="/dashboard/billing" className="mt-6">
            Upgrade to Pro
          </Button>
        </div>
      </div>
    );
  }

  const { data: chatbots } = await supabase
    .from("chatbots")
    .select("id, name")
    .eq("user_id", user!.id);

  const botIds = chatbots?.map((b) => b.id) ?? [];

  let messages: { source: string; chatbot_id: string; created_at: string }[] = [];
  if (botIds.length > 0) {
    const { data } = await supabase
      .from("chat_messages")
      .select("source, chatbot_id, created_at")
      .in("chatbot_id", botIds)
      .eq("role", "user");
    messages = data ?? [];
  }

  const appCount = messages.filter((m) => m.source === "app").length;
  const widgetCount = messages.filter((m) => m.source === "widget").length;
  const total = messages.length;

  const perBot = chatbots?.map((bot) => ({
    name: bot.name,
    count: messages.filter((m) => m.chatbot_id === bot.id).length,
  })) ?? [];

  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    const key = date.toISOString().slice(0, 10);
    const count = messages.filter(
      (m) => m.created_at.slice(0, 10) === key
    ).length;
    return {
      label: date.toLocaleDateString("en-US", { weekday: "short" }),
      count,
    };
  });

  const maxDay = Math.max(...last7Days.map((d) => d.count), 1);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-slate-900">Analytics</h1>
      <p className="mt-1 text-slate-600">
        Message volume and channel breakdown for your chatbots.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <MessageSquare className="h-4 w-4" />
            Total messages
          </div>
          <p className="mt-2 text-3xl font-bold text-slate-900">{total}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <MessageSquare className="h-4 w-4" />
            In-app chat
          </div>
          <p className="mt-2 text-3xl font-bold text-slate-900">{appCount}</p>
          <p className="text-xs text-slate-500">
            {total > 0 ? Math.round((appCount / total) * 100) : 0}% of total
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Globe className="h-4 w-4" />
            Widget
          </div>
          <p className="mt-2 text-3xl font-bold text-slate-900">{widgetCount}</p>
          <p className="text-xs text-slate-500">
            {total > 0 ? Math.round((widgetCount / total) * 100) : 0}% of total
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="font-semibold text-slate-900">Last 7 days</h3>
          <div className="mt-6 flex items-end justify-between gap-2 h-32">
            {last7Days.map((day) => (
              <div key={day.label} className="flex flex-1 flex-col items-center gap-2">
                <div
                  className="w-full rounded-t-md bg-indigo-500 transition-all"
                  style={{
                    height: `${Math.max(8, (day.count / maxDay) * 100)}%`,
                    minHeight: day.count > 0 ? "12px" : "4px",
                    opacity: day.count > 0 ? 1 : 0.2,
                  }}
                />
                <span className="text-xs text-slate-500">{day.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="font-semibold text-slate-900">Messages per chatbot</h3>
          {perBot.length === 0 ? (
            <p className="mt-4 text-sm text-slate-500">No chatbots yet.</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {perBot.map((bot) => (
                <li key={bot.name} className="flex items-center justify-between">
                  <span className="text-sm text-slate-700">{bot.name}</span>
                  <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-sm font-medium text-indigo-700">
                    {bot.count}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <p className="mt-6 text-xs text-slate-500">
        Analytics based on user messages stored in your account.{" "}
        <Link href="/dashboard/billing" className="text-indigo-600 hover:underline">
          View plan limits
        </Link>
      </p>
    </div>
  );
}
