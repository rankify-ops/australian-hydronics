"use client";

import { motion } from "framer-motion";
import { BadgePercent, Clock, FileText, Ruler, Send, ClipboardList, PackageCheck, Truck } from "lucide-react";
import { useEffect, useState } from "react";
import { asset } from "@/lib/basePath";
import { GROUPS } from "@/content/site";
import { Arrow, Button, EASE, Heading, Reveal } from "@/components/ui";

/* ════════════════════════ Shop by range: photo tiles ════════════════════════ */

const TILES = [
  { name: "Radiators", sub: "Panel, designer and vertical", img: "/img/photos/tile-radiators.webp", cls: "lg:col-span-2 lg:row-span-2" },
  { name: "Underfloor heating", sub: "Pipe, manifolds and controls", img: "/img/photos/tile-underfloor.webp", cls: "" },
  { name: "Heat pumps", sub: "Air-to-water, heating and cooling", img: "/img/photos/tile-heat-pump.webp", cls: "" },
  { name: "Gas boilers", sub: "Condensing, wall hung", img: "/img/photos/tile-boiler.webp", cls: "" },
  { name: "Towel rails", sub: "Hydronic bathroom heating", img: "/img/photos/tile-towel-rail.webp", cls: "" },
];

export function RangeTiles() {
  return (
    <section id="ranges" className="mx-auto max-w-[1720px] px-5 py-20 sm:px-8 sm:py-28">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <Heading num="01" label="Shop by range" title="Start with the room. We'll supply the rest." />
        <Reveal delay={0.15}>
          <a href="#catalogue" className="group inline-flex items-center gap-2 text-[15px] font-semibold">
            View all 20 ranges <Arrow />
          </a>
        </Reveal>
      </div>

      <div className="mt-12 grid auto-rows-[260px] gap-3 sm:grid-cols-2 lg:auto-rows-[300px] lg:grid-cols-4">
        {TILES.map((t, i) => (
          <Reveal key={t.name} delay={i * 0.06} className={t.cls}>
            <a href="#catalogue" className="card-shadow group relative flex h-full overflow-hidden rounded-[22px] bg-paper-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset(t.img)}
                alt={t.name}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
              />
              <span aria-hidden className="absolute inset-0 bg-[linear-gradient(0deg,rgba(8,14,11,0.72)_0%,rgba(8,14,11,0.1)_45%,transparent_70%)]" />
              <span className="relative mt-auto flex w-full items-end justify-between gap-4 p-6 text-white">
                <span>
                  <span className={`font-display block font-semibold tracking-[-0.02em] ${i === 0 ? "text-[clamp(26px,2.4vw,36px)]" : "text-[21px]"}`}>{t.name}</span>
                  <span className="mt-1 block text-[14px] text-white/75">{t.sub}</span>
                </span>
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-white/15 backdrop-blur-md transition-colors duration-300 group-hover:bg-white group-hover:text-ink">
                  <Arrow />
                </span>
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ════════════════════════ Full range index ════════════════════════ */

export function CatalogueIndex() {
  const [flash, setFlash] = useState<string | null>(null);
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const on = (e: Event) => {
      setFlash((e as CustomEvent<string>).detail);
      clearTimeout(t);
      t = setTimeout(() => setFlash(null), 2400);
    };
    window.addEventListener("ah:product", on);
    return () => {
      window.removeEventListener("ah:product", on);
      clearTimeout(t);
    };
  }, []);

  return (
    <section id="catalogue" className="border-y border-line bg-white">
      <div className="mx-auto max-w-[1720px] px-5 py-20 sm:px-8 sm:py-28">
        <Heading num="03" label="The full range" title="Twenty ranges, one supplier." sub="Everything for a hydronic system, sorted by where it sits in the loop. Tap any range to ask for pricing and stock." />
        <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 xl:grid-cols-4 [&>*]:min-w-0">
          {GROUPS.map((g, gi) => (
            <Reveal key={g.key} delay={gi * 0.06}>
              <div>
                <div className="flex items-baseline justify-between border-b border-ink pb-3">
                  <p className="font-display text-[20px] font-semibold tracking-[-0.02em]">{g.name}</p>
                  <span className="text-[13px] text-mute">{String(g.items.length).padStart(2, "0")}</span>
                </div>
                <ul>
                  {g.items.map((p) => (
                    <li key={p.slug}>
                      <a
                        href="#contact"
                        className={`group flex items-center gap-4 border-b border-line py-3 transition-colors duration-300 ${flash === p.slug ? "bg-brand-soft" : "hover:bg-paper"}`}
                      >
                        <span className="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-paper p-1.5 transition-colors group-hover:bg-white">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={asset(p.img)} alt="" loading="lazy" className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-110" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[15px] font-semibold">{p.name}</span>
                          <span className="block truncate text-[13px] text-mute">{p.line}</span>
                        </span>
                        <Arrow className="h-4 w-4 flex-none text-mute opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════ Trade band ════════════════════════ */

export function TradeBand() {
  const items = [
    { icon: BadgePercent, t: "Trade pricing", s: "Across the full range." },
    { icon: Clock, t: "Pick-ups from 6:30am", s: "Monday to Friday." },
    { icon: FileText, t: "Price list & portal", s: "Order and reorder online." },
    { icon: Truck, t: "Delivered to site", s: "Anywhere in Australia." },
  ];
  return (
    <section id="trade" className="relative isolate overflow-hidden text-white">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset("/img/photos/band-trade.webp")} alt="" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(8,14,11,0.9)_0%,rgba(8,14,11,0.7)_50%,rgba(8,14,11,0.35)_100%)]" />
      <div className="mx-auto grid max-w-[1720px] gap-12 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-[1fr_1fr] lg:items-end">
        <div>
          <Heading dark num="04" label="For the trade" title="Plumbers, installers and builders: everything for the job, ready when you are." />
          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href="#contact" variant="light">Open a trade account</Button>
              <a href="#contact" className="group inline-flex items-center gap-2.5 rounded-full border border-white/30 px-6 py-3.5 text-[15px] font-semibold transition-colors hover:bg-white/10">
                Trade portal login <Arrow />
              </a>
            </div>
          </Reveal>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {/* The glass card animates itself (fade + slide, no filter). Wrapping it in
              Reveal faded/blurred its parent, which switches backdrop-filter off until
              the animation ends, so the frost popped in late. */}
          {items.map((x, i) => (
            <motion.div
              key={x.t}
              className="glass-dark h-full rounded-2xl p-6"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.1 + i * 0.06, ease: EASE }}
            >
              <x.icon className="h-5 w-5 text-white" strokeWidth={1.8} />
              <p className="font-display mt-5 text-[19px] font-semibold">{x.t}</p>
              <p className="mt-1 text-[14.5px] text-white/65">{x.s}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════ Design & quote split ════════════════════════ */

const STEPS = [
  { icon: Send, t: "Send the plans", s: "Floor plans, photos, or just the room sizes." },
  { icon: Ruler, t: "We size it", s: "Heat load worked out room by room." },
  { icon: ClipboardList, t: "You get the list", s: "Every part on one quote. Nothing missed." },
  { icon: PackageCheck, t: "Pick up or ship", s: "Carrum Downs, or delivered to site." },
];

export function DesignSplit() {
  return (
    <section id="design" className="mx-auto max-w-[1720px] px-5 py-20 sm:px-8 sm:py-28">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="relative">
          <div className="card-shadow relative h-[420px] overflow-hidden rounded-[28px] sm:h-[560px] lg:h-full lg:min-h-[620px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("/img/photos/manifold.webp")} alt="Underfloor heating manifold" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
            className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/60 bg-white/85 p-5 shadow-[0_30px_60px_-30px_rgba(15,26,22,0.5)] backdrop-blur-xl sm:left-auto sm:w-[340px]"
          >
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-mute">Example quote</p>
            <p className="font-display mt-1 text-[18px] font-semibold">4-bed home, underfloor</p>
            <ul className="mt-3 space-y-1.5 text-[13.5px]">
              {["Heat pump + buffer tank", "8-zone manifold", "PEX pipe, 1,200 m", "Zone thermostats × 8"].map((x) => (
                <li key={x} className="flex items-center gap-2">
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-brand text-white">
                    <svg viewBox="0 0 20 20" className="h-2.5 w-2.5" fill="currentColor"><path d="M8.2 13.6 4.8 10.2l-1.2 1.2 4.6 4.6 8.4-8.4-1.2-1.2z" /></svg>
                  </span>
                  {x}
                </li>
              ))}
            </ul>
            <div className="flow-line mt-4 h-[2px] rounded-full" />
          </motion.div>
        </div>

        <div className="flex flex-col justify-center">
          <Heading num="05" label="Design & quote" title="Send us the plans. We'll do the maths." sub="Building or renovating? Our team sizes hydronic systems every day, for homeowners and installers alike. You get a parts list built for the house." />
          <ol className="mt-10 grid gap-3 sm:grid-cols-2">
            {STEPS.map((s, i) => (
              <Reveal key={s.t} delay={i * 0.06}>
                <li className="card-shadow h-full rounded-2xl border border-line bg-white p-5">
                  <span className="flex items-center justify-between">
                    <s.icon className="h-5 w-5 text-brand" strokeWidth={1.8} />
                    <span className="text-[12px] font-semibold text-mute">Step {i + 1}</span>
                  </span>
                  <p className="font-display mt-4 text-[18px] font-semibold">{s.t}</p>
                  <p className="mt-1 text-[14.5px] text-mute">{s.s}</p>
                </li>
              </Reveal>
            ))}
          </ol>
          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href="#contact">Request a design & quote</Button>
              <Button href="#contact" variant="ghost">Try the calculators</Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
