"use client";

import { asset } from "@/lib/basePath";
import { CONTACT } from "@/content/site";
import { Arrow, Counter, Reveal, SectionHeading } from "@/components/ui";
import { BadgePercent, Clock, FileText, Ruler, ShieldCheck, Truck, Wrench, Home, Calculator, PackageCheck, Send, ClipboardList } from "lucide-react";

const I = ({ icon: Icon }: { icon: typeof Clock }) => (
  <Icon className="h-[22px] w-[22px]" strokeWidth={1.7} absoluteStrokeWidth />
);

/* ── Who we supply ─────────────────────────────────────────────────────── */

export function Audiences() {
  return (
    <section id="trade" className="mx-2 scroll-mt-20 rounded-3xl bg-white">
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-10 sm:py-24">
        <SectionHeading
          label="Who we supply"
          heading="Built for the trade."
          headingDim="Open to everyone doing the job right."
        />

        <div className="mt-10 grid gap-4 sm:mt-14 lg:grid-cols-[1.25fr_1fr]">
          <Reveal>
            <div className="grain hero-bg relative flex h-full flex-col overflow-hidden rounded-3xl p-7 text-white sm:p-10">
              <span aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(47,191,106,0.35)_0%,rgba(47,191,106,0)_70%)] blur-[30px]" />
              <div className="relative z-[2] flex flex-1 flex-col">
                <span className="flex h-12 w-12 items-center justify-center rounded-[14px] border border-white/15 bg-white/10 text-brand-bright">
                  <I icon={Wrench} />
                </span>
                <h3 className="mt-6 text-[clamp(24px,2.2vw,34px)] font-medium leading-[1.08] tracking-[-0.04em]">
                  Plumbers, installers and builders
                </h3>
                <p className="mt-3 max-w-[460px] text-[15.5px] leading-relaxed text-white/65">
                  Open a trade account for trade pricing, the trade portal and the current price list.
                  Order ahead and pick up from the counter before your first job.
                </p>
                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {[
                    [BadgePercent, "Trade discounts"],
                    [Clock, "Pick-ups from 6:30am"],
                    [FileText, "Price list & trade portal"],
                    [Truck, "Delivered to site, Australia wide"],
                  ].map(([icon, t]) => (
                    <li key={t as string} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 text-[14.5px] text-white/85">
                      <span className="text-brand-bright"><I icon={icon as typeof Clock} /></span>
                      {t as string}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3 pt-2">
                  <a href="#contact" className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-[14.5px] font-semibold text-ink transition-transform hover:-translate-y-0.5">
                    Open a trade account <Arrow />
                  </a>
                  <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-[14.5px] font-semibold text-white transition-colors hover:bg-white/10">
                    Download the price list
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex h-full flex-col rounded-3xl border border-line bg-paper p-7 sm:p-10">
              <span className="flex h-12 w-12 items-center justify-center rounded-[14px] border border-line bg-white text-brand-text">
                <I icon={Home} />
              </span>
              <h3 className="mt-6 text-[clamp(24px,2.2vw,34px)] font-medium leading-[1.08] tracking-[-0.04em]">
                Homeowners and renovators
              </h3>
              <p className="mt-3 text-[15.5px] leading-relaxed text-grey">
                Planning hydronic heating for your home? Tell us about the house and we&apos;ll
                recommend the system, size it room by room and supply every part for your installer.
              </p>
              <div className="relative mt-8 flex flex-1 items-end justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset("/img/cat/designer-radiators.webp")} alt="" className="max-h-[220px] w-auto object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.15)]" />
              </div>
              <a href="#design" className="group mt-8 inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand-text">
                Help me plan my system <Arrow />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ── Design & quote service ────────────────────────────────────────────── */

const STEPS = [
  { idx: "01", icon: Send, title: "Send us the plans", desc: "Floor plans, photos or just the room sizes. Whatever you have." },
  { idx: "02", icon: Ruler, title: "We size the system", desc: "Heat load worked out room by room, then the right heat source and emitters." },
  { idx: "03", icon: ClipboardList, title: "You get a full list", desc: "Every pump, valve, fitting and pipe length on one quote. Nothing missed." },
  { idx: "04", icon: PackageCheck, title: "Pick up or delivered", desc: "Collect from Carrum Downs or have it shipped to site anywhere in Australia." },
];

export function DesignService() {
  return (
    <section id="design" className="mx-auto max-w-[1400px] scroll-mt-20 px-5 py-16 sm:px-10 sm:py-24 lg:py-32">
      <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
        <SectionHeading
          label="Design & quote"
          heading="Not sure exactly what you need?"
          headingDim="Send us the plans. We'll do the maths."
          sub="Our team designs hydronic systems every day. You get a parts list sized for the house, so nothing's oversized and nothing's left off."
        />
        <Reveal delay={0.2}>
          <div className="flex flex-wrap gap-3">
            <a href="#contact" className="neu-btn-dark group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[15px] font-semibold text-white hover:bg-brand">
              Request a design & quote <Arrow />
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-6 py-3.5 text-[15px] font-semibold transition-colors hover:border-ink/30">
              <Calculator className="h-4 w-4" /> Try the calculators
            </a>
          </div>
        </Reveal>
      </div>

      <div className="mt-10 grid sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((s, i) => (
          <Reveal key={s.idx} delay={i * 0.08}>
            <div className="neu flex h-full flex-col gap-5 rounded-2xl border border-line bg-white p-[30px]">
              <div className="flex items-start justify-between gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-brand/10 text-brand-text">
                  <I icon={s.icon} />
                </span>
                <span className="text-[13px] font-semibold tracking-[-0.04em] text-grey">{s.idx}</span>
              </div>
              <h4 className="text-[19px] font-semibold tracking-[-0.02em]">{s.title}</h4>
              <p className="text-[15px] leading-snug text-grey">{s.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ── Why us / stats manifesto ──────────────────────────────────────────── */

export function WhyUs() {
  const stats = [
    { n: 20, s: "", label: "Hydronic product ranges under one roof" },
    { n: 5, s: "-year", label: "Extended warranty available" },
    { n: 6, s: ":30am", label: "Trade counter opens, Monday to Friday" },
  ];
  return (
    <section className="mx-2 rounded-3xl bg-white">
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-10 sm:py-24 lg:py-32">
        <div className="max-w-[1080px]">
          <Reveal>
            <p className="mb-5 font-semibold">Australian Hydronics</p>
          </Reveal>
          <Reveal>
            <p className="mb-8 text-[clamp(28px,2.8vw,52px)] font-medium leading-[1.08] tracking-[-0.05em]">
              One supplier for the whole system, so the job doesn&apos;t stop for a missing part.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-[780px] text-[clamp(17px,1.3vw,22px)] font-medium tracking-[-0.02em] text-grey">
              We only do hydronics. That means the heat pump, the radiators, the manifold and the
              fittings that join them all come from the same shelf, from people who know how they fit together.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-3">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="bg-white">
              <div className="flex h-full flex-col justify-between gap-10 p-7 sm:p-8">
                <span className="text-[clamp(44px,4.4vw,68px)] font-medium leading-none tracking-[-0.06em]">
                  <Counter to={s.n} suffix={s.s} />
                </span>
                <span className="text-[14.5px] leading-snug text-grey">{s.label}</span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-3 rounded-2xl border border-line bg-paper px-6 py-5 text-[14.5px] text-grey">
            <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-brand-text" /> Warranty registration online</span>
            <span className="flex items-center gap-2"><Truck className="h-4 w-4 text-brand-text" /> Shipping Australia wide</span>
            <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-brand-text" /> Call {CONTACT.phone}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
