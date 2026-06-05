"use client";

import { motion } from "framer-motion";

const candles = [
  { open: 1.02, high: 1.05, low: 1.00, close: 1.04 },
  { open: 1.04, high: 1.06, low: 1.02, close: 1.03 },
  { open: 1.03, high: 1.07, low: 1.01, close: 1.06 },
  { open: 1.06, high: 1.08, low: 1.04, close: 1.05 },
  { open: 1.05, high: 1.09, low: 1.03, close: 1.07 },
  { open: 1.07, high: 1.1, low: 1.06, close: 1.08 },
  { open: 1.08, high: 1.12, low: 1.07, close: 1.09 },
  { open: 1.09, high: 1.11, low: 1.05, close: 1.06 }
];

function Candle({ data, index }: { data: { open: number; high: number; low: number; close: number }; index: number }) {
  const height = (data.high - data.low) * 300; // scaled
  const bodyTop = Math.max(data.open, data.close);
  const bodyBottom = Math.min(data.open, data.close);
  const bodyHeight = Math.max((bodyTop - bodyBottom) * 300, 8);
  const isBull = data.close >= data.open;

  return (
    <motion.div
      key={index}
      className="relative flex-1 min-w-[26px] max-w-[64px]"
      initial={{ y: 6 }}
      animate={{ y: [0, index % 2 === 0 ? -6 : 6, 0] }}
      transition={{ duration: 6 + index * 0.12, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
    >
      <svg viewBox="0 0 20 300" preserveAspectRatio="xMidYMid slice" className="h-48 w-full">
        <g transform="translate(10,0)">
          <line x1="0" x2="0" y1={`${(300 - (data.high - 1.0) * 300).toFixed(2)}`} y2={`${(300 - (data.low - 1.0) * 300).toFixed(2)}`} stroke="#94a3b8" strokeWidth="1" opacity="0.7" />
          <rect
            x={-8}
            y={`${(300 - (bodyTop - 1.0) * 300).toFixed(2)}`}
            width={16}
            height={bodyHeight}
            rx={4}
            fill={isBull ? "#06b6d4" : "#0ea5a4"}
            opacity={0.95}
          />
        </g>
      </svg>
    </motion.div>
  );
}

export function HeroMarketBackground() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/100 via-slate-900/95 to-slate-950/100" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.06),_transparent_22%),radial-gradient(circle_at_bottom_right,_rgba(14,165,233,0.04),_transparent_28%)] pointer-events-none" />

      <div className="absolute inset-x-0 top-0 flex h-full items-end gap-3 overflow-hidden px-4 py-8 sm:px-10 md:px-16">
        {candles.map((c, i) => (
          <Candle key={i} data={c} index={i} />
        ))}
      </div>

      <div className="absolute left-0 top-6 right-0 mx-auto w-[92%] opacity-40">
        <div
          style={{
            height: 1,
            backgroundImage: 'linear-gradient(90deg, rgba(148,163,184,0.06) 25%, rgba(148,163,184,0.02) 25%, rgba(148,163,184,0.02) 50%, rgba(148,163,184,0.06) 50%, rgba(148,163,184,0.06) 75%, rgba(148,163,184,0.02) 75%)',
            backgroundSize: '24px 1px'
          }}
        />
      </div>
    </div>
  );
}
