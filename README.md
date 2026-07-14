# KnowFlow — Embeddable Chatbot Builder

MVP SaaS product: upload company docs → AI chatbot → embed on your website.

## Features

- **Landing page** with product showcase and pricing
- **Auth** via Supabase (email/password)
- **Chatbot builder** — create bots, upload docs (.txt, .md, .csv, .json)
- **RAG chat** — vector search over document chunks + OpenAI responses
- **In-app chat** — ChatGPT-like interface
- **Embeddable widget** — one-line script or iframe (Pro+ plans)
- **Pricing tiers** — Free / Pro ($29) / Business ($99) with gated features
- **Mock billing** — checkout flow simulating Stripe

## Stack

- **Next.js 16** (App Router, TypeScript)
- **Supabase** — auth, PostgreSQL, pgvector
- **OpenAI** — embeddings (`text-embedding-3-small`) + chat (`gpt-4o-mini`)
- **Tailwind CSS**

## Quick start

### 1. Clone & install

```bash
npm install
```

### 2. Set up Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Run the SQL migration from `supabase/migrations/001_initial.sql` in the SQL Editor
3. Enable email auth in Authentication → Providers
4. Copy your project URL and keys

### 3. Environment variables

```bash
cp .env.example .env.local
```

Fill in:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
OPENAI_API_KEY=sk-...                    # optional — demo mode works without it
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

> Without `OPENAI_API_KEY`, the app runs in demo mode with basic context retrieval and mock responses.

### 4. Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Demo flow

1. Sign up → create a chatbot
2. Upload `sample-docs/faq.txt` (included)
3. Open chat → ask "What's your refund policy?"
4. Upgrade to Pro (mock checkout) → copy embed script
5. Open `/demo.html` to see the widget in action

## Pricing tiers

| Feature | Starter (Free) | Pro ($29/mo) | Business ($99/mo) |
|---------|---------------|--------------|-------------------|
| Chatbots | 1 | 5 | Unlimited |
| Documents | 5 | 50 | Unlimited |
| Messages/mo | 100 | 5,000 | 50,000 |
| Embed widget | ✗ | ✓ | ✓ |
| Custom branding | ✗ | ✗ | ✓ |

## Project structure

```
src/
  app/
    page.tsx              # Landing page
    dashboard/            # Authenticated app
    embed/[publicId]/     # Widget iframe
    api/
      chat/               # RAG chat endpoint
      documents/upload/   # Doc processing
      billing/checkout/   # Mock Stripe
      widget/             # Embed script
  components/
    chat/                 # ChatInterface
    dashboard/            # Dashboard UI
  lib/
    plans.ts              # Pricing & limits
    ai/openai.ts          # Embeddings + chat
    billing/usage.ts      # Plan gating
supabase/migrations/      # Database schema
sample-docs/              # Demo content
```

## Presentation & submission

- **Written tutorial:** `docs/TUTORIAL.md` (with screenshot placeholders)
- **Video script:** `docs/VIDEO_SCRIPT.ru.md`
- **How to submit to Paralect:** `docs/SUBMISSION.md`

Record a 3–5 min Loom walkthrough (preferred) or submit the written tutorial.

## License

MIT — built as a test assignment demo.
