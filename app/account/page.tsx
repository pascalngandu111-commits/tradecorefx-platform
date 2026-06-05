import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function AccountPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <Badge>Account</Badge>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 dark:text-white">Member controls and billing status.</h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300">
            A simple account shell ready for Clerk authentication and subscription management workflows.
          </p>
        </div>
        <Button variant="secondary">Manage subscriptions</Button>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Card className="space-y-6">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Profile</p>
            <h2 className="mt-4 text-xl font-semibold text-slate-950 dark:text-white">Personal details</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="name">Full name</Label>
              <Input id="name" defaultValue="Ava Carter" />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" defaultValue="ava@tradecorefx.com" />
            </div>
          </div>
          <div>
            <Label htmlFor="about">About your strategy</Label>
            <Textarea id="about" defaultValue="Scaling a modern asset management platform with high reliability." />
          </div>
          <Button>Save updates</Button>
        </Card>

        <Card className="space-y-6">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Billing</p>
            <h2 className="mt-4 text-xl font-semibold text-slate-950 dark:text-white">Subscription plan</h2>
          </div>
          <div className="space-y-3 rounded-3xl border border-border bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-950">
            <p className="text-sm font-semibold text-slate-950 dark:text-white">Growth plan</p>
            <p className="text-sm text-slate-600 dark:text-slate-300">$129 / month</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">Next payment: June 28, 2026</p>
          </div>
          <Button variant="ghost">Update billing method</Button>
        </Card>
      </div>
    </div>
  );
}
