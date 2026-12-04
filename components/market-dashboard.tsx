import { RiskRewardCalculator } from "@/components/risk-reward-calculator";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { calculateRiskReward, type MarketIntelligence } from "@/lib/market-intelligence";

const utcDate = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "UTC"
});

export function MarketDashboard({ data }: { data: MarketIntelligence }) {
  return (
    <div className="mx-auto max-w-7xl space-y-8 px-6 py-12 lg:px-8">
      <header className="space-y-3">
        <Badge>{data.source === "database" ? "Supabase snapshot" : "Demo data"}</Badge>
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">Market intelligence dashboard</h1>
        <p className="max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300">
          {data.source === "database"
            ? "Pricing, liquidity, and trade decisions from your configured database."
            : "Illustrative FX pricing, liquidity, and trade decisions for a historical session."}
        </p>
      </header>

      <section aria-labelledby="market-snapshots" className="space-y-4">
        <h2 id="market-snapshots" className="text-2xl font-semibold">Market snapshots</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.snapshots.map((snapshot) => (
            <Card key={snapshot.symbol}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-semibold">{snapshot.symbol}</h3>
                <Badge>{snapshot.bias}</Badge>
              </div>
              <p className="mt-3 text-3xl font-semibold tabular-nums">
                {snapshot.mid.toLocaleString("en-US", { minimumFractionDigits: snapshot.priceDecimals, maximumFractionDigits: snapshot.priceDecimals })}
              </p>
              <p className="mt-2 text-sm tabular-nums">
                {snapshot.changePercent > 0 ? "+" : ""}{snapshot.changePercent.toFixed(2)}% on session
              </p>
              <time dateTime={snapshot.observedAt} className="mt-2 block text-xs text-slate-600 dark:text-slate-300">
                {utcDate.format(new Date(snapshot.observedAt))} UTC
              </time>
            </Card>
          ))}
        </div>
      </section>

      <div className="grid items-start gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="text-2xl font-semibold">Liquidity sessions</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Indicative UTC windows for this trading schedule.</p>
          <ul className="mt-3 divide-y divide-border">
            {data.sessions.map((session) => (
              <li key={session.name} className="space-y-1 py-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-semibold">{session.name}</h3>
                  <Badge>{session.liquidity}</Badge>
                </div>
                <p className="text-sm tabular-nums">{session.windowUtc} UTC</p>
                <p className="text-sm text-slate-600 dark:text-slate-300">{session.notes}</p>
              </li>
            ))}
          </ul>
        </Card>

        <RiskRewardCalculator decisions={data.decisions} />
      </div>

      <Card>
        <h2 className="text-2xl font-semibold">Trade decision log</h2>
        {data.decisions.length === 0 ? <p className="mt-3 text-sm">No decisions recorded.</p> : (
          <ul className="mt-3 divide-y divide-border">
            {data.decisions.map((decision) => {
              const result = decision.entry !== null && decision.stopLoss !== null && decision.target !== null
                ? calculateRiskReward(decision.side, decision.entry, decision.stopLoss, decision.target)
                : null;

              return (
                <li key={decision.id} className="space-y-2 py-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-semibold">{decision.symbol} · {decision.side}</h3>
                    <Badge>{decision.outcome}</Badge>
                    {result && <span className="text-sm tabular-nums">{result.ratio.toFixed(2)}R</span>}
                  </div>
                  <p className="text-sm">{decision.rationale}</p>
                  <time dateTime={decision.decidedAt} className="block text-xs text-slate-600 dark:text-slate-300">
                    {utcDate.format(new Date(decision.decidedAt))} UTC
                  </time>
                </li>
              );
            })}
          </ul>
        )}
      </Card>
    </div>
  );
}
