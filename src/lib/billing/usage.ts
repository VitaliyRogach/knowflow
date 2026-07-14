import { getPlan, type PlanId } from "@/lib/plans";
import type { Profile } from "@/lib/types";
import { createServiceClient } from "@/lib/supabase/server";

export async function getProfile(userId: string): Promise<Profile | null> {
  const supabase = await createServiceClient();
  const { data } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .single();
  return data;
}

export async function resetMessagesIfNeeded(profile: Profile): Promise<Profile> {
  const resetAt = new Date(profile.messages_reset_at);
  if (resetAt > new Date()) return profile;

  const supabase = await createServiceClient();
  const nextReset = new Date();
  nextReset.setMonth(nextReset.getMonth() + 1);
  nextReset.setDate(1);

  const { data } = await supabase
    .from("profiles")
    .update({
      messages_used: 0,
      messages_reset_at: nextReset.toISOString(),
    })
    .eq("id", profile.id)
    .select()
    .single();

  return data ?? profile;
}

export async function canSendMessage(profile: Profile): Promise<boolean> {
  const updated = await resetMessagesIfNeeded(profile);
  const plan = getPlan(updated.plan);
  return updated.messages_used < plan.limits.messagesPerMonth;
}

export async function incrementMessageCount(userId: string): Promise<void> {
  const supabase = await createServiceClient();
  const profile = await getProfile(userId);
  if (!profile) return;

  await supabase
    .from("profiles")
    .update({ messages_used: profile.messages_used + 1 })
    .eq("id", userId);
}

export async function canCreateChatbot(userId: string): Promise<boolean> {
  const supabase = await createServiceClient();
  const profile = await getProfile(userId);
  if (!profile) return false;

  const plan = getPlan(profile.plan);
  const { count } = await supabase
    .from("chatbots")
    .select("*", { count: "exact", head: true })
    .eq("user_id", userId);

  return (count ?? 0) < plan.limits.chatbots;
}

export async function canUploadDocument(
  userId: string,
  chatbotId: string
): Promise<boolean> {
  const supabase = await createServiceClient();
  const profile = await getProfile(userId);
  if (!profile) return false;

  const plan = getPlan(profile.plan);
  const { count } = await supabase
    .from("documents")
    .select("*", { count: "exact", head: true })
    .eq("chatbot_id", chatbotId);

  return (count ?? 0) < plan.limits.documents;
}

export async function canUseEmbedWidget(planId: PlanId): Promise<boolean> {
  return getPlan(planId).limits.embedWidget;
}

export async function upgradePlan(userId: string, planId: PlanId): Promise<boolean> {
  const supabase = await createServiceClient();
  const { error } = await supabase
    .from("profiles")
    .update({ plan: planId, updated_at: new Date().toISOString() })
    .eq("id", userId);

  return !error;
}
