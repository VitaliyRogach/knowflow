"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { CreditCard, Loader2, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PLANS, type PlanId } from "@/lib/plans";

function CheckoutForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const planId = (searchParams.get("plan") as PlanId) ?? "pro";
  const plan = PLANS[planId] ?? PLANS.pro;

  const [loading, setLoading] = useState(false);

  if (!PLANS[planId]) {
    return (
      <div className="p-8 text-center">
        <p className="text-red-600">Invalid plan</p>
        <Button href="/dashboard/billing" className="mt-4">
          Back to billing
        </Button>
      </div>
    );
  }

  async function handlePay(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    const res = await fetch("/api/billing/checkout", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ planId }),
    });

    if (res.ok) {
      router.push(`/dashboard/billing/success?plan=${planId}`);
    } else {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-6">
      <div className="mx-auto max-w-md">
        <div className="mb-6 flex items-center justify-center gap-2 text-slate-600">
          <Lock className="h-4 w-4" />
          <span className="text-sm">Secure checkout (test mode)</span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white shadow-lg">
          <div className="border-b border-slate-100 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Subscribe to</p>
                <h1 className="text-xl font-bold text-slate-900">
                  KnowFlow {plan.name}
                </h1>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-slate-900">
                  ${plan.price}
                </p>
                <p className="text-xs text-slate-500">/ month</p>
              </div>
            </div>
          </div>

          <form onSubmit={handlePay} className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700">
                Email
              </label>
              <input
                type="email"
                defaultValue="you@company.com"
                className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm"
                readOnly
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">
                Card number
              </label>
              <div className="relative mt-1">
                <CreditCard className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  defaultValue="4242 4242 4242 4242"
                  className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm"
                  readOnly
                />
              </div>
              <p className="mt-1 text-xs text-slate-500">
                Test card — no real charge
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700">
                  Expiry
                </label>
                <input
                  type="text"
                  defaultValue="12/28"
                  className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm"
                  readOnly
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">
                  CVC
                </label>
                <input
                  type="text"
                  defaultValue="123"
                  className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm"
                  readOnly
                />
              </div>
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                `Pay $${plan.price}/mo`
              )}
            </Button>
          </form>

          <div className="border-t border-slate-100 bg-slate-50 px-6 py-4 rounded-b-2xl">
            <p className="text-center text-xs text-slate-500">
              Mock Stripe checkout for demo. In production, this redirects to
              Stripe Checkout with webhooks for subscription management.
            </p>
          </div>
        </div>

        <div className="mt-4 text-center">
          <button
            onClick={() => router.push("/dashboard/billing")}
            className="text-sm text-slate-500 hover:text-slate-700"
          >
            ← Cancel and go back
          </button>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
        </div>
      }
    >
      <CheckoutForm />
    </Suspense>
  );
}
