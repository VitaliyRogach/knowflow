"use client";

import { useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PLANS, type PlanId } from "@/lib/plans";

interface BillingClientProps {
  currentPlan: PlanId;
  messagesUsed: number;
}

export function BillingClient({ currentPlan, messagesUsed }: BillingClientProps) {
  const [loading, setLoading] = useState<PlanId | null>(null);

  async function handleUpgrade(planId: PlanId) {
    if (planId === currentPlan) return;
    setLoading(planId);

    const res = await fetch("/api/billing/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ planId }),
    });

    const data = await res.json();

    if (data.url) {
      window.location.href = data.url;
    } else {
      setLoading(null);
    }
  }

  return (
    <div className="grid gap-6 md:grid-cols-3">
      {Object.values(PLANS).map((plan) => {
        const isCurrent = plan.id === currentPlan;
        return (
          <div
            key={plan.id}
            className={`relative flex flex-col rounded-2xl border p-6 ${
              plan.highlighted
                ? "border-indigo-600 bg-indigo-50/30"
                : "border-slate-200 bg-white"
            } ${isCurrent ? "ring-2 ring-indigo-600" : ""}`}
          >
            {isCurrent && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-indigo-600 px-3 py-1 text-xs font-medium text-white">
                Current plan
              </span>
            )}
            <h3 className="text-lg font-semibold">{plan.name}</h3>
            <p className="mt-2 text-3xl font-bold">
              ${plan.price}
              {plan.price > 0 && (
                <span className="text-base font-normal text-slate-500">/mo</span>
              )}
            </p>
            <ul className="mt-6 flex-1 space-y-2">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-slate-700">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
                  {f}
                </li>
              ))}
            </ul>
            <Button
              className="mt-6 w-full"
              variant={isCurrent ? "outline" : "primary"}
              disabled={isCurrent || loading !== null}
              onClick={() => handleUpgrade(plan.id)}
            >
              {loading === plan.id ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : isCurrent ? (
                "Current plan"
              ) : plan.price === 0 ? (
                "Downgrade"
              ) : (
                `Upgrade to ${plan.name}`
              )}
            </Button>
          </div>
        );
      })}

      <div className="md:col-span-3 rounded-2xl border border-slate-200 bg-white p-6">
        <h3 className="font-semibold text-slate-900">Usage this month</h3>
        <p className="mt-2 text-sm text-slate-600">
          {messagesUsed.toLocaleString()} messages used of{" "}
          {PLANS[currentPlan].limits.messagesPerMonth.toLocaleString()} included
          in your {PLANS[currentPlan].name} plan.
        </p>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-indigo-600 transition-all"
            style={{
              width: `${Math.min(
                100,
                (messagesUsed / PLANS[currentPlan].limits.messagesPerMonth) * 100
              )}%`,
            }}
          />
        </div>
        <p className="mt-4 text-xs text-slate-500">
          Billing is mocked for this demo. In production, Stripe handles
          checkout, subscriptions, and webhooks.
        </p>
      </div>
    </div>
  );
}
