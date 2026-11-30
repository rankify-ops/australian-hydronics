"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { BadgePercent, Clock, FileText, Home, KeyRound, Ruler, Send, ClipboardList, Truck, PackageCheck } from "lucide-react";
import { Fragment, useEffect, useRef, useState } from "react";
import { asset } from "@/lib/basePath";
import { BRANDS, CONTACT, GROUPS, PRODUCTS } from "@/content/site";
import { Arrow, Button, EASE, Heading, Reveal, useInView } from "@/components/ui";

/* ════════════════════════ 01 · How it fits together ════════════════════════ */

const SOURCES = [
  { key: "Gas boiler", p: PRODUCTS.gasBoilers, text: "A condensing gas boiler heats the water fast and hot, often 60–75°C. A good fit for radiator systems and homes already on gas." },
  { key: "Heat pump", p: PRODUCTS.heatPumps, text: "An air-to-water heat pump pulls heat from outside air and heats the water, usually to 35–55°C. Lowest running cost, and it can cool too." },
  { key: "Wood fired", p: PRODUCTS.woodFired, text: "A wood heater with a water jacket heats the room it's in, and the water for every other room on the loop." },
];

const NODES = [
  { p: PRODUCTS.heatPumps, role: "Heat source", text: "" },
  { p: PRODUCTS.buffer, role: "Buffer", text: "A buffer tank stores that heat so the unit runs in long, efficient cycles instead of short bursts." },
  { p: PRODUCTS.pumps, role: "Circulation", text: "The circulating pump moves warm water out on the flow and brings cooler water back on the return." },
  { p: PRODUCTS.partage, role: "Distribution", text: "A manifold or partage box splits the flow into zones, so each room gets what it needs." },
  { p: PRODUCTS.radiators, role: "Emitters", text: "Radiators, underfloor loops or convectors release the heat into the room, quietly and evenly." },
];


export function SystemDiagram() {
  const [active, setActive] = useState(0);
  const [src, setSrc] = useState(0);
  const source = SOURCES[src];
  const nodes = NODES.map((n, i) => (i === 0 ? { ...n, p: source.p, text: source.text } : n));
  const node = nodes[active];
  return (
    <section id="system" className="relative overflow-hidden bg-ink py-24 text-white sm:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:56px_56px]" />
      <div className="relative mx-auto max-w-[1720px] px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <Heading
            dark
            num="02"
            label="How it fits together"
            title="Whatever heats it, the loop is the same."
          />
          <Reveal delay={0.2}>
            <div className="flex flex-col items-start gap-4 lg:items-end">
            <div className="flex rounded-full border border-white/10 bg-white/[0.04] p-1" role="tablist" aria-label="Heat source">
              {SOURCES.map((x, i) => (
                <button
                  key={x.key}
                  role="tab"
                  aria-selected={src === i}
                  onClick={() => { setSrc(i); setActive(0); }}
                  className="relative rounded-full px-4 py-2 text-[13.5px] font-semibold"
                >
                  {src === i && <motion.span layoutId="src-pill" className="absolute inset-0 rounded-full bg-white" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />}
                  <span className={`relative ${src === i ? "text-ink" : "text-white/70"}`}>{x.key}</span>
                </button>
              ))}
            </div>
            <div className="flex gap-6 text-[13px] text-white/60">
              <span className="flex items-center gap-2"><span className="h-[3px] w-6 rounded bg-flow" /> Flow, warm</span>
              <span className="flex items-center gap-2"><span className="h-[3px] w-6 rounded bg-return" /> Return, cool</span>
            </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-16 flex flex-col items-stretch lg:flex-row lg:items-center">
            {nodes.map((n, i) => (
              <Fragment key={n.role}>
                <button
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className="group relative flex items-center gap-4 text-left lg:w-[clamp(120px,11vw,160px)] lg:flex-none lg:flex-col lg:gap-0 lg:text-center"
                >
                  <span
                    className={`relative flex h-[88px] w-[88px] flex-none items-center justify-center rounded-full border transition-all duration-500 lg:h-[clamp(120px,11vw,160px)] lg:w-[clamp(120px,11vw,160px)] ${
                      active === i ? "border-white/40 bg-white/[0.09]" : "border-white/10 bg-white/[0.03]"
                    }`}
                  >
                    {active === i && (
                      <motion.span layoutId="node-ring" className="absolute -inset-[6px] rounded-full border border-flow/60" transition={{ type: "spring", bounce: 0.2, duration: 0.6 }} />
                    )}
                    <AnimatePresence mode="popLayout">
                    <motion.img key={n.p.slug} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} transition={{ duration: 0.45, ease: EASE }} src={asset(n.p.img)} alt="" className="max-h-[62%] max-w-[62%] object-contain transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110" />
                    </AnimatePresence>
                  </span>
                  <span className="lg:mt-5">
                    <span className="block text-[11.5px] font-semibold uppercase tracking-[0.14em] text-white/45">{n.role}</span>
                    <span className="font-display mt-1 block text-[17px] font-semibold">{i === 4 ? "Radiators & underfloor" : n.p.name}</span>
                  </span>
                </button>
                {i < NODES.length - 1 && (
                  <div aria-hidden className="relative ml-[43px] h-10 w-[2px] lg:ml-0 lg:-mt-[70px] lg:mx-3 lg:h-auto lg:w-auto lg:flex-1 lg:self-center">
                    <div className="hidden flex-col gap-2 lg:flex">
                      <span className="pipe-flow block h-[2px] w-full" />
                      <span className="pipe-return block h-[2px] w-full" />
                    </div>
                    <span className="absolute inset-0 bg-gradient-to-b from-flow to-return lg:hidden" />
                  </div>
                )}
              </Fragment>
            ))}
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 border-t border-white/10 pt-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={`${active}-${src}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="max-w-[720px] text-[clamp(18px,1.6vw,22px)] leading-snug text-white/80"
            >
              <span className="text-white">{node.role}.</span> {node.text}
            </motion.p>
          </AnimatePresence>
          <Button href="#design" variant="light">
            Get your system designed
          </Button>
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════ 02 · Catalogue ════════════════════════ */

export function Catalogue() {
  const [g, setG] = useState(0);
  const [flash, setFlash] = useState<string | null>(null);
  const group = GROUPS[g];

  // Picking a product in search opens its tab and highlights the card.
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const on = (e: Event) => {
      const slug = (e as CustomEvent<string>).detail;
      const i = GROUPS.findIndex((x) => x.items.some((it) => it.slug === slug));
      if (i < 0) return;
      setG(i);
      setFlash(slug);
      clearTimeout(t);
      t = setTimeout(() => setFlash(null), 2200);
    };
    window.addEventListener("ah:product", on);
    return () => {
      window.removeEventListener("ah:product", on);
      clearTimeout(t);
    };
  }, []);
  return (
    <section id="catalogue" className="mx-auto max-w-[1720px] px-5 py-24 sm:px-8 sm:py-32">
      <Heading num="02" label="The range" title="Shop by what the part does." sub="Twenty hydronic ranges, sorted by where they sit in the loop." />

      <div className="mt-14 grid gap-10 lg:grid-cols-[320px_1fr]">
        <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-t lg:border-line lg:pb-0" data-lenis-prevent-wheel>
          {GROUPS.map((x, i) => (
            <button
              key={x.key}
              onClick={() => setG(i)}
              className={`group relative flex-none rounded-full px-5 py-2.5 text-left transition-colors lg:rounded-none lg:border-b lg:border-line lg:px-0 lg:py-6 ${
                i === g ? "bg-ink text-white lg:bg-transparent lg:text-ink" : "bg-white text-ink-2 lg:bg-transparent"
              }`}
            >
              {i === g && <motion.span layoutId="cat-bar" className="absolute -left-5 top-6 bottom-6 hidden w-[3px] rounded bg-brand lg:block" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />}
              <span className="flex items-baseline justify-between gap-4">
                <span className="font-display whitespace-nowrap text-[15px] font-semibold lg:text-[22px] lg:tracking-[-0.02em]">{x.name}</span>
                <span className={`hidden text-[13px] lg:block ${i === g ? "text-brand" : "text-mute"}`}>{String(x.items.length).padStart(2, "0")}</span>
              </span>
              <span className={`mt-1 hidden text-[14px] lg:block ${i === g ? "text-ink-2" : "text-mute"}`}>{x.blurb}</span>
            </button>
          ))}
        </div>

        <motion.div layout className={`grid grid-cols-2 gap-3 ${group.items.length === 4 ? "sm:grid-cols-2" : "sm:grid-cols-3"}`}>
          <AnimatePresence mode="popLayout">
            {group.items.map((p, i) => (
              <motion.a
                layout
                key={p.slug}
                href="#contact"
                initial={{ opacity: 0, y: 20, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.55, delay: i * 0.05, ease: EASE }}
                className={`card-lift group flex flex-col rounded-[20px] border bg-white p-4 transition-shadow sm:p-5 ${flash === p.slug ? "border-brand shadow-[0_0_0_4px_var(--brand-soft)]" : "border-line"}`}
              >
                <span className="relative flex h-[130px] items-center justify-center overflow-hidden rounded-[14px] bg-paper sm:h-[180px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={asset(p.img)} alt={p.name} loading="lazy" className="max-h-[78%] max-w-[78%] object-contain transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]" />
                </span>
                <span className="mt-4 flex items-start justify-between gap-2">
                  <span>
                    <span className="font-display block text-[16px] font-semibold tracking-[-0.01em] sm:text-[17px]">{p.name}</span>
                    <span className="mt-1 hidden text-[13.5px] leading-snug text-mute sm:block">{p.line}</span>
                  </span>
                  <span className="mt-0.5 flex h-8 w-8 flex-none items-center justify-center rounded-full border border-line text-ink transition-colors duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-white">
                    <Arrow className="h-3.5 w-3.5" />
                  </span>
                </span>
              </motion.a>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

/* ════════════════════════ 03 · Who we supply ════════════════════════ */

export function Audiences() {
  const trade = [
    { icon: BadgePercent, t: "Trade pricing", s: "Across the full range, once your account is open." },
    { icon: Clock, t: "Pick-ups from 6:30am", s: "Grab it before the first job. Fridays until 2:30pm." },
    { icon: FileText, t: "Price list & trade portal", s: "Current pricing and online ordering." },
    { icon: Truck, t: "Delivered to site", s: "Anywhere in Australia." },
  ];
  return (
    <section id="trade" className="border-y border-line bg-white">
      <div className="mx-auto grid max-w-[1720px] lg:grid-cols-2">
        <div className="border-line px-5 py-20 sm:px-8 sm:py-28 lg:border-r lg:pr-16">
          <Heading num="03" label="For the trade" title="Plumbers, installers and builders." />
          <ul className="mt-12 border-t border-line">
            {trade.map((x, i) => (
              <Reveal key={x.t} delay={i * 0.06}>
                <li className="group flex items-start gap-5 border-b border-line py-6">
                  <x.icon className="mt-1 h-5 w-5 flex-none text-brand" strokeWidth={1.8} />
                  <div className="flex-1">
                    <p className="font-display text-[19px] font-semibold tracking-[-0.01em]">{x.t}</p>
                    <p className="mt-1 text-[15px] text-mute">{x.s}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href="#contact">Open a trade account</Button>
              <a href="#contact" className="group inline-flex items-center gap-2 px-2 py-3.5 text-[15px] font-semibold text-brand">
                <KeyRound className="h-4 w-4" /> Trade portal login
              </a>
            </div>
          </Reveal>
        </div>

        <div className="relative overflow-hidden bg-paper-2/60 px-5 py-20 sm:px-8 sm:py-28 lg:pl-16">
          <Heading num="04" label="For homeowners" title="Building or renovating?" sub="Tell us about the house. We'll recommend a system, size it room by room and supply every part for your installer to fit." />
          <Reveal delay={0.15}>
            <div className="relative mt-12 flex h-[300px] items-end justify-center">
              <div aria-hidden className="absolute bottom-0 h-10 w-[70%] rounded-[50%] bg-ink/10 blur-xl" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset(PRODUCTS.designer.img)} alt="" className="relative z-[1] max-h-full w-auto object-contain" />
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <a href="#design" className="group mt-10 inline-flex items-center gap-2 text-[16px] font-semibold">
              <Home className="h-4 w-4 text-brand" /> Help me plan my heating <Arrow />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════ 05 · Design & quote ════════════════════════ */

const STOPS = [
  { icon: Send, t: "Send the plans", s: "Floor plans, photos, or just the room sizes." },
  { icon: Ruler, t: "We size it", s: "Heat load worked out room by room." },
  { icon: ClipboardList, t: "You get the list", s: "Every part on one quote. Nothing missed." },
  { icon: PackageCheck, t: "Pick up or ship", s: "Carrum Downs, or delivered to site." },
];

const LIST = [
  ["Air-to-water heat pump", "Heat source"],
  ["Buffer tank", "Storage"],
  ["Circulating pump", "Circulation"],
  ["Partage box, 4 zones", "Distribution"],
  ["Panel radiators × 9", "Emitters"],
  ["Thermostatic valve sets × 9", "Valves"],
  ["Insulated pipe & fittings", "Pipework"],
  ["Expansion vessel + inhibitor", "Protection"],
];

function QuoteSheet() {
  const [ref, inView] = useInView<HTMLDivElement>(0.3);
  return (
    <div ref={ref} className="relative rounded-[24px] border border-line bg-white p-6 shadow-[0_40px_80px_-40px_rgba(15,26,22,0.35)] sm:p-8">
      <div className="flex items-start justify-between gap-4 border-b border-dashed border-line pb-5">
        <div>
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-mute">System quote · example</p>
          <p className="font-display mt-1 text-[22px] font-semibold tracking-[-0.02em]">4-bed home, radiators</p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset("/img/logo-mark.webp")} alt="" className="h-9 w-auto" />
      </div>
      <ul className="mt-2">
        {LIST.map(([a, b], i) => (
          <motion.li
            key={a}
            initial={{ opacity: 0, x: -10 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.25 + i * 0.12, ease: EASE }}
            className="flex items-center justify-between gap-4 border-b border-line py-3 text-[14.5px] last:border-0"
          >
            <span className="flex items-center gap-3">
              <motion.span
                initial={{ scale: 0 }}
                animate={inView ? { scale: 1 } : {}}
                transition={{ type: "spring", delay: 0.45 + i * 0.12 }}
                className="flex h-5 w-5 items-center justify-center rounded-full bg-brand text-white"
              >
                <svg viewBox="0 0 20 20" className="h-3 w-3" fill="currentColor"><path d="M8.2 13.6 4.8 10.2l-1.2 1.2 4.6 4.6 8.4-8.4-1.2-1.2z" /></svg>
              </motion.span>
              {a}
            </span>
            <span className="text-[12.5px] text-mute">{b}</span>
          </motion.li>
        ))}
      </ul>
      <div className="flow-line mt-5 h-[2px] rounded-full" />
      <p className="mt-4 text-[13px] text-mute">Sized from the plans. Ready for your installer.</p>
    </div>
  );
}

export function DesignService() {
  const track = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start 85%", "end 55%"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <section id="design" className="mx-auto max-w-[1720px] px-5 py-24 sm:px-8 sm:py-32">
      <div className="grid gap-16 lg:grid-cols-[1fr_480px] lg:gap-20">
        <div>
          <Heading
            num="05"
            label="Design & quote"
            title="Send us the plans. We'll do the maths."
            sub="Our team sizes hydronic systems every day. You get a parts list built for the house, so nothing's oversized and nothing's left off."
          />
          <div ref={track} className="relative mt-14 pl-10">
            <div className="absolute bottom-2 left-[11px] top-2 w-[2px] bg-line" />
            <motion.div style={{ scaleY: scale }} className="absolute bottom-2 left-[11px] top-2 w-[2px] origin-top bg-gradient-to-b from-flow to-return" />
            {STOPS.map((s, i) => (
              <Reveal key={s.t} delay={i * 0.05} className={i < STOPS.length - 1 ? "pb-10" : ""}>
                <div className="relative">
                  <span className="absolute -left-10 top-0 flex h-6 w-6 items-center justify-center rounded-full border border-line bg-paper">
                    <span className="h-2 w-2 rounded-full bg-ink" />
                  </span>
                  <p className="flex items-center gap-3">
                    <s.icon className="h-4 w-4 text-brand" />
                    <span className="font-display text-[20px] font-semibold tracking-[-0.01em]">{s.t}</span>
                  </p>
                  <p className="mt-1.5 text-[15.5px] text-mute">{s.s}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <div className="mt-12 flex flex-wrap gap-3">
              <Button href="#contact">Request a design & quote</Button>
              <Button href="#contact" variant="ghost">Try the calculators</Button>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.15} className="lg:sticky lg:top-28 lg:self-start">
          <QuoteSheet />
        </Reveal>
      </div>
    </section>
  );
}

/* ════════════════════════ Brands ════════════════════════ */

export function Brands() {
  return (
    <section className="mx-auto max-w-[1720px] px-5 pb-24 sm:px-8 sm:pb-32">
      <Reveal>
        <div className="flex items-end justify-between gap-6 border-b border-line pb-5">
          <p className="font-display text-[22px] font-semibold tracking-[-0.02em]">Brands on the shelf</p>
          <p className="hidden text-[14px] text-mute sm:block">Genuine stock, backed by local warranty.</p>
        </div>
      </Reveal>
      <div className="grid grid-cols-2 sm:grid-cols-5">
        {BRANDS.map((b, i) => (
          <Reveal key={b.name} delay={(i % 5) * 0.05}>
            <div className="group flex h-[110px] items-center justify-center border-b border-line px-6 sm:border-r sm:[&:nth-child(5n)]:border-r-0">
              {b.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={asset(b.logo)}
                  alt={b.name}
                  style={{ height: b.h }}
                  className="w-auto max-w-full object-contain opacity-55 grayscale transition-all duration-500 group-hover:opacity-100 group-hover:grayscale-0"
                />
              ) : (
                <span className="font-display text-[19px] font-semibold tracking-[-0.02em] text-ink/40 transition-colors duration-500 group-hover:text-ink">{b.name}</span>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ════════════════════════ 06 · FAQ ════════════════════════ */

const FAQ = [
  ["Do you install, or supply only?", "Supply only. We design the system and supply every part, and your plumber or hydronic installer fits it. No installer yet? Ask and we'll point you to one."],
  ["Can I buy if I'm not a plumber?", "Yes. We supply homeowners, renovators and builders as well as the trade."],
  ["How do I get trade pricing?", "Open a trade account for trade pricing, the trade portal and the current price list."],
  ["Do you deliver outside Victoria?", "Yes, Australia wide. Trade customers can also pick up from Carrum Downs from 6:30am, Monday to Friday."],
  ["Can you size a system for my house?", "Yes. Send floor plans or room sizes and we'll work out the heat load room by room, then quote every part."],
];

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="border-t border-line bg-white">
      <div className="mx-auto grid max-w-[1720px] gap-12 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-[1fr_1.4fr]">
        <Heading num="06" label="FAQ" title="Straight answers." />
        <div>
          {FAQ.map(([q, a], i) => (
            <Reveal key={q} delay={i * 0.04}>
              <div className={`border-b border-line ${i === 0 ? "border-t" : ""}`}>
                <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} className="group flex w-full items-center justify-between gap-6 py-6 text-left">
                  <span className="font-display text-[clamp(18px,1.5vw,22px)] font-semibold tracking-[-0.015em]">{q}</span>
                  <span className={`flex h-9 w-9 flex-none items-center justify-center rounded-full border transition-all duration-500 ${open === i ? "rotate-45 border-ink bg-ink text-white" : "border-line"}`}>
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: EASE }} className="overflow-hidden">
                      <p className="max-w-[640px] pb-7 text-[16px] leading-relaxed text-ink-2">{a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════ 07 · Contact + footer ════════════════════════ */

const field = "peer w-full rounded-none border-0 border-b border-line bg-transparent pb-3 pt-6 text-[16px] outline-none transition-colors focus:border-ink";

function Field({ label, type = "text", required = false }: { label: string; type?: string; required?: boolean }) {
  return (
    <label className="relative block">
      <input type={type} required={required} placeholder=" " className={field} />
      <span className="pointer-events-none absolute left-0 top-6 text-[16px] text-mute transition-all duration-300 peer-focus:top-0 peer-focus:text-[12px] peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[12px]">
        {label}
      </span>
    </label>
  );
}

export function Contact() {
  const [who, setWho] = useState("Trade");
  const [need, setNeed] = useState<string[]>([]);
  const [sent, setSent] = useState(false);
  const toggle = (n: string) => setNeed((x) => (x.includes(n) ? x.filter((y) => y !== n) : [...x, n]));

  return (
    <>
      <section id="contact" className="mx-auto max-w-[1720px] px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <Heading num="07" label="Get a quote" title="Tell us about the job." sub="We'll come back within one business day with a parts list and a price." />
            <Reveal delay={0.2}>
              <dl className="mt-12 grid gap-8 sm:grid-cols-2">
                <div>
                  <dt className="text-[12px] font-semibold uppercase tracking-[0.14em] text-mute">Call</dt>
                  <dd className="mt-2">
                    <a href={CONTACT.phoneHref} className="font-display text-[26px] font-semibold tracking-[-0.02em] hover:text-brand">{CONTACT.phone}</a>
                    <a href={CONTACT.phoneAltHref} className="mt-1 block text-[15px] text-mute hover:text-ink">{CONTACT.phoneAlt}</a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] font-semibold uppercase tracking-[0.14em] text-mute">Warehouse</dt>
                  <dd className="mt-2 text-[16px] leading-relaxed">{CONTACT.address}<br />{CONTACT.suburb}</dd>
                </div>
                {[["Office", CONTACT.office], ["Trade pick-ups", CONTACT.pickups]].map(([t, rows]) => (
                  <div key={t as string}>
                    <dt className="text-[12px] font-semibold uppercase tracking-[0.14em] text-mute">{t as string}</dt>
                    {(rows as string[][]).map(([d, h]) => (
                      <dd key={d} className="mt-2 flex justify-between gap-4 text-[15px]"><span className="text-mute">{d}</span><span>{h}</span></dd>
                    ))}
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="card-shadow rounded-[28px] border border-line bg-white p-6 sm:p-10">
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div key="ok" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, ease: EASE }} className="flex min-h-[460px] flex-col items-center justify-center text-center">
                    <span className="flow-line flex h-16 w-16 items-center justify-center rounded-full text-white">
                      <svg viewBox="0 0 20 20" className="h-8 w-8" fill="currentColor"><path d="M8.2 13.6 4.8 10.2l-1.2 1.2 4.6 4.6 8.4-8.4-1.2-1.2z" /></svg>
                    </span>
                    <p className="font-display mt-6 text-[28px] font-semibold tracking-[-0.02em]">Got it. Thanks.</p>
                    <p className="mt-2 text-mute">We&apos;ll be in touch within one business day.</p>
                  </motion.div>
                ) : (
                  <motion.form key="form" exit={{ opacity: 0 }} onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
                    <p className="text-[13px] font-semibold text-mute">I&apos;m a</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {["Trade", "Homeowner", "Builder"].map((t) => (
                        <button type="button" key={t} onClick={() => setWho(t)} className={`rounded-full border px-5 py-2.5 text-[14.5px] font-semibold transition-all duration-300 ${who === t ? "border-ink bg-ink text-white" : "border-line hover:border-ink/40"}`}>
                          {t}
                        </button>
                      ))}
                    </div>
                    <div className="mt-6 grid gap-x-6 sm:grid-cols-2">
                      <Field label="Name" required />
                      <Field label="Phone" type="tel" required />
                      <Field label="Email" type="email" required />
                      <Field label={who === "Homeowner" ? "Suburb" : "Business name"} />
                    </div>
                    <p className="mt-8 text-[13px] font-semibold text-mute">What do you need?</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {["Heat pump", "Underfloor", "Radiators", "Valves & parts", "Full system design", "Trade account"].map((n) => (
                        <button type="button" key={n} onClick={() => toggle(n)} className={`rounded-full border px-4 py-2 text-[14px] font-medium transition-all duration-300 ${need.includes(n) ? "border-brand bg-brand-soft text-brand-ink" : "border-line text-ink-2 hover:border-ink/40"}`}>
                          {need.includes(n) ? "✓ " : "+ "}{n}
                        </button>
                      ))}
                    </div>
                    <label className="relative mt-4 block">
                      <textarea placeholder=" " rows={3} className={`${field} resize-none`} />
                      <span className="pointer-events-none absolute left-0 top-6 text-[16px] text-mute transition-all duration-300 peer-focus:top-0 peer-focus:text-[12px] peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[12px]">Anything else about the job</span>
                    </label>
                    <button className="group mt-8 flex w-full items-center justify-center gap-2.5 rounded-full bg-ink py-4 text-[15.5px] font-semibold text-white transition-colors duration-300 hover:bg-brand">
                      Send enquiry <Arrow />
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="relative overflow-hidden bg-ink text-white">
        <div className="flow-line h-[3px]" />
        <div className="mx-auto max-w-[1720px] px-5 pt-16 sm:px-8">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div>
              {/* Same lockup as the header (mark + wordmark), in white, so it reads on the dark footer. */}
              <a href="#top" aria-label="Australian Hydronics home" className="inline-flex items-center gap-3.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset("/img/logo-mark.webp")} alt="" className="h-[44px] w-auto [filter:brightness(0)_invert(1)]" />
                <span className="font-display leading-[0.95]">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.28em] text-white/60">Australian</span>
                  <span className="block text-[22px] font-bold uppercase tracking-[0.01em] text-white">Hydronics</span>                </span>
              </a>
              <p className="mt-6 max-w-[300px] text-[14.5px] text-white/55">Hydronic heating supplies for trade and homeowners. Supply only, Australia wide.</p>
            </div>
            {[
              ["Products", GROUPS.map((g) => g.name)],
              ["Trade", ["Open an account", "Price list", "Trade portal", "Pick-up hours"]],
              ["Help", ["Design & quote", "Calculators", "Warranty registration", "Contact"]],
            ].map(([t, items]) => (
              <div key={t as string}>
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/40">{t as string}</p>
                <ul className="mt-4 space-y-2.5">
                  {(items as string[]).map((x) => (
                    <li key={x}><a href="#top" className="text-[14.5px] text-white/75 transition-colors hover:text-white">{x}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p aria-hidden className="font-display mt-20 select-none whitespace-nowrap text-[clamp(56px,11.6vw,176px)] font-bold uppercase leading-[0.8] tracking-[-0.04em] text-white/[0.06]">
            Hydronics
          </p>
          <div className="flex flex-col gap-2 border-t border-white/10 py-6 text-[13px] text-white/40 sm:flex-row sm:justify-between">
            <span>© {new Date().getFullYear()} Australian Hydronics</span>
            <span>{CONTACT.address}, {CONTACT.suburb}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
