-- Create admin role view for presale transactions
create or replace view public.admin_presale_overview as
select
  pt.id,
  pt.user_id,
  p.email,
  pt.wallet_address,
  pt.sol_amount,
  pt.gis_amount,
  pt.bonus_amount,
  pt.tx_signature,
  pt.status,
  pt.created_at
from public.presale_transactions pt
left join public.profiles p on pt.user_id = p.id
order by pt.created_at desc;

-- Create view for daily presale stats
create or replace view public.daily_presale_stats as
select
  date_trunc('day', created_at) as date,
  count(*) as transaction_count,
  count(distinct user_id) as unique_participants,
  sum(sol_amount) as total_sol,
  sum(gis_amount) as total_gis,
  sum(bonus_amount) as total_bonus
from public.presale_transactions
where status = 'confirmed'
group by date_trunc('day', created_at)
order by date desc;

-- Create view for waitlist stats
create or replace view public.waitlist_stats as
select
  count(*) as total_signups,
  count(wallet_address) as with_wallet,
  count(referral_code) as with_referral,
  date_trunc('day', created_at) as signup_date,
  count(*) as daily_signups
from public.waitlist
group by date_trunc('day', created_at)
order by signup_date desc;
