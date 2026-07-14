export type PlanId = "free" | "pro" | "business";

export interface Plan {
  id: PlanId;
  name: string;
  price: number;
  interval: "month";
  description: string;
  features: string[];
  limits: {
    chatbots: number;
    documents: number;
    messagesPerMonth: number;
    embedWidget: boolean;
    customBranding: boolean;
    analytics: boolean;
  };
  highlighted?: boolean;
}

export const PLANS: Record<PlanId, Plan> = {
  free: {
    id: "free",
    name: "Starter",
    price: 0,
    interval: "month",
    description: "Perfect for trying KnowFlow with a single chatbot.",
    features: [
      "1 chatbot",
      "Up to 5 documents",
      "100 messages / month",
      "In-app chat interface",
    ],
    limits: {
      chatbots: 1,
      documents: 5,
      messagesPerMonth: 100,
      embedWidget: false,
      customBranding: false,
      analytics: false,
    },
  },
  pro: {
    id: "pro",
    name: "Pro",
    price: 29,
    interval: "month",
    description: "For growing teams that need embeddable support bots.",
    features: [
      "5 chatbots",
      "Up to 50 documents",
      "5,000 messages / month",
      "Embeddable website widget",
      "Usage analytics",
      "Email support",
    ],
    limits: {
      chatbots: 5,
      documents: 50,
      messagesPerMonth: 5000,
      embedWidget: true,
      customBranding: false,
      analytics: true,
    },
    highlighted: true,
  },
  business: {
    id: "business",
    name: "Business",
    price: 99,
    interval: "month",
    description: "Unlimited scale for customer-facing support at scale.",
    features: [
      "Unlimited chatbots",
      "Unlimited documents",
      "50,000 messages / month",
      "Custom widget branding",
      "Usage analytics",
      "Priority support",
    ],
    limits: {
      chatbots: Infinity,
      documents: Infinity,
      messagesPerMonth: 50000,
      embedWidget: true,
      customBranding: true,
      analytics: true,
    },
  },
};

export function getPlan(planId: string): Plan {
  return PLANS[planId as PlanId] ?? PLANS.free;
}

export function isWithinLimit(current: number, limit: number): boolean {
  if (limit === Infinity) return true;
  return current < limit;
}
