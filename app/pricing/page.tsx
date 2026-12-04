import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Card } from "@/components/ui/card";

const plans = [
  {
    name: "Starter",
    price: "$49/month",
    description: "For individual traders starting to validate strategies.",
    features: ["Basic validation dashboard", "Email support", "Community access"]
  },
  {
    name: "Professional",
    price: "$199/month",
    description: "Advanced analytics for professional traders and educators.",
    featured: true,
    features: ["Multi-timeframe intelligence", "Trade plan engine", "Priority support"]
  },
  {
    name: "Team",
    price: "$499/month",
    description: "Team collaboration and shared validation workflows.",
    features: ["Team seats", "Shared validation", "Audit logs"]
  },
  {
    name: "Institutional",
    price: "$999/month",
    description: "Enterprise-grade controls, SLAs, and integrations.",
    features: ["Custom integrations", "Dedicated support", "SLA & compliance"]
  }
];

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
      <div className="space-y-4 text-center">
        <Badge>Pricing</Badge>
        <h1 className="text-4xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
          Flexible plans for fintech teams and platform launches.
        </h1>
        <p className="mx-auto max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300">
          Explore the proposed plans and contact TradeCoreFX for availability.
        </p>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {plans.map((plan) => (
          <Card key={plan.name} className={plan.featured ? "border-blue-400/30 bg-slate-950 text-white" : ""}>
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">{plan.name}</p>
                <h2 className="mt-4 text-3xl font-semibold">{plan.price}</h2>
              </div>
              {plan.featured ? <Badge>Popular</Badge> : null}
            </div>
            <p className="mt-6 text-sm leading-7 text-slate-600 dark:text-slate-300">{plan.description}</p>
            <ul className="mt-6 space-y-3 text-sm text-slate-600 dark:text-slate-300">
              {plan.features.map((feature) => (
                <li key={feature}>• {feature}</li>
              ))}
            </ul>
            <Link href="/contact" className="mt-8 inline-flex w-full justify-center rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white">
              Ask about {plan.name}
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
}
