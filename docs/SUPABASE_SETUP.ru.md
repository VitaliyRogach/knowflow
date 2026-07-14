# Настройка Supabase для KnowFlow

Есть **3 способа**. Самый быстрый — автоматический скрипт (вариант A).

---

## Вариант A — автоматически (1 команда) ⚡

Нужен **Access Token** из Supabase (один раз).

### Шаг 1. Получи токен

1. Открой https://supabase.com/dashboard/account/tokens
2. Нажми **Generate new token**
3. Назови, например: `knowflow-setup`
4. Скопируй токен (начинается с `sbp_...`)

### Шаг 2. Запусти скрипт

В терминале в папке проекта:

```bash
SUPABASE_ACCESS_TOKEN=sbp_ТВОЙ_ТОКЕН \
SUPABASE_DB_PASSWORD=MySecurePass123! \
npm run setup:supabase
```

Скрипт сам:
- создаст проект `knowflow-paralect` (free tier)
- дождётся, пока он станет активным
- прогонит миграцию (таблицы, RLS, vector search)
- запишет `.env.local` с ключами

### Шаг 3. Запусти приложение

```bash
npm run dev
```

Открой http://localhost:3000 → Sign up → создай chatbot.

---

## Вариант B — проект уже создан вручную

Если ты уже создал проект в dashboard:

### Шаг 1. Создай проект на supabase.com

1. https://supabase.com/dashboard → **New project**
2. Organization: любая
3. Name: `knowflow-paralect`
4. Database password: **запомни его** (например `MySecurePass123!`)
5. Region: `Frankfurt (eu-central-1)` или ближайший
6. Plan: **Free**
7. Create project → подожди ~2 минуты

### Шаг 2. Возьми Project Ref

В URL проекта: `https://supabase.com/dashboard/project/abcdefghijklmnop`

`abcdefghijklmnop` — это **Project Ref**.

### Шаг 3. Прогони миграцию скриптом

```bash
SUPABASE_PROJECT_REF=abcdefghijklmnop \
SUPABASE_DB_PASSWORD=MySecurePass123! \
SUPABASE_ACCESS_TOKEN=sbp_ТВОЙ_ТОКЕН \
npm run setup:supabase -- --existing
```

Или без токена — скопируй ключи вручную из **Settings → API**:

```bash
SUPABASE_PROJECT_REF=abcdefghijklmnop \
SUPABASE_DB_PASSWORD=MySecurePass123! \
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ... \
SUPABASE_SERVICE_ROLE_KEY=eyJ... \
npm run setup:supabase -- --existing
```

---

## Вариант C — полностью вручную через SQL Editor

### 1. Создай проект (как в варианте B, шаг 1)

### 2. Включи Email Auth

**Authentication → Providers → Email** → включён по умолчанию.

Для теста без подтверждения email:
**Authentication → Providers → Email** → выключи **Confirm email**.

### 3. Прогони SQL

**SQL Editor → New query** → вставь содержимое файла:

```
supabase/migrations/001_initial.sql
```

→ **Run**

Должно создать:
- `profiles`, `chatbots`, `documents`, `document_chunks`, `chat_messages`
- extension `vector`
- функцию `match_document_chunks`
- RLS policies

### 4. Создай `.env.local`

**Settings → API** → скопируй:

```env
NEXT_PUBLIC_SUPABASE_URL=https://XXXX.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...

OPENAI_API_KEY=sk-...          # опционально
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

⚠️ **service_role** — секретный ключ, только на сервере, не в git.

### 5. Запуск

```bash
npm run dev
```

---

## Проверка что всё работает

| Действие | Ожидание |
|----------|----------|
| Sign up | Редirect на `/dashboard` |
| Create chatbot | Карточка в списке |
| Upload `sample-docs/faq.txt` | Status: `ready`, chunks > 0 |
| Chat: "What's your refund policy?" | Ответ про 30-day guarantee |
| Billing → Upgrade Pro | Mock checkout → plan = Pro |
| Embed code | Появляется после Pro |

---

## Частые проблемы

**"Invalid API key"** — проверь `.env.local`, перезапусти `npm run dev`.

**Signup не работает** — в Supabase: Auth → Providers → Email → отключи Confirm email.

**Migration failed: extension vector** — на free tier pgvector включён; если ошибка — в SQL Editor: `create extension vector;` и запусти миграцию снова.

**Chat отвечает generic текст** — добавь `OPENAI_API_KEY` в `.env.local` (без него demo mode).

**Docker / local Supabase** — можно `npx supabase start`, но нужен запущенный Docker Desktop.

---

## Деплой (Vercel)

1. Залей проект на GitHub
2. Vercel → Import → добавь env vars из `.env.local`
3. `NEXT_PUBLIC_APP_URL` = URL Vercel (например `https://knowflow.vercel.app`)
4. Supabase → Authentication → URL Configuration → добавь Site URL и Redirect URLs
