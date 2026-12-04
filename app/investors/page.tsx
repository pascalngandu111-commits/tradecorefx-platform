import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import Link from "next/link";

export default function InvestorsPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
      <div className="space-y-4">
        <Badge>Investors</Badge>
        <h1 className="text-4xl font-semibold tracking-tight text-slate-950 dark:text-white">Market Opportunity & Product Vision</h1>
        <p className="max-w-3xl text-sm leading-7 text-slate-600 dark:text-slate-300">Investor-facing summary including metrics, roadmap, and founder profile.</p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <Card className="p-6">
          <h3 className="text-lg font-semibold">Market opportunity</h3>
          <p className="mt-2 text-sm text-slate-600">Global FX & derivatives workflow automation for execution desks and prop firms.</p>
        </Card>
        <Card className="p-6">
          <h3 className="text-lg font-semibold">Product vision</h3>
          <p className="mt-2 text-sm text-slate-600">A premium, validated decision platform bridging research and execution for institutions.</p>
        </Card>
        <Card className="p-6">
          <h3 className="text-lg font-semibold">Validation metrics</h3>
          <p className="mt-2 text-sm text-slate-600">Win rates, profit factors, and milestone-based validation demonstrate repeatability.</p>
        </Card>
      </div>

      <section className="mt-8 grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <h3 className="text-lg font-semibold">Competitive advantage</h3>
          <p className="mt-2 text-sm text-slate-600">Focus on institutional audit trails, multi-timeframe intelligence, and deterministic validation.</p>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold">Roadmap</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li>Q3: Validation engine and multi-feed support</li>
            <li>Q4: Decision engine and team billing</li>
            <li>Q1: Institutional API and partner integrations</li>
          </ul>
        </Card>
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-3 items-start">
        <Card className="p-6">
          <h3 className="text-lg font-semibold">Founder</h3>
          <p className="mt-2 text-sm text-slate-600">Pascal Ng&apos;andu — Founder & CEO</p>
          <div className="mt-4">
            <Link href="/contact" className="text-sm font-semibold underline underline-offset-4">Contact founder</Link>
          </div>
        </Card>

        <Card className="p-6 col-span-2">
          <div className="relative aspect-[4/1] w-full overflow-hidden rounded-2xl bg-slate-900">
            <Image src="/images/founder-pascal-ngandu.jpg" alt="Pascal" fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
          </div>
        </Card>
      </section>
    </div>
  );
}
