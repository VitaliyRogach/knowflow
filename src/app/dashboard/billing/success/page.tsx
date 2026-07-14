"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PLANS, type PlanId } from "@/lib/plans";

function SuccessContent() {
  const searchParams = useSearchParams();
  const planId = (searchParams.get("plan") as PlanId) ?? "pro";
  const plan = PLANS[planId] ?? PLANS.pro;

  return (
    <div className="text-center py-12">
      <CheckCircle className="mx-auto h-16 w-16 text-green-500" />
      <h1 className="mt-6 text-2xl font-bold text-slate-900">
        Welcome to {plan.name}!
      </h1>
      <p className="mt-2 text-slate-600">
        Your plan has been upgraded. Mock payment of ${plan.price}/mo processed
        successfully.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Button href="/dashboard">Go to dashboard</Button>
        <Button href="/dashboard/bots/new" variant="outline">
          Create chatbot
        </Button>
      </div>
    </div>
  );
}

export default function BillingSuccessPage() {
  return (
    <div className="mx-auto max-w-lg p-8">
      <Suspense>
        <SuccessContent />
      </Suspense>
    </div>
  );
}
