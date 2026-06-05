import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const metrics = [
  { label: "Signals Validated", value: "1,248" },
  { label: "Win Rate", value: "62%" },
  { label: "Profit Factor", value: "1.78" },
  { label: "Average RR", value: "1.9" },
  { label: "Drawdown", value: "6.2%" },
  { label: "Validation Score", value: "87 / 100" }
];

const milestones = [100, 200, 300, 500, 1000];

export default function ValidationPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
      <div className="space-y-4">
        <Badge>Validation</Badge>
        <h1 className="text-4xl font-semibold tracking-tight text-slate-950 dark:text-white">Validation Center</h1>
        <p className="max-w-3xl text-sm leading-7 text-slate-600 dark:text-slate-300">Rigorous signal validation metrics to help teams evaluate performance and reliability.</p>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        {metrics.map((m) => (
          <Card key={m.label} className="p-6">
            <p className="text-sm text-slate-500">{m.label}</p>
            <p className="mt-3 text-2xl font-semibold text-slate-950 dark:text-white">{m.value}</p>
          </Card>
        ))}
      </div>

      <section className="mt-8">
        <h2 className="text-lg font-semibold text-slate-950 dark:text-white">Milestones</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          {milestones.map((m) => (
            <div key={m} className="rounded-full bg-slate-100/80 px-4 py-2 text-sm font-semibold text-slate-900">
              {m} signals
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
