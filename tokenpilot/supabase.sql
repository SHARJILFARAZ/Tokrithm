-- Run in the Supabase SQL editor. Keep the service-role key server-side only.
create extension if not exists pgcrypto;
create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  public_report jsonb not null,
  created_at timestamptz not null default now()
);
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  company text,
  role text,
  spend_band text,
  intent text not null default 'report',
  report_id uuid references public.reports(id) on delete set null,
  created_at timestamptz not null default now()
);
alter table public.reports enable row level security;
alter table public.leads enable row level security;
-- No anon policies: only the server's service-role key can access these tables.
create index if not exists leads_created_at_idx on public.leads(created_at desc);
create index if not exists reports_created_at_idx on public.reports(created_at desc);

-- Atomic daily AI budget reservations. Failed calls keep their reservation as a conservative spend hold.
create table if not exists public.llm_daily_usage (
  usage_day date primary key,
  reserved_usd numeric(12,6) not null default 0 check (reserved_usd >= 0)
);
alter table public.llm_daily_usage enable row level security;
create or replace function public.reserve_llm_budget(p_day date, p_amount numeric, p_limit numeric)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare accepted boolean;
begin
  if p_amount <= 0 or p_limit <= 0 or p_amount > p_limit then
    return false;
  end if;
  insert into public.llm_daily_usage(usage_day, reserved_usd)
  values (p_day, p_amount)
  on conflict (usage_day) do update
    set reserved_usd = public.llm_daily_usage.reserved_usd + excluded.reserved_usd
    where public.llm_daily_usage.reserved_usd + excluded.reserved_usd <= p_limit
  returning true into accepted;
  return coalesce(accepted, false);
end;
$$;
revoke all on function public.reserve_llm_budget(date, numeric, numeric) from public, anon, authenticated;
grant execute on function public.reserve_llm_budget(date, numeric, numeric) to service_role;
