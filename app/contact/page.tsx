import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
      <div className="space-y-4">
        <Badge>Contact</Badge>
        <h1 className="text-4xl font-semibold tracking-tight text-slate-950 dark:text-white">Get in touch</h1>
        <p className="max-w-3xl text-sm leading-7 text-slate-600 dark:text-slate-300">Contact TradeCoreFX for partnerships, investor inquiries, or product questions.</p>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <p className="text-sm text-slate-500">Phone</p>
          <p className="mt-2 text-lg font-semibold">+260962947441</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">Email</p>
          <p className="mt-2 text-lg font-semibold">support@tradecorefx.com</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">Location</p>
          <p className="mt-2 text-lg font-semibold">Lusaka, Zambia</p>
        </Card>
      </div>

      <section className="mt-8">
        <Card>
          <p className="text-sm text-slate-500">Website</p>
          <a href="https://tradecorefx.com" className="mt-2 block text-lg font-semibold text-slate-950 dark:text-white">https://tradecorefx.com</a>
        </Card>
      </section>
    </div>
  );
}
