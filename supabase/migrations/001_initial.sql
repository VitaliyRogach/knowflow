-- KnowFlow: Embeddable Chatbot Builder
-- Run this in Supabase SQL Editor

create extension if not exists vector;

-- Profiles (extends auth.users)
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text,
  plan text not null default 'free' check (plan in ('free', 'pro', 'business')),
  messages_used integer not null default 0,
  messages_reset_at timestamptz not null default date_trunc('month', now()) + interval '1 month',
  stripe_customer_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Chatbots
create table public.chatbots (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  description text,
  welcome_message text not null default 'Hi! How can I help you today?',
  accent_color text not null default '#6366f1',
  public_id text not null unique default encode(gen_random_bytes(12), 'hex'),
  is_public boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Documents
create table public.documents (
  id uuid primary key default gen_random_uuid(),
  chatbot_id uuid not null references public.chatbots(id) on delete cascade,
  filename text not null,
  content text not null,
  chunk_count integer not null default 0,
  status text not null default 'processing' check (status in ('processing', 'ready', 'error')),
  created_at timestamptz not null default now()
);

-- Document chunks with embeddings
create table public.document_chunks (
  id uuid primary key default gen_random_uuid(),
  document_id uuid not null references public.documents(id) on delete cascade,
  chatbot_id uuid not null references public.chatbots(id) on delete cascade,
  content text not null,
  embedding vector(1536),
  chunk_index integer not null default 0,
  created_at timestamptz not null default now()
);

-- Chat messages (for history & analytics)
create table public.chat_messages (
  id uuid primary key default gen_random_uuid(),
  chatbot_id uuid not null references public.chatbots(id) on delete cascade,
  session_id text not null,
  role text not null check (role in ('user', 'assistant')),
  content text not null,
  source text not null default 'app' check (source in ('app', 'widget')),
  created_at timestamptz not null default now()
);

-- Indexes
create index idx_chatbots_user_id on public.chatbots(user_id);
create index idx_chatbots_public_id on public.chatbots(public_id);
create index idx_documents_chatbot_id on public.documents(chatbot_id);
create index idx_document_chunks_chatbot_id on public.document_chunks(chatbot_id);
create index idx_document_chunks_embedding on public.document_chunks using ivfflat (embedding vector_cosine_ops) with (lists = 100);
create index idx_chat_messages_chatbot_id on public.chat_messages(chatbot_id);

-- Vector similarity search
create or replace function match_document_chunks(
  query_embedding vector(1536),
  match_count int,
  filter_bot_id uuid
)
returns table (
  id uuid,
  content text,
  similarity float
)
language plpgsql
as $$
begin
  return query
  select
    dc.id,
    dc.content,
    1 - (dc.embedding <=> query_embedding) as similarity
  from document_chunks dc
  where dc.chatbot_id = filter_bot_id
    and dc.embedding is not null
  order by dc.embedding <=> query_embedding
  limit match_count;
end;
$$;

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1))
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- RLS
alter table public.profiles enable row level security;
alter table public.chatbots enable row level security;
alter table public.documents enable row level security;
alter table public.document_chunks enable row level security;
alter table public.chat_messages enable row level security;

-- Profiles: users can read/update own profile
create policy "Users can view own profile" on public.profiles
  for select using (auth.uid() = id);
create policy "Users can update own profile" on public.profiles
  for update using (auth.uid() = id);

-- Chatbots: owners full access
create policy "Users can manage own chatbots" on public.chatbots
  for all using (auth.uid() = user_id);

-- Public read for embed widget (via service role in API)
create policy "Public can read public chatbots" on public.chatbots
  for select using (is_public = true);

-- Documents: via chatbot ownership
create policy "Users can manage own documents" on public.documents
  for all using (
    exists (select 1 from public.chatbots c where c.id = chatbot_id and c.user_id = auth.uid())
  );

-- Chunks: via chatbot ownership
create policy "Users can manage own chunks" on public.document_chunks
  for all using (
    exists (select 1 from public.chatbots c where c.id = chatbot_id and c.user_id = auth.uid())
  );

-- Chat messages: owners can read, insert via API with service role
create policy "Users can view own chat messages" on public.chat_messages
  for select using (
    exists (select 1 from public.chatbots c where c.id = chatbot_id and c.user_id = auth.uid())
  );
