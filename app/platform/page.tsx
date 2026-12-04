import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import Image from "next/image";

const modules = [
  { title: "Screenshot Intelligence", desc: "Visual signal capture and metadata extraction for audit-ready records." },
  { title: "Market Data Intake", desc: "Normalized real-time and historical market feeds with quality checks." },
  { title: "Multi-Timeframe Intelligence", desc: "Cross-timeframe structure and alignment for robust entries." },
  { title: "Macro Intelligence", desc: "Macro overlays and regime detection to steer risk posture." },
  { title: "Sentiment Intelligence", desc: "Flow and order-book sentiment combined with derived indicators." },
  { title: "Institutional Decision Engine", desc: "Rule and score-based decision support for trade approvals." },
  { title: "Trade Plan Engine", desc: "Composable trade plans with checkpoints and execution notes." },
  { title: "Risk Management Engine", desc: "Position sizing, exposure controls, and dynamic limits." },
  { title: "Entry Validation Engine", desc: "Statistical validation and pre-execution checks to reduce false entries." }
];

export default function PlatformPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
      <div className="space-y-4">
        <Badge>Platform</Badge>
        <h1 className="text-4xl font-semibold tracking-tight text-slate-950 dark:text-white">Institutional Platform Modules</h1>
        <p className="max-w-3xl text-sm leading-7 text-slate-600 dark:text-slate-300">A modular product architecture designed for professional trading teams and enterprise workflows.</p>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {modules.map((m) => (
          <Card key={m.title} className="p-6">
            <h3 className="text-lg font-semibold text-slate-950 dark:text-white">{m.title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{m.desc}</p>
            <div className="mt-6 flex items-center justify-between">
              <Link href="/methodology" className="text-sm font-semibold underline underline-offset-4">Methodology</Link>
              <Link href="/dashboard" className="text-sm font-semibold underline underline-offset-4">Open demo</Link>
            </div>
          </Card>
        ))}
      </div>

      <section className="mt-12 grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-slate-950 dark:text-white">Realistic demo data</h3>
          <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">Cards show professional summaries and signal counts. No trading logic or live orders execute from these pages.</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-lg bg-slate-900/70" />
            <div>
              <p className="text-sm text-slate-500">Data feed</p>
              <p className="text-sm font-semibold text-slate-950 dark:text-white">Historical FX snapshots</p>
            </div>
          </div>
          <div className="mt-6">
            <Image src="/images/founder-pascal-ngandu.jpg" alt="founder" width={280} height={160} className="rounded-lg object-cover" />
          </div>
        </Card>
      </section>
    </div>
  );
}
