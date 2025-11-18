-- Function to automatically create profile on user signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email)
  values (
    new.id,
    new.email
  )
  on conflict (id) do nothing;
  
  return new;
end;
$$;

-- Trigger for profile creation
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();

-- Function to get presale statistics
create or replace function public.get_presale_stats()
returns table (
  total_raised numeric,
  total_participants bigint,
  total_gis_sold numeric,
  average_contribution numeric
)
language plpgsql
security definer
as $$
begin
  return query
  select
    coalesce(sum(sol_amount), 0) as total_raised,
    count(distinct user_id) as total_participants,
    coalesce(sum(gis_amount + bonus_amount), 0) as total_gis_sold,
    coalesce(avg(sol_amount), 0) as average_contribution
  from public.presale_transactions
  where status = 'confirmed';
end;
$$;

-- Function to get user's total contribution
create or replace function public.get_user_contribution(user_uuid uuid)
returns table (
  total_sol numeric,
  total_gis numeric,
  total_bonus numeric,
  transaction_count bigint
)
language plpgsql
security definer
as $$
begin
  return query
  select
    coalesce(sum(sol_amount), 0) as total_sol,
    coalesce(sum(gis_amount), 0) as total_gis,
    coalesce(sum(bonus_amount), 0) as total_bonus,
    count(*) as transaction_count
  from public.presale_transactions
  where user_id = user_uuid and status = 'confirmed';
end;
$$;

-- Function to update updated_at timestamp
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc'::text, now());
  return new;
end;
$$;

-- Trigger for profiles updated_at
drop trigger if exists set_updated_at on public.profiles;
create trigger set_updated_at
  before update on public.profiles
  for each row
  execute function public.handle_updated_at();
