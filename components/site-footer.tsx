import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/80 bg-background/95 py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 text-sm text-slate-600 dark:text-slate-300 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <p>TradeCoreFX © {new Date().getFullYear()}. Designed for modern fintech platforms.</p>
        <div className="flex flex-wrap gap-4">
          <Link href="/pricing" className="hover:text-slate-900 dark:hover:text-white">
            Pricing
          </Link>
          <Link href="/founder" className="hover:text-slate-900 dark:hover:text-white">
            Founder
          </Link>
          <Link href="/account" className="hover:text-slate-900 dark:hover:text-white">
            Account
          </Link>
        </div>
      </div>
    </footer>
  );
}
