begin;

create table if not exists public.market_snapshots (
  symbol text primary key,
  observed_at timestamptz not null,
  mid numeric(16, 6) not null check (mid > 0),
  change_percent numeric(8, 4) not null,
  bias text not null check (bias in ('Bullish', 'Bearish', 'Neutral')),
  price_decimals smallint not null check (price_decimals between 0 and 6)
);

create table if not exists public.liquidity_sessions (
  name text primary key,
  sort_order smallint not null,
  window_utc text not null,
  liquidity text not null check (liquidity in ('Low', 'Moderate', 'High', 'Very high')),
  notes text not null
);

create table if not exists public.trade_decisions (
  id text primary key,
  symbol text not null references public.market_snapshots (symbol),
  decided_at timestamptz not null,
  side text not null check (side in ('Long', 'Short', 'Flat')),
  outcome text not null check (outcome in ('Approved', 'Watch', 'Rejected')),
  entry numeric(16, 6) check (entry > 0),
  stop_loss numeric(16, 6) check (stop_loss > 0),
  target numeric(16, 6) check (target > 0),
  rationale text not null,
  check (num_nonnulls(entry, stop_loss, target) in (0, 3)),
  check (
    entry is null
    or (side = 'Long' and stop_loss < entry and entry < target)
    or (side = 'Short' and target < entry and entry < stop_loss)
  )
);

create index if not exists trade_decisions_decided_at_idx
  on public.trade_decisions (decided_at desc, id);

insert into public.market_snapshots (symbol, observed_at, mid, change_percent, bias, price_decimals)
values
  ('EUR/USD', '2025-09-18T13:30:00Z', 1.18040, 0.23, 'Bullish', 5),
  ('GBP/USD', '2025-09-18T13:30:00Z', 1.35720, -0.18, 'Bearish', 5),
  ('XAU/USD', '2025-09-18T13:30:00Z', 3644.80, 0.46, 'Neutral', 2)
on conflict (symbol) do nothing;

insert into public.liquidity_sessions (name, sort_order, window_utc, liquidity, notes)
values
  ('Asia', 1, '00:00–09:00', 'Moderate', 'Tokyo sets the overnight range. Watch for thin liquidity outside local market hours.'),
  ('London', 2, '07:00–16:00', 'High', 'European flows test the Asian range. Watch for a break and retest around the open.'),
  ('London–New York overlap', 3, '12:00–16:00', 'Very high', 'US releases can widen spreads even when turnover is elevated.'),
  ('New York', 4, '12:00–21:00', 'High', 'Monitor US data and dollar flows. Liquidity typically fades after London closes.')
on conflict (name) do nothing;

insert into public.trade_decisions (id, symbol, decided_at, side, outcome, entry, stop_loss, target, rationale)
values
  ('demo-eurusd-01', 'EUR/USD', '2025-09-18T13:25:00Z', 'Long', 'Approved', 1.18000, 1.17750, 1.18625, 'The London breakout held its retest above the prior session high.'),
  ('demo-gbpusd-01', 'GBP/USD', '2025-09-18T12:10:00Z', 'Short', 'Watch', 1.35800, 1.36100, 1.35200, 'Wait for a lower high before entry. UK data widened the spread.'),
  ('demo-xauusd-01', 'XAU/USD', '2025-09-18T11:45:00Z', 'Long', 'Rejected', 3641.50, 3629.50, 3650.50, 'Nearby resistance limits the trade to 0.75R, below the demo desk’s 2R threshold.')
on conflict (id) do nothing;

-- These tables contain public demo data. Publish only records intended for public read access.
grant usage on schema public to anon, authenticated;
revoke all privileges on table public.market_snapshots, public.liquidity_sessions, public.trade_decisions
  from public, anon, authenticated;
grant select on table public.market_snapshots, public.liquidity_sessions, public.trade_decisions
  to anon, authenticated;

alter table public.market_snapshots enable row level security;
alter table public.liquidity_sessions enable row level security;
alter table public.trade_decisions enable row level security;

drop policy if exists "Read demo market snapshots" on public.market_snapshots;
create policy "Read demo market snapshots" on public.market_snapshots as permissive
  for select to anon, authenticated using (true);

drop policy if exists "Read demo liquidity sessions" on public.liquidity_sessions;
create policy "Read demo liquidity sessions" on public.liquidity_sessions as permissive
  for select to anon, authenticated using (true);

drop policy if exists "Read demo trade decisions" on public.trade_decisions;
create policy "Read demo trade decisions" on public.trade_decisions as permissive
  for select to anon, authenticated using (true);

commit;

notify pgrst, 'reload schema';
