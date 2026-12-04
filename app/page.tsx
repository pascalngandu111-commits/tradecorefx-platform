import Image from "next/image";
import Link from "next/link";
import { Shield, Sparkles, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { HeroMarketBackground } from "@/components/hero-market-background";

const features = [
  {
    title: "Institutional-grade signals",
    description: "Market intelligence built for execution teams, prop firms, and trading desks.",
    icon: TrendingUp
  },
  {
    title: "Analytics you can trust",
    description: "Validation workflows, risk analytics, and decision support in a premium interface.",
    icon: Shield
  },
  {
    title: "Designed for serious workflows",
    description: "A responsive platform shell optimized for professional traders and investors.",
    icon: Sparkles
  }
];

export default function HomePage() {
  return (
    <div className="relative overflow-hidden bg-slate-950 text-white">
      <HeroMarketBackground />
      <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="max-w-3xl">
          <Badge className="bg-cyan-400/10 text-cyan-200 ring-1 ring-cyan-400/20">Institutional intelligence</Badge>
          <h1 className="mt-6 text-5xl font-semibold tracking-tight text-white sm:text-6xl">
            Institutional Market Intelligence for Serious Traders
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            TradeCoreFX provides institutional-grade market intelligence, professional trade plans, risk-management systems, validation analytics, and decision-support tools for traders, educators, prop firms, and investment communities.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <Link href="/dashboard" className="inline-flex min-w-[180px] items-center justify-center rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">
              Start Analysis
            </Link>
            <Link href="/validation" className="inline-flex min-w-[180px] items-center justify-center rounded-full border border-white/15 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-300/30 hover:bg-white/15">
              View Validation Results
            </Link>
            <Link href="/platform" className="inline-flex min-w-[180px] items-center justify-center rounded-full bg-slate-800/95 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:bg-slate-700/95">
              Explore Platform
            </Link>
          </div>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-[1.18fr_0.82fr] lg:items-start">
          <div className="grid gap-6">
            <Card className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
              <p className="text-sm uppercase tracking-[0.32em] text-cyan-200/80">Enterprise foundation</p>
              <h2 className="mt-4 text-3xl font-semibold text-white">A financial command center for professionals.</h2>
              <p className="mt-4 text-sm leading-7 text-slate-300">
                Launch a dark institutional platform designed to support disciplined traders with concise workflow clarity, clean reporting, and polished market execution interfaces.
              </p>
            </Card>

            <div className="grid gap-4 sm:grid-cols-2">
              {features.map((feature) => (
                <Card key={feature.title} className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-cyan-400/10 text-cyan-200">
                    <feature.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-white">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{feature.description}</p>
                </Card>
              ))}
            </div>
          </div>

          <Card className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/95 p-6 shadow-soft backdrop-blur-xl">
            <div className="grid gap-6 md:grid-cols-[0.95fr_0.75fr] lg:grid-cols-1">
              <div className="space-y-4">
                <p className="text-sm uppercase tracking-[0.28em] text-cyan-200/80">Founder spotlight</p>
                <h2 className="text-3xl font-semibold text-white">Pascal Ng&apos;andu</h2>
                <p className="text-sm leading-7 text-slate-300">
                  Founder & CEO · Lusaka, Zambia. Leading TradeCoreFX with a mission to deliver investor-grade systems and rigorous trade validation for the world’s most serious professional communities.
                </p>
                <div className="grid gap-3 sm:grid-cols-3">
                  <div className="rounded-3xl bg-slate-900/80 p-5">
                    <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Location</p>
                    <p className="mt-3 text-sm font-semibold text-white">Lusaka, Zambia</p>
                  </div>
                  <div className="rounded-3xl bg-slate-900/80 p-5">
                    <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Expertise</p>
                    <p className="mt-3 text-sm font-semibold text-white">Fintech leadership</p>
                  </div>
                  <div className="rounded-3xl bg-slate-900/80 p-5">
                    <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Focus</p>
                    <p className="mt-3 text-sm font-semibold text-white">Market intelligence</p>
                  </div>
                </div>
              </div>
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-800/90 p-2">
                <div className="aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-slate-950">
                  <Image
                    src="/images/founder-pascal-ngandu.jpg"
                    alt="Pascal Ng'andu founder profile"
                    fill
                    sizes="(min-width: 1024px) 35vw, 100vw"
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
