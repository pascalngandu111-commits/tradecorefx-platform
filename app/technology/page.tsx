import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const architecture = [
  "Market Data",
  "Chart Intelligence",
  "Structure Engine",
  "Liquidity Engine",
  "Macro Engine",
  "Risk Engine",
  "Decision Engine",
  "Validation Engine",
  "Reporting Engine"
];

export default function TechnologyPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
      <div className="space-y-4">
        <Badge>Technology</Badge>
        <h1 className="text-4xl font-semibold tracking-tight text-slate-950 dark:text-white">Platform Architecture</h1>
        <p className="max-w-3xl text-sm leading-7 text-slate-600 dark:text-slate-300">A layered architecture designed for data fidelity, transparency, and institutional reliability.</p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {architecture.map((a) => (
          <Card key={a} className="p-6">
            <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Component</p>
            <h3 className="mt-3 text-lg font-semibold text-slate-950 dark:text-white">{a}</h3>
            <p className="mt-2 text-sm text-slate-600">Core responsibilities and role in the pipeline.</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
