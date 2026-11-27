"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { asset } from "@/lib/basePath";
import { BRANDS } from "@/content/site";
import { Arrow, Reveal } from "@/components/ui";

/*
 * Rankify's hero shape: an inset, rounded, near-black card with grain and a
 * soft glow. Here the glow is warm (it's a heating company) and the products
 * float in it, each on its own slow drift, with a light scroll parallax.
 */

const FLOATERS = [
  { img: "/img/cat/heat-pumps.webp", cls: "left-[6%] top-[10%] w-[46%]", depth: 60, r: "-3deg", d: "0s" },
  { img: "/img/cat/radiators.webp", cls: "right-[2%] top-[4%] w-[40%]", depth: 30, r: "4deg", d: "1.2s" },
  { img: "/img/cat/circulating-pumps.webp", cls: "right-[10%] bottom-[8%] w-[26%]", depth: 90, r: "6deg", d: "2.4s" },
  { img: "/img/cat/radiator-valves.webp", cls: "left-[12%] bottom-[4%] w-[30%]", depth: 45, r: "-5deg", d: "0.6s" },
  { img: "/img/cat/expansion-vessels.webp", cls: "left-[44%] bottom-[22%] w-[18%]", depth: 120, r: "2deg", d: "3.1s" },
];

function Floater({ f, progress }: { f: (typeof FLOATERS)[number]; progress: ReturnType<typeof useScroll>["scrollYProgress"] }) {
  const y = useTransform(progress, [0, 1], [0, -f.depth]);
  return (
    <motion.div style={{ y }} className={`absolute ${f.cls}`}>
      <div className="float-soft" style={{ animationDelay: f.d, ["--r" as string]: f.r }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset(f.img)}
          alt=""
          className="w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)]"
          style={{ transform: `rotate(${f.r})` }}
        />
      </div>
    </motion.div>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  return (
    <section
      id="top"
      ref={ref}
      className="grain hero-bg relative mx-2 overflow-hidden rounded-[32px] text-white"
    >
      {/* Warm glow, then a cooler green one: heat in, efficiency out. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        <span className="glow absolute right-[12%] top-[18%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(255,122,61,0.38)_0%,rgba(255,122,61,0)_70%)] blur-[40px]" />
        <span className="glow absolute right-[30%] top-[52%] h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(47,191,106,0.35)_0%,rgba(47,191,106,0)_70%)] blur-[40px] [animation-delay:3s]" />
        <span className="absolute -left-[10%] top-[60%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.1)_0%,rgba(255,255,255,0)_70%)] blur-[40px]" />
      </div>

      <div className="relative z-[3] mx-auto grid max-w-[1400px] items-center gap-6 px-5 pb-10 pt-14 sm:px-10 sm:pb-16 sm:pt-20 lg:min-h-[calc(100svh-80px)] lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:py-16">
        <div>
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-[12.5px] font-medium text-white/80 backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-heat opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-heat" />
              </span>
              Hydronic supply, Australia wide
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="mt-6 text-balance text-[clamp(38px,5.4vw,80px)] font-medium leading-[0.98] tracking-[-0.05em]">
              Everything for hydronic heating.{" "}
              <span className="text-white/45">In stock, on the shelf, ready to go.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-6 max-w-[520px] text-[clamp(15.5px,1.15vw,18px)] leading-relaxed text-white/65">
              Heat pumps, underfloor, radiators, valves, pumps and every part in between.
              Supply only, for trade and homeowners, from our Carrum Downs warehouse to anywhere in Australia.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#ranges"
                className="neu-btn-dark group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-[15px] font-semibold text-ink hover:-translate-y-0.5"
              >
                Browse the range <Arrow />
              </a>
              <a
                href="#design"
                className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-6 py-3.5 text-[15px] font-semibold text-white backdrop-blur transition-colors hover:bg-white/[0.12]"
              >
                Get a system designed
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.4}>
            <ul className="mt-10 grid max-w-[560px] grid-cols-2 gap-x-6 gap-y-3 text-[13.5px] text-white/70 sm:grid-cols-4 sm:gap-x-4">
              {["Supply only", "Trade pricing", "Early pick-ups", "5-year warranty"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <svg viewBox="0 0 20 20" className="h-4 w-4 flex-none text-brand-bright" fill="currentColor" aria-hidden>
                    <path d="M8.2 13.6 4.8 10.2l-1.2 1.2 4.6 4.6 8.4-8.4-1.2-1.2z" />
                  </svg>
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div aria-hidden className="relative mx-auto aspect-square w-full max-w-[620px]">
          {FLOATERS.map((f) => (
            <Floater key={f.img} f={f} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function BrandMarquee() {
  const doubled = [...BRANDS, ...BRANDS, ...BRANDS, ...BRANDS];
  return (
    <section aria-label="Brands we stock" className="mt-2 overflow-hidden border-y border-line bg-white">
      <div className="marquee-track flex w-max animate-[marquee_40s_linear_infinite] hover:[animation-play-state:paused]">
        {doubled.map((b, i) => (
          <div
            key={b + i}
            aria-hidden={i >= BRANDS.length}
            className="flex w-[clamp(170px,15vw,230px)] flex-none items-center justify-center border-r border-line px-4 py-8"
          >
            <span className="whitespace-nowrap text-[clamp(17px,1.5vw,21px)] font-semibold tracking-[-0.03em] text-ink/45 transition-colors duration-300 hover:text-ink">
              {b}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
