export type PlanId = "free" | "pro" | "business";

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  plan: PlanId;
  messages_used: number;
  messages_reset_at: string;
  stripe_customer_id: string | null;
  created_at: string;
}

export interface Chatbot {
  id: string;
  user_id: string;
  name: string;
  description: string | null;
  welcome_message: string;
  accent_color: string;
  public_id: string;
  is_public: boolean;
  created_at: string;
  updated_at: string;
}

export interface Document {
  id: string;
  chatbot_id: string;
  filename: string;
  content: string;
  chunk_count: number;
  status: "processing" | "ready" | "error";
  created_at: string;
}

export interface ChatMessage {
  id: string;
  chatbot_id: string;
  session_id: string;
  role: "user" | "assistant";
  content: string;
  source: "app" | "widget";
  created_at: string;
}
