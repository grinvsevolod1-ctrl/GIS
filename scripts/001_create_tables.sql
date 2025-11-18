-- Create profiles table for user management
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  wallet_address text unique,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create presale_transactions table for tracking purchases
create table if not exists public.presale_transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  wallet_address text not null,
  sol_amount numeric(20, 9) not null,
  gis_amount numeric(20, 2) not null,
  bonus_amount numeric(20, 2) default 0,
  tx_signature text unique not null,
  status text default 'pending' check (status in ('pending', 'confirmed', 'failed')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create waitlist table for early access
create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  wallet_address text,
  referral_code text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create newsletter_subscribers table
create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  language text default 'en' check (language in ('en', 'ru')),
  subscribed_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unsubscribed_at timestamp with time zone
);

-- Create whitepaper_downloads table for tracking downloads
create table if not exists public.whitepaper_downloads (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  email text,
  language text default 'en' check (language in ('en', 'ru')),
  ip_address text,
  downloaded_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security
alter table public.profiles enable row level security;
alter table public.presale_transactions enable row level security;
alter table public.waitlist enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.whitepaper_downloads enable row level security;

-- Profiles policies
create policy "Users can view their own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can insert their own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Presale transactions policies
create policy "Users can view their own transactions"
  on public.presale_transactions for select
  using (auth.uid() = user_id);

create policy "Users can insert their own transactions"
  on public.presale_transactions for insert
  with check (auth.uid() = user_id);

-- Waitlist policies (public read/insert)
create policy "Anyone can view waitlist count"
  on public.waitlist for select
  using (true);

create policy "Anyone can join waitlist"
  on public.waitlist for insert
  with check (true);

-- Newsletter policies (public insert only)
create policy "Anyone can subscribe to newsletter"
  on public.newsletter_subscribers for insert
  with check (true);

create policy "Users can view their own subscription"
  on public.newsletter_subscribers for select
  using (email in (select email from auth.users where id = auth.uid()));

-- Whitepaper downloads policies
create policy "Users can view their own downloads"
  on public.whitepaper_downloads for select
  using (auth.uid() = user_id or auth.uid() is null);

create policy "Anyone can log downloads"
  on public.whitepaper_downloads for insert
  with check (true);

-- Create indexes for performance
create index if not exists idx_presale_transactions_user_id on public.presale_transactions(user_id);
create index if not exists idx_presale_transactions_status on public.presale_transactions(status);
create index if not exists idx_presale_transactions_created_at on public.presale_transactions(created_at desc);
create index if not exists idx_waitlist_email on public.waitlist(email);
create index if not exists idx_newsletter_email on public.newsletter_subscribers(email);
