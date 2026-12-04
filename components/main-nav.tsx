"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navItems = [
  { title: "Platform", href: "/platform" },
  { title: "Validation", href: "/validation" },
  { title: "Methodology", href: "/methodology" },
  { title: "Technology", href: "/technology" },
  { title: "Investors", href: "/investors" },
  { title: "Company", href: "/company" },
  { title: "Founder", href: "/founder" },
  { title: "Pricing", href: "/pricing" },
  { title: "Contact", href: "/contact" },
  { title: "Dashboard", href: "/dashboard" },
  { title: "Account", href: "/account" }
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main navigation" className="flex items-center gap-1 overflow-x-auto text-sm font-medium text-slate-600 dark:text-slate-300">
      {navItems.map((item) => {
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "shrink-0 rounded-full px-4 py-2 transition-colors duration-150 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white",
              active && "bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white"
            )}
          >
            {item.title}
          </Link>
        );
      })}
    </nav>
  );
}
