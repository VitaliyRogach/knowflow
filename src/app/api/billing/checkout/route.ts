import { NextRequest, NextResponse } from "next/server";
import { upgradePlan } from "@/lib/billing/usage";
import { PLANS, type PlanId } from "@/lib/plans";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { planId } = await request.json();

    if (!planId || !PLANS[planId as PlanId]) {
      return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
    }

    const plan = PLANS[planId as PlanId];
    const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

    // Mock Stripe checkout — redirects to success page
    const checkoutUrl = `${appUrl}/checkout?plan=${planId}`;

    return NextResponse.json({
      url: checkoutUrl,
      mock: true,
      plan: plan.name,
      price: plan.price,
      message: `Mock checkout for ${plan.name} ($${plan.price}/mo). In production, this would redirect to Stripe.`,
    });
  } catch (error) {
    console.error("Checkout error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { planId } = await request.json();

    if (!planId || !PLANS[planId as PlanId]) {
      return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
    }

    const success = await upgradePlan(user.id, planId as PlanId);

    if (!success) {
      return NextResponse.json({ error: "Failed to upgrade" }, { status: 500 });
    }

    return NextResponse.json({ success: true, plan: planId });
  } catch (error) {
    console.error("Upgrade error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
