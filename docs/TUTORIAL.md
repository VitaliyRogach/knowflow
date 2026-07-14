# KnowFlow — Product Walkthrough

Written tutorial for the Embeddable Chatbot Builder test assignment (Paralect Product Academy).

**Live demo:** [your-vercel-url]  
**GitHub:** [your-repo-url]

---

## What is KnowFlow?

KnowFlow turns company documentation into an AI support chatbot that customers can use inside the app or as an embeddable widget on any website.

**Target niche:** SaaS customer support teams who want to deflect tickets without building custom AI infrastructure.

---

## Step 1: Landing page

Open the homepage. You'll see:

- **Hero:** "Turn your docs into an embeddable AI chatbot"
- **How it works:** Upload → Test → Embed (3 steps)
- **Features:** Document-grounded answers, one-line embed, instant setup
- **Pricing:** Starter (Free), Pro ($29), Business ($99)

Click **Start free** to create an account.

![Landing page — replace with screenshot of /]

---

## Step 2: Sign up

1. Go to `/signup`
2. Enter name, email, password
3. You're redirected to the dashboard

The dashboard shows:
- Messages used this month
- Number of chatbots
- Current plan

![Dashboard — replace with screenshot]

---

## Step 3: Create a chatbot

1. Click **New chatbot**
2. Name it (e.g. "Acme Support Bot")
3. Set welcome message and accent color
4. Click **Create chatbot**

---

## Step 4: Upload knowledge

1. Open your chatbot from the dashboard
2. **Upload file** or **Paste text**
3. Use the included `sample-docs/faq.txt` for demo
4. Wait for status: **ready** (documents are chunked and embedded)

Behind the scenes:
- Text is split into ~800-char chunks
- OpenAI creates vector embeddings
- Stored in Supabase `document_chunks` with pgvector

![Bot detail with documents — replace with screenshot]

---

## Step 5: Chat in the app

1. Click **Open chat**
2. Ask: *"What's your refund policy?"*
3. The bot answers from your uploaded docs (RAG)

The chat uses:
- Vector similarity search (`match_document_chunks`)
- GPT-4o-mini with retrieved context
- No hallucination of policies not in docs

![Chat interface — replace with screenshot]

---

## Step 6: Upgrade plan (mock billing)

1. Go to **Billing**
2. Click **Upgrade to Pro**
3. Mock Stripe checkout opens (test card 4242...)
4. Click **Pay** → success page
5. Plan updates to Pro

**Gated features:**
| Feature | Free | Pro | Business |
|---------|------|-----|----------|
| Chatbots | 1 | 5 | Unlimited |
| Documents | 5 | 50 | Unlimited |
| Messages/mo | 100 | 5,000 | 50,000 |
| Embed widget | No | Yes | Yes |
| Analytics | No | Yes | Yes |
| Custom branding | No | No | Yes |

![Billing page — replace with screenshot]

---

## Step 7: Embed on your website

After Pro upgrade:

1. Open chatbot settings
2. Copy the **embed script**:
   ```html
   <script src="https://your-app.vercel.app/api/widget?bot=PUBLIC_ID" async></script>
   ```
3. Paste before `</body>` on any website
4. A floating chat button appears

Or use the **iframe** for inline embed.

Test with `public/demo.html` — replace `YOUR_BOT_PUBLIC_ID` with your bot's public ID.

![Embed code section — replace with screenshot]

---

## Step 8: Analytics (Pro+)

Go to **Analytics** to see:
- Total messages
- In-app vs widget split
- Messages per chatbot
- 7-day activity chart

---

## Tech stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 16, React, Tailwind CSS |
| Backend | Next.js API Routes |
| Database | Supabase PostgreSQL |
| Auth | Supabase Auth |
| Vector search | pgvector + IVFFlat index |
| AI | OpenAI (text-embedding-3-small + gpt-4o-mini) |
| Billing | Mock Stripe checkout (production-ready for real Stripe) |

---

## Architecture

```
User uploads doc
    → chunk text
    → create embeddings (OpenAI)
    → store in document_chunks (Supabase + pgvector)

User asks question
    → embed question
    → vector search top-5 chunks
    → GPT answers with context
    → save to chat_messages
```

---

## What I'd add next (post-MVP)

- Real Stripe Checkout + webhooks
- PDF/DOCX upload
- Streaming responses
- Bot editing and doc deletion
- Rate limiting on public widget API

---

## Setup for reviewers

```bash
git clone [repo]
npm install
cp .env.example .env.local  # add Supabase + OpenAI keys
npm run dev
```

See `README.md` and `docs/SUPABASE_SETUP.ru.md` for full setup.
