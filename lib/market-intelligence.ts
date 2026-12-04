export type MarketSnapshot = {
  symbol: string;
  observedAt: string;
  mid: number;
  changePercent: number;
  bias: string;
  priceDecimals: number;
};

export type LiquiditySession = {
  name: string;
  windowUtc: string;
  liquidity: string;
  notes: string;
};

export type TradeDecision = {
  id: string;
  symbol: string;
  decidedAt: string;
  side: string;
  outcome: string;
  entry: number | null;
  stopLoss: number | null;
  target: number | null;
  rationale: string;
};

export type MarketIntelligence = {
  source: "demo" | "database";
  snapshots: MarketSnapshot[];
  sessions: LiquiditySession[];
  decisions: TradeDecision[];
};

export function calculateRiskReward(side: string, entry: number, stopLoss: number, target: number) {
  if (![entry, stopLoss, target].every((price) => Number.isFinite(price) && price > 0)) {
    return null;
  }

  const direction = side === "Long" ? 1 : side === "Short" ? -1 : 0;
  const risk = (entry - stopLoss) * direction;
  const reward = (target - entry) * direction;
  const ratio = reward / risk;

  return risk > 0 && reward > 0 && Number.isFinite(ratio) ? { risk, reward, ratio } : null;
}
