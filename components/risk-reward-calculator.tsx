"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { calculateRiskReward, type TradeDecision } from "@/lib/market-intelligence";

export function RiskRewardCalculator({ decisions }: { decisions: TradeDecision[] }) {
  const plans = decisions.filter((decision) => decision.entry !== null);
  const firstPlan = plans[0];
  const [planId, setPlanId] = useState(firstPlan?.id ?? "");
  const [side, setSide] = useState(firstPlan?.side ?? "Long");
  const [entry, setEntry] = useState(firstPlan?.entry?.toString() ?? "");
  const [stopLoss, setStopLoss] = useState(firstPlan?.stopLoss?.toString() ?? "");
  const [target, setTarget] = useState(firstPlan?.target?.toString() ?? "");
  const result = calculateRiskReward(side, Number(entry), Number(stopLoss), Number(target));

  function loadPlan(id: string) {
    const plan = plans.find((decision) => decision.id === id);
    setPlanId(id);
    setSide(plan?.side ?? "Long");
    setEntry(plan?.entry?.toString() ?? "");
    setStopLoss(plan?.stopLoss?.toString() ?? "");
    setTarget(plan?.target?.toString() ?? "");
  }

  return (
    <Card>
      <h2 className="text-2xl font-semibold">Risk/reward calculator</h2>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Compare price distances per unit before fees or slippage.</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="risk-plan">Trade plan</Label>
          <select id="risk-plan" className="h-11 w-full rounded-2xl border border-border bg-card px-3 text-sm" value={planId} onChange={(event) => loadPlan(event.target.value)}>
            <option value="">Custom</option>
            {plans.map((plan) => (
              <option key={plan.id} value={plan.id}>{plan.symbol} · {plan.side} · {plan.outcome}</option>
            ))}
          </select>
        </div>
        <div>
          <Label htmlFor="risk-side">Direction</Label>
          <select id="risk-side" className="h-11 w-full rounded-2xl border border-border bg-card px-3 text-sm" value={side} onChange={(event) => setSide(event.target.value)}>
            <option>Long</option>
            <option>Short</option>
          </select>
        </div>
        <div>
          <Label htmlFor="risk-entry">Entry</Label>
          <Input id="risk-entry" type="number" step="any" value={entry} onChange={(event) => setEntry(event.target.value)} />
        </div>
        <div>
          <Label htmlFor="risk-stop">Stop loss</Label>
          <Input id="risk-stop" type="number" step="any" value={stopLoss} onChange={(event) => setStopLoss(event.target.value)} />
        </div>
        <div>
          <Label htmlFor="risk-target">Target</Label>
          <Input id="risk-target" type="number" step="any" value={target} onChange={(event) => setTarget(event.target.value)} />
        </div>
      </div>
      <div aria-live="polite" className="mt-5 rounded-2xl border border-border bg-background p-4">
        {result ? (
          <>
            <p className="font-semibold">{result.ratio.toFixed(2)}R expected reward</p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Risk {Number(result.risk.toFixed(6))} · Reward {Number(result.reward.toFixed(6))}
            </p>
          </>
        ) : (
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {side === "Long" ? "Enter positive prices with stop below entry and target above entry." : "Enter positive prices with target below entry and stop above entry."}
          </p>
        )}
      </div>
    </Card>
  );
}
