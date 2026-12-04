import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Card } from "@/components/ui/card";

const principles = [
  {
    title: "Clarity over complexity",
    text: "Every interface is designed to reduce friction and present decisive intelligence for disciplined trading teams."
  },
  {
    title: "Rigorous validation",
    text: "Data-driven insights and audit-ready workflows are built into the platform from day one."
  },
  {
    title: "Enterprise trust",
    text: "Security, governance, and reliability are foundational requirements for every product choice."
  }
];

const visionStatements = [
  {
    title: "Vision",
    text: "To craft a fintech ecosystem where institutional market intelligence is accessible, trusted, and actionable for serious traders worldwide."
  },
  {
    title: "Mission",
    text: "To accelerate capital deployment with validated trade planning, risk-aware decisions, and premium enterprise workflows."
  },
  {
    title: "Why TradeCoreFX Exists",
    text: "Because the modern market demands a platform that combines institutional-grade analytics, rigorous execution discipline, and a polished product experience."
  }
];

export default function FounderPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
      <section className="grid gap-12 lg:grid-cols-[0.95fr_0.9fr] lg:items-center">
        <div className="space-y-6">
          <Badge className="bg-slate-950/80 text-slate-100 ring-1 ring-slate-100/10">Founder</Badge>
          <div className="space-y-4">
            <h1 className="text-5xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-6xl">
              Pascal Ng&apos;andu
            </h1>
            <p className="text-xl font-medium text-slate-600 dark:text-slate-300">
              Founder & CEO · Lusaka, Zambia
            </p>
          </div>
          <p className="max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300">
            Pascal leads TradeCoreFX with a commitment to investor-grade product discipline, enterprise-grade workflows, and a premium experience tailored for the world’s most discerning trading institutions.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/contact" className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white">Contact leadership</Link>
            <a href="#leadership-principles" className="px-5 py-2.5 text-sm font-semibold underline underline-offset-4">View leadership principles</a>
          </div>
        </div>

        <Card className="overflow-hidden rounded-[2rem] border border-slate-200/60 bg-white shadow-soft dark:border-slate-800/80 dark:bg-slate-950">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-slate-950">
            <Image
              src="/images/founder-pascal-ngandu.jpg"
              alt="Pascal Ng'andu"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
              priority
            />
          </div>
        </Card>
      </section>

      <section className="mt-16 grid gap-6 lg:grid-cols-2">
        <Card className="rounded-[2rem] border border-slate-200/70 bg-white/95 p-8 dark:border-slate-800/75 dark:bg-slate-950/95">
          <p className="text-sm uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Biography</p>
          <h2 className="mt-4 text-3xl font-semibold text-slate-950 dark:text-white">A leader shaping fintech with institutional rigor.</h2>
          <p className="mt-6 text-sm leading-7 text-slate-600 dark:text-slate-300">
            Pascal combines years of market insight, product leadership, and operational discipline to build a platform that serves traders, educators, prop firms, and investment communities with confidence.
          </p>
          <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">
            His approach places premium design and robust analytics at the core of every feature, ensuring TradeCoreFX is built for scalability, reliability, and clear decision-making.
          </p>
        </Card>

        <div className="grid gap-6">
          {visionStatements.map((item) => (
            <Card key={item.title} className="rounded-[2rem] border border-slate-200/70 bg-white/95 p-8 dark:border-slate-800/75 dark:bg-slate-950/95">
              <p className="text-sm uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">{item.title}</p>
              <p className="mt-4 text-lg font-semibold text-slate-950 dark:text-white">{item.text}</p>
            </Card>
          ))}
        </div>
      </section>

      <section id="leadership-principles" className="mt-16 scroll-mt-32">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Leadership Principles</p>
            <h2 className="mt-4 text-3xl font-semibold text-slate-950 dark:text-white">Built on discipline, trust, and clarity.</h2>
          </div>
          <Link href="/company" className="text-sm font-semibold underline underline-offset-4">Explore TradeCoreFX values</Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {principles.map((principle) => (
            <Card key={principle.title} className="rounded-[2rem] border border-slate-200/70 bg-white/95 p-8 dark:border-slate-800/75 dark:bg-slate-950/95">
              <p className="text-sm font-semibold text-slate-950 dark:text-white">{principle.title}</p>
              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{principle.text}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-16 rounded-[2rem] border border-slate-200/70 bg-slate-950/95 p-8 text-white shadow-soft dark:border-slate-800/75 dark:bg-slate-900/95">
        <div className="grid gap-6 lg:grid-cols-2">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-cyan-200/90">Technology Vision</p>
            <h2 className="mt-4 text-3xl font-semibold">A premium software foundation for the next generation of institutional traders.</h2>
          </div>
          <div>
            <p className="text-sm leading-7 text-slate-300">
              TradeCoreFX is built to evolve with modern markets, combining secure PostgreSQL-backed persistence, Clerk authentication readiness, Stripe billing architecture, and a polished design language that supports mission-critical decision workflows.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
