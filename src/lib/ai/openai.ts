import OpenAI from "openai";

function getOpenAI() {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return null;
  return new OpenAI({ apiKey });
}

export async function createEmbedding(text: string): Promise<number[] | null> {
  const openai = getOpenAI();
  if (!openai) return null;

  const response = await openai.embeddings.create({
    model: "text-embedding-3-small",
    input: text.slice(0, 8000),
  });

  return response.data[0].embedding;
}

export async function createEmbeddings(texts: string[]): Promise<(number[] | null)[]> {
  const openai = getOpenAI();
  if (!openai) return texts.map(() => null);

  const response = await openai.embeddings.create({
    model: "text-embedding-3-small",
    input: texts.map((t) => t.slice(0, 8000)),
  });

  return response.data.map((d) => d.embedding);
}

export async function generateChatResponse(
  systemPrompt: string,
  messages: { role: "user" | "assistant"; content: string }[],
  context: string
): Promise<string> {
  const openai = getOpenAI();

  if (!openai) {
    return mockChatResponse(messages[messages.length - 1]?.content ?? "", context);
  }

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: `${systemPrompt}\n\nUse the following context from company documents to answer questions. If the answer is not in the context, say you don't have that information and suggest contacting support.\n\nContext:\n${context}`,
      },
      ...messages,
    ],
    max_tokens: 800,
    temperature: 0.3,
  });

  return (
    response.choices[0]?.message?.content ??
    "Sorry, I couldn't generate a response. Please try again."
  );
}

function mockChatResponse(question: string, context: string): string {
  if (!context.trim()) {
    return "I don't have any knowledge base documents loaded yet. Please upload company docs so I can answer your questions.";
  }

  const contextPreview = context.slice(0, 400).trim();
  return `Based on your knowledge base, here's what I found:\n\n${contextPreview}${context.length > 400 ? "..." : ""}\n\n*(Demo mode: add OPENAI_API_KEY for full AI responses)*\n\nYou asked: "${question}"`;
}
