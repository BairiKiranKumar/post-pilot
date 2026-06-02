-- Captured/ingested content ideas waiting to be drafted
create table ideas (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references auth.users(id) default auth.uid(),
  source      text not null,            -- 'manual' | 'rss' | 'reddit' | 'hn' | 'trends'
  title       text not null,
  url         text,
  raw_text    text,                     -- snippet/context for the AI
  status      text not null default 'new', -- 'new' | 'drafted' | 'archived'
  created_at  timestamptz default now()
);

-- AI-generated / user-edited post drafts
create table drafts (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null references auth.users(id) default auth.uid(),
  idea_id       uuid references ideas(id) on delete set null,
  markdown_body text not null,          -- stored as Markdown (source of truth)
  brand_voice   text,                   -- the voice profile used
  ai_model      text,                   -- e.g. 'gemini-2.5-flash'
  created_at    timestamptz default now(),
  updated_at    timestamptz default now()
);

-- The publishing queue
create table scheduled_posts (
  id             uuid primary key default gen_random_uuid(),
  user_id        uuid not null references auth.users(id) default auth.uid(),
  draft_id       uuid references drafts(id) on delete set null,
  unicode_body   text not null,         -- formatted text actually sent to LinkedIn
  scheduled_for  timestamptz not null,
  status         text not null default 'scheduled',
                 -- 'scheduled' | 'publishing' | 'published' | 'failed'
  linkedin_urn   text,                  -- returned post id, once published
  error_message  text,
  attempts       int not null default 0,
  created_at     timestamptz default now()
);

-- One row per connected LinkedIn identity (token refs live in Vault)
create table linkedin_accounts (
  id              uuid primary key default gen_random_uuid(),
  user_id         uuid not null references auth.users(id) default auth.uid(),
  member_urn      text not null,        -- urn:li:person:xxxx (from /v2/userinfo 'sub')
  display_name    text,
  vault_secret_id uuid not null,        -- pointer into Supabase Vault for tokens
  token_expires_at timestamptz,         -- LinkedIn access tokens last ~60 days
  created_at      timestamptz default now()
);

-- Reusable brand-voice profiles for the AI
create table voice_profiles (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references auth.users(id) default auth.uid(),
  name        text not null,            -- 'Founder voice', 'Technical', ...
  description text not null,            -- tone, do's/don'ts, sample phrasings
  created_at  timestamptz default now()
);

alter table ideas enable row level security;
create policy "owner can do everything on ideas"
  on ideas for all using (user_id = auth.uid()) with check (user_id = auth.uid());

alter table drafts enable row level security;
create policy "owner can do everything on drafts"
  on drafts for all using (user_id = auth.uid()) with check (user_id = auth.uid());

alter table scheduled_posts enable row level security;
create policy "owner can do everything on scheduled_posts"
  on scheduled_posts for all using (user_id = auth.uid()) with check (user_id = auth.uid());

alter table linkedin_accounts enable row level security;
create policy "owner can do everything on linkedin_accounts"
  on linkedin_accounts for all using (user_id = auth.uid()) with check (user_id = auth.uid());

alter table voice_profiles enable row level security;
create policy "owner can do everything on voice_profiles"
  on voice_profiles for all using (user_id = auth.uid()) with check (user_id = auth.uid());

create extension if not exists pg_cron;
create extension if not exists pg_net;
