import type { MarketIntelligence } from "./market-intelligence";

export const marketDemo: MarketIntelligence = {
  source: "demo",
  snapshots: [
    { symbol: "EUR/USD", observedAt: "2025-09-18T13:30:00.000Z", mid: 1.1804, changePercent: 0.23, bias: "Bullish", priceDecimals: 5 },
    { symbol: "GBP/USD", observedAt: "2025-09-18T13:30:00.000Z", mid: 1.3572, changePercent: -0.18, bias: "Bearish", priceDecimals: 5 },
    { symbol: "XAU/USD", observedAt: "2025-09-18T13:30:00.000Z", mid: 3644.8, changePercent: 0.46, bias: "Neutral", priceDecimals: 2 }
  ],
  sessions: [
    { name: "Asia", windowUtc: "00:00–09:00", liquidity: "Moderate", notes: "Tokyo sets the overnight range. Watch for thin liquidity outside local market hours." },
    { name: "London", windowUtc: "07:00–16:00", liquidity: "High", notes: "European flows test the Asian range. Watch for a break and retest around the open." },
    { name: "London–New York overlap", windowUtc: "12:00–16:00", liquidity: "Very high", notes: "US releases can widen spreads even when turnover is elevated." },
    { name: "New York", windowUtc: "12:00–21:00", liquidity: "High", notes: "Monitor US data and dollar flows. Liquidity typically fades after London closes." }
  ],
  decisions: [
    {
      id: "demo-eurusd-01", symbol: "EUR/USD", decidedAt: "2025-09-18T13:25:00.000Z",
      side: "Long", outcome: "Approved", entry: 1.18, stopLoss: 1.1775, target: 1.18625,
      rationale: "The London breakout held its retest above the prior session high."
    },
    {
      id: "demo-gbpusd-01", symbol: "GBP/USD", decidedAt: "2025-09-18T12:10:00.000Z",
      side: "Short", outcome: "Watch", entry: 1.358, stopLoss: 1.361, target: 1.352,
      rationale: "Wait for a lower high before entry. UK data widened the spread."
    },
    {
      id: "demo-xauusd-01", symbol: "XAU/USD", decidedAt: "2025-09-18T11:45:00.000Z",
      side: "Long", outcome: "Rejected", entry: 3641.5, stopLoss: 3629.5, target: 3650.5,
      rationale: "Nearby resistance limits the trade to 0.75R, below the demo desk’s 2R threshold."
    }
  ]
};
