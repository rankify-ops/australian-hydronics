"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { asset } from "@/lib/basePath";
import { FEATURED, GROUPS } from "@/content/site";
import { Arrow, Button, EASE } from "@/components/ui";

/*
 * Hero: the headline and a product search on the left; on the right a
 * thermostat dial. The four lead ranges take turns in the middle of it, and
 * the arc round the edge fills as each one plays, warm to cool.
 */

const ALL = GROUPS.flatMap((g) => g.items.map((i) => ({ ...i, group: g.name })));
const SLIDE_MS = 4800;
const R = 190;
const C = 2 * Math.PI * R;

function Dial() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const item = FEATURED[i];

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setI((n) => (n + 1) % FEATURED.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [i, paused]);

  return (
    <div className="relative" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="relative mx-auto aspect-square w-full max-w-[560px]">
        {/* Soft warm/cool light behind the dial. */}
        <div aria-hidden className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(232,100,58,0.22),transparent_60%),radial-gradient(circle_at_75%_75%,rgba(58,143,232,0.2),transparent_60%)] blur-2xl" />

        <svg viewBox="0 0 440 440" className="absolute inset-0 h-full w-full" aria-hidden>
          <defs>
            <linearGradient id="arc" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--flow)" />
              <stop offset="100%" stopColor="var(--return)" />
            </linearGradient>
          </defs>
          {/* Face */}
          <circle cx="220" cy="220" r="206" fill="white" stroke="var(--line)" />
          <circle cx="220" cy="220" r="160" fill="var(--paper)" />
          {/* Ticks */}
          {Array.from({ length: 72 }).map((_, k) => {
            const a = (k / 72) * Math.PI * 2 - Math.PI / 2;
            const long = k % 6 === 0;
            const r1 = long ? 168 : 172;
            const r2 = 178;
            return (
              <line
                key={k}
                x1={(220 + Math.cos(a) * r1).toFixed(2)}
                y1={(220 + Math.sin(a) * r1).toFixed(2)}
                x2={(220 + Math.cos(a) * r2).toFixed(2)}
                y2={(220 + Math.sin(a) * r2).toFixed(2)}
                stroke="var(--ink)"
                strokeOpacity={long ? 0.35 : 0.14}
                strokeWidth={long ? 1.6 : 1}
              />
            );
          })}
          {/* Track + progress arc */}
          <circle cx="220" cy="220" r={R} fill="none" stroke="var(--paper-2)" strokeWidth="5" />
          <motion.circle
            key={`${i}-${paused}`}
            cx="220"
            cy="220"
            r={R}
            fill="none"
            stroke="url(#arc)"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={C}
            transform="rotate(-90 220 220)"
            initial={{ strokeDashoffset: C }}
            animate={{ strokeDashoffset: paused ? C * 0.35 : 0 }}
            transition={{ duration: paused ? 0.6 : SLIDE_MS / 1000, ease: paused ? EASE : "linear" }}
          />
        </svg>

        {/* Product */}
        <div className="absolute inset-[22%] flex items-center justify-center">
          <AnimatePresence mode="popLayout">
            <motion.img
              key={item.slug}
              src={asset(item.img)}
              alt={item.name}
              initial={{ opacity: 0, scale: 0.86, y: 16, filter: "blur(8px)" }}
              animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 1.06, y: -12, filter: "blur(8px)" }}
              transition={{ duration: 0.8, ease: EASE }}
              className="max-h-full max-w-full object-contain drop-shadow-[0_24px_30px_rgba(15,26,22,0.22)]"
            />
          </AnimatePresence>
        </div>

        {/* Readout, like a thermostat display. */}
        <div className="absolute bottom-[9%] left-1/2 -translate-x-1/2">
          <AnimatePresence mode="wait">
            <motion.a
              key={item.slug}
              href="#catalogue"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="group flex items-center gap-2 whitespace-nowrap rounded-full bg-ink px-4 py-2 text-[13px] font-semibold text-white"
            >
              {item.name} <Arrow className="h-3.5 w-3.5" />
            </motion.a>
          </AnimatePresence>
        </div>
      </div>

      {/* Range selector */}
      <div className="mx-auto mt-6 grid max-w-[560px] grid-cols-4 gap-2">
        {FEATURED.map((f, k) => (
          <button
            key={f.slug}
            onClick={() => setI(k)}
            className={`rounded-xl px-2 py-2.5 text-[12.5px] font-semibold transition-colors duration-300 sm:text-[13px] ${
              k === i ? "bg-white text-ink shadow-[0_6px_20px_-10px_rgba(15,26,22,0.3)]" : "text-mute hover:text-ink"
            }`}
          >
            {f.name.replace("Underfloor heating", "Underfloor").replace("Panel radiators", "Radiators").replace("Radiator valves", "Valves")}
          </button>
        ))}
      </div>
    </div>
  );
}

function ProductSearch() {
  const [q, setQ] = useState("");
  const [focus, setFocus] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return ALL.slice(0, 6);
    return ALL.filter((p) => (p.name + " " + p.group + " " + (p.line ?? "")).toLowerCase().includes(s)).slice(0, 6);
  }, [q]);

  useEffect(() => {
    const off = (e: MouseEvent) => {
      if (!box.current?.contains(e.target as Node)) setFocus(false);
    };
    document.addEventListener("mousedown", off);
    return () => document.removeEventListener("mousedown", off);
  }, []);

  return (
    <div ref={box} className="relative max-w-[540px]">
      <label className={`flex items-center gap-3 rounded-2xl border bg-white px-5 py-4 transition-all duration-300 ${focus ? "border-ink/30 shadow-[0_20px_50px_-24px_rgba(15,26,22,0.35)]" : "border-line"}`}>
        <Search className="h-5 w-5 flex-none text-mute" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onFocus={() => setFocus(true)}
          placeholder="Search heat pumps, manifolds, valves…"
          className="w-full bg-transparent text-[16px] outline-none placeholder:text-mute"
          aria-label="Search products"
        />
        <kbd className="hidden rounded-md border border-line px-1.5 py-0.5 text-[11px] text-mute sm:block">20 ranges</kbd>
      </label>
      <AnimatePresence>
        {focus && (
          <motion.ul
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="absolute inset-x-0 top-[calc(100%+8px)] z-20 overflow-hidden rounded-2xl border border-line bg-white p-2 shadow-[0_30px_60px_-30px_rgba(15,26,22,0.4)]"
          >
            {results.length === 0 && <li className="px-3 py-4 text-[14px] text-mute">Nothing by that name. Call us, we probably have it.</li>}
            {results.map((r) => (
              <li key={r.slug}>
                <a href="#catalogue" onClick={() => setFocus(false)} className="group flex items-center gap-3 rounded-xl px-3 py-2 hover:bg-paper">
                  <span className="flex h-10 w-10 flex-none items-center justify-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={asset(r.img)} alt="" className="max-h-full max-w-full object-contain" />
                  </span>
                  <span className="flex-1">
                    <span className="block text-[14.5px] font-semibold">{r.name}</span>
                    <span className="block text-[12.5px] text-mute">{r.group}</span>
                  </span>
                  <Arrow className="h-4 w-4 text-mute" />
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

const word = {
  hidden: { opacity: 0, y: "0.6em" },
  show: (k: number) => ({ opacity: 1, y: 0, transition: { duration: 0.9, delay: 0.1 + k * 0.06, ease: EASE } }),
};

export function Hero() {
  const lines = [["Every", "part"], ["of", "the", "system."], ["One", "supplier."]];
  let k = 0;
  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-[112px] sm:pt-[132px] lg:pb-24">
      {/* Fine blueprint grid, fading out. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [background-image:linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(70%_60%_at_70%_40%,black,transparent)] opacity-60"
      />

      <div className="relative mx-auto grid max-w-[1360px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.08fr_1fr] lg:gap-8">
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-mute"
          >
            <span className="text-brand">Hydronic supply</span>
            <span className="hidden h-1 w-1 rounded-full bg-mute/50 sm:block" />
            <span className="hidden sm:inline">Trade & homeowners</span>
            <span className="h-1 w-1 rounded-full bg-mute/50" />
            Australia wide
          </motion.p>

          <h1 className="font-display mt-6 text-[clamp(44px,5.7vw,88px)] font-semibold leading-[0.92] tracking-[-0.045em]">
            {lines.map((l, li) => (
              <span key={li} className="block overflow-hidden pb-[0.06em]">
                {l.map((w) => (
                  <motion.span key={w + li} custom={k++} variants={word} initial="hidden" animate="show" className={`mr-[0.22em] inline-block ${w === "One" || w === "supplier." ? "text-brand" : ""}`}>
                    {w}
                  </motion.span>
                ))}
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6, ease: EASE }}
            className="mt-7 max-w-[500px] text-[17px] leading-relaxed text-ink-2"
          >
            Heat pumps, underfloor, radiators, valves and the fittings between them, in stock at Carrum Downs and shipped Australia wide. Supply only.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.72, ease: EASE }} className="mt-9">
            <ProductSearch />
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button href="#design">Get a system designed</Button>
              <Button href="#trade" variant="ghost">
                Open a trade account
              </Button>
            </div>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, delay: 0.2, ease: EASE }}>
          <Dial />
        </motion.div>
      </div>

      {/* Facts ribbon, underlined by the flow/return line. */}
      <div className="relative mx-auto mt-16 max-w-[1360px] px-5 sm:px-8 lg:mt-20">
        <div className="flow-line h-[2px] w-full rounded-full opacity-70" />
        <dl className="grid grid-cols-2 gap-y-6 pt-7 sm:grid-cols-4">
          {[
            ["Supply only", "For your installer"],
            ["Trade pricing", "With a trade account"],
            ["From 6:30am", "Trade counter pick-ups"],
            ["5-year", "Extended warranty available"],
          ].map(([a, b]) => (
            <div key={a}>
              <dt className="font-display text-[22px] font-semibold tracking-[-0.02em]">{a}</dt>
              <dd className="mt-1 text-[14px] text-mute">{b}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
