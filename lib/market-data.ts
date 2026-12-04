import "server-only";
import { Pool } from "pg";
import { marketDemo } from "./market-demo";
import type { LiquiditySession, MarketIntelligence, MarketSnapshot, TradeDecision } from "./market-intelligence";

let pool: Pool | undefined;

function getPool(connectionString: string) {
  if (!pool) {
    pool = new Pool({
      connectionString,
      max: 2,
      connectionTimeoutMillis: 4_000,
      query_timeout: 5_000
    });
    pool.on("error", () => console.warn("An idle market database connection closed unexpectedly."));
  }

  return pool;
}

export async function loadMarketIntelligence(): Promise<MarketIntelligence> {
  const connectionString = process.env.DATABASE_URL?.trim();
  if (!connectionString) return marketDemo;

  try {
    const db = getPool(connectionString);
    const [snapshots, sessions, decisions] = await Promise.all([
      db.query<Omit<MarketSnapshot, "observedAt"> & { observedAt: Date }>(`
        select symbol, observed_at as "observedAt", mid::double precision,
               change_percent::double precision as "changePercent", bias, price_decimals as "priceDecimals"
        from public.market_snapshots
        order by symbol limit 30
      `),
      db.query<LiquiditySession>(`
        select name, window_utc as "windowUtc", liquidity, notes
        from public.liquidity_sessions
        order by sort_order, name limit 20
      `),
      db.query<Omit<TradeDecision, "decidedAt"> & { decidedAt: Date }>(`
        select id, symbol, decided_at as "decidedAt", side, outcome, entry::double precision,
               stop_loss::double precision as "stopLoss", target::double precision, rationale
        from public.trade_decisions
        order by decided_at desc, id limit 50
      `)
    ]);

    if (!snapshots.rowCount || !sessions.rowCount) {
      console.warn("Market data falls back to the demo because snapshots or sessions are missing.");
      return marketDemo;
    }

    return {
      source: "database",
      snapshots: snapshots.rows.map((row) => ({ ...row, observedAt: row.observedAt.toISOString() })),
      sessions: sessions.rows,
      decisions: decisions.rows.map((row) => ({ ...row, decidedAt: row.decidedAt.toISOString() }))
    };
  } catch {
    console.warn("Market data falls back to the demo because the database query failed.");
    return marketDemo;
  }
}
