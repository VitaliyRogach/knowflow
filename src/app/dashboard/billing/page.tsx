import { BillingClient } from "@/components/dashboard/billing-client";
import { createClient } from "@/lib/supabase/server";
import type { PlanId } from "@/lib/plans";

export default async function BillingPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user!.id)
    .single();

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-slate-900">Billing & plans</h1>
      <p className="mt-1 text-slate-600">
        Manage your subscription and usage limits.
      </p>

      <div className="mt-8">
        <BillingClient
          currentPlan={(profile?.plan as PlanId) ?? "free"}
          messagesUsed={profile?.messages_used ?? 0}
        />
      </div>
    </div>
  );
}
