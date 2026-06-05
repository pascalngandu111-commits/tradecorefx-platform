import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export default function CompanyPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
      <div className="space-y-4">
        <Badge>Company</Badge>
        <h1 className="text-4xl font-semibold tracking-tight text-slate-950 dark:text-white">About TradeCoreFX</h1>
        <p className="max-w-3xl text-sm leading-7 text-slate-600 dark:text-slate-300">We build premium institutional market intelligence for execution teams, prop firms, and investment communities.</p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Card>
          <h3 className="text-lg font-semibold">Mission</h3>
          <p className="mt-2 text-sm text-slate-600">Deliver validated trade tooling and analytics with enterprise-grade reliability.</p>
        </Card>
        <Card>
          <h3 className="text-lg font-semibold">Values</h3>
          <p className="mt-2 text-sm text-slate-600">Design excellence, validation-first engineering, and relentless focus on risk management.</p>
        </Card>
      </div>
    </div>
  );
}
