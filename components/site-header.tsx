"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MainNav } from "@/components/main-nav";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const { theme, setTheme } = useTheme();

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-slate-900 to-blue-600 text-white shadow-soft">
            TC
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">TradeCoreFX</p>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">Premium fintech infrastructure</p>
          </div>
        </div>

        <MainNav />

        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            className="h-11 w-11 rounded-full p-0"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
          <Button variant="secondary" className="hidden sm:inline-flex">
            Sign in
          </Button>
        </div>
      </div>
    </header>
  );
}
