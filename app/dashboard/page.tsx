"use client";

import { motion } from "framer-motion";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const data = [
  { name: "Mon", value: 180 },
  { name: "Tue", value: 240 },
  { name: "Wed", value: 220 },
  { name: "Thu", value: 285 },
  { name: "Fri", value: 325 },
  { name: "Sat", value: 310 },
  { name: "Sun", value: 340 }
];

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <Badge>Dashboard</Badge>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 dark:text-white">Operational finance and market signals.</h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300">
            A clean analytics shell with space for portfolio performance, liquidity snapshots, and compliance-ready reporting.
          </p>
        </div>
        <Button variant="secondary">Connect accounting</Button>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <Card>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Total volume</p>
          <p className="mt-4 text-3xl font-semibold text-slate-950 dark:text-white">$1.2M</p>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Last 30 days</p>
        </Card>

        <Card>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Active accounts</p>
          <p className="mt-4 text-3xl font-semibold text-slate-950 dark:text-white">812</p>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Connected via Clerk</p>
        </Card>

        <Card>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Recurring revenue</p>
          <p className="mt-4 text-3xl font-semibold text-slate-950 dark:text-white">$64.5K</p>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Monthly plan estimates</p>
        </Card>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mt-10 rounded-[2rem] border border-border bg-card p-6 shadow-soft"
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Trading momentum</p>
            <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">Sentiment curve</h2>
          </div>
          <Badge>Live simulation</Badge>
        </div>
        <div className="mt-8 h-[320px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 15, right: 20, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#38bdf8" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#64748b" }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "#64748b" }} />
              <Tooltip contentStyle={{ borderRadius: 18, border: "1px solid #e2e8f0" }} />
              <Area type="monotone" dataKey="value" stroke="#38bdf8" fill="url(#colorValue)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  );
}
