import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export default function MethodologyPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
      <div className="space-y-4">
        <Badge>Methodology</Badge>
        <h1 className="text-4xl font-semibold tracking-tight text-slate-950 dark:text-white">Decision Methodology</h1>
        <p className="max-w-3xl text-sm leading-7 text-slate-600 dark:text-slate-300">How TradeCoreFX generates, validates, and surfaces trade decisions for professional workflows.</p>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        <Card>
          <h3 className="text-lg font-semibold">How decisions are generated</h3>
          <p className="mt-2 text-sm text-slate-600">Signals are derived from multi-timeframe structure, liquidity context, and macro overlays. Each signal includes meta-features for reproducibility.</p>
        </Card>
        <Card>
          <h3 className="text-lg font-semibold">Why trades are approved</h3>
          <p className="mt-2 text-sm text-slate-600">Approvals require alignment across timeframes, positive risk-reward, and validation-backed win-rate expectations.</p>
        </Card>
        <Card>
          <h3 className="text-lg font-semibold">Why trades are rejected</h3>
          <p className="mt-2 text-sm text-slate-600">Rejection occurs when structural conflict exists, edge is insufficient, or risk limits would be exceeded.</p>
        </Card>
      </div>

      <section className="mt-8">
        <Card>
          <h3 className="text-lg font-semibold">No Trade is often best</h3>
          <p className="mt-2 text-sm text-slate-600">Discipline in trade selection and avoiding marginal edges preserves capital and improves long-term validation metrics.</p>
        </Card>
      </section>
    </div>
  );
}
