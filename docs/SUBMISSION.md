# Как сдать тестовое задание в Paralect

## Куда отправлять

Страница [academy/product-manager/projects/chatbot-builder](https://www.paralect.com/academy/product-manager/projects/chatbot-builder) — это **описание проекта**, не форма сдачи.

Тестовое пришла **Карина (HR)** после отклика на вакансию. Отправляй ответ **в тот же канал**, откуда получил задание:

- **Email** — ответь на письмо от Karina / Paralect
- **Telegram / LinkedIn** — если общались там, отправь туда

Общий контакт компании: **join@paralect.com** (если потерялся тред с Кариной).

---

## Что приложить к письму

### 1. Ссылки (обязательно)

| Что | Ссылка |
|-----|--------|
| Live demo | `https://твой-проект.vercel.app` |
| GitHub repo | `https://github.com/твой-username/knowflow` |
| Landing | `https://твой-проект.vercel.app/` |

### 2. Presentation (обязательно — одно из двух)

**Вариант A (preferred):** видео 3–5 мин  
- Loom / QuickTime screen recording + voiceover  
- Скрипт: `docs/VIDEO_SCRIPT.ru.md`

**Вариант B:** written tutorial  
- Файл: `docs/TUTORIAL.md`  
- Можно экспортировать в Notion/Google Doc + скриншоты

### 3. Краткое описание (2–3 предложения)

Пример:

> Built **KnowFlow** — embeddable chatbot builder for customer support teams. Users upload docs, get a RAG-powered chatbot, and embed it on their website. Stack: Next.js, Supabase (auth + pgvector), OpenAI. Mock Stripe billing with plan gating.

---

## Шаблон письма Карине

```
Subject: Test Assignment — Embeddable Chatbot Builder (KnowFlow)

Hi Karina,

I've completed the test assignment. Here's KnowFlow — an MVP for turning company docs into embeddable AI chatbots.

🔗 Live demo: https://knowflow-xxx.vercel.app
📁 GitHub: https://github.com/xxx/knowflow
🎥 Video walkthrough: [Loom link]  (or: written tutorial attached)

Tech stack: Next.js, Supabase (auth + vector search), OpenAI RAG, mock Stripe billing.

Demo account (optional):
- Email: demo@example.com
- Password: Demo123456

Happy to walk through anything in a call.

Best,
Vitaliy
```

---

## Чеклист перед отправкой

- [ ] Live URL открывается
- [ ] Sign up / login работает
- [ ] Upload doc → chat отвечает по контексту
- [ ] Upgrade to Pro → embed code появляется
- [ ] Widget работает на demo.html или отдельной странице
- [ ] Видео или tutorial готов
- [ ] README в репозитории актуален
- [ ] `.env` секреты не в git
- [ ] Supabase: Confirm email выключен (для демо)

---

## Что проверяют (из задания)

| Критерий | Где смотреть |
|----------|--------------|
| Focused scope, no useless features | Dashboard — только нужное |
| Descriptive landing | `/` |
| Functioning features | signup → bot → upload → chat → embed |
| Copywriting, design, feel | Landing + dashboard UI |
| Supabase auth + vector | RAG chat |
| Pricing + billing | `/dashboard/billing` |
| Presentation | Video или TUTORIAL.md |
