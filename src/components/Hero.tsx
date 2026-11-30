"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { useEffect, useState } from "react";
import { asset } from "@/lib/basePath";
import { Arrow, EASE } from "@/components/ui";

/*
 * Hero: full-width photo banner of hydronic heating in real homes.
 * White type on a dark gradient from the left (faded out under the header so
 * the glass bar stays light). Each slide has a hotspot on the product in shot,
 * with a small glass label linking to that range.
 */

type Slide = {
  src: string;
  pos: string;
  /** Hotspot position over the product, as % of the hero box. */
  spot: { x: number; y: number };
  product: string;
  range: string;
  /** Which side of the dot the label sits on (default: left near the right edge). */
  side?: "left" | "right";
};

const SLIDES: Slide[] = [
  { src: "/img/photos/hero-bedroom-flip.webp", pos: "50% 50%", spot: { x: 75, y: 55 }, product: "Korado panel radiator", range: "Panel radiators" },
  { src: "/img/photos/hero-bathroom.webp", pos: "40% 50%", spot: { x: 80, y: 34 }, product: "Korado towel rail", range: "Towel rails", side: "right" },
  { src: "/img/photos/hero-living.webp", pos: "60% 50%", spot: { x: 94, y: 44 }, product: "Korado vertical radiator", range: "Designer radiators" },
];

const QUICK = ["Radiators", "Underfloor", "Heat pumps", "Gas boilers", "Towel rails", "Valves & pumps"];
const SLIDE_MS = 7000;
const LINES = [["Quiet,", "even", "warmth"], ["in", "every", "room."]];

export function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setI((n) => (n + 1) % SLIDES.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [i]);
  const s = SLIDES[i];

  return (
    <section id="top" className="relative isolate flex min-h-[700px] flex-col overflow-hidden bg-ink text-white lg:h-[100svh] lg:max-h-[1000px]">
      {/* Photos */}
      <AnimatePresence initial={false}>
        <motion.div
          key={i}
          className="absolute inset-0 -z-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.6, ease: "easeInOut" }}
        >
          <motion.img
            src={asset(s.src)}
            alt=""
            className="h-full w-full object-cover"
            style={{ objectPosition: s.pos }}
            initial={{ scale: 1.08 }}
            animate={{ scale: 1 }}
            transition={{ duration: 9, ease: "linear" }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Dark gradient from the left for white type; masked out at the very top
          so the light glass header still sits on a bright photo. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(8,14,11,0.78)_0%,rgba(8,14,11,0.55)_32%,rgba(8,14,11,0.15)_58%,rgba(8,14,11,0)_75%)] max-lg:bg-[linear-gradient(180deg,rgba(8,14,11,0.1)_0%,rgba(8,14,11,0.6)_45%,rgba(8,14,11,0.8)_100%)]"
      />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-[30%] bg-[linear-gradient(0deg,rgba(8,14,11,0.55),transparent)]" />
      {/* Soft shade along the top so the white header text reads over bright rooms. */}
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[220px] bg-[linear-gradient(180deg,rgba(8,14,11,0.5),rgba(8,14,11,0.2)_55%,transparent)]" />

      <div className="mx-auto flex w-full max-w-[1720px] flex-1 flex-col justify-center px-5 pb-10 pt-[120px] sm:px-8 lg:pt-[110px]">
        <div className="max-w-[920px] [text-shadow:0_1px_24px_rgba(0,0,0,0.25)]">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/25 px-3.5 py-1.5 text-[12.5px] font-semibold [text-shadow:none]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-flow" />
            Hydronic heating supplies · Australia wide
          </motion.p>

          <h1 className="font-display mt-6 text-[clamp(32px,8.4vw,56px)] font-semibold leading-[0.95] lg:text-[clamp(44px,5.6vw,86px)] tracking-[-0.04em]">
            {/* Always two lines: "Quiet, even warmth" / "in every room." */}
            {LINES.map((line, li) => (
              <span key={li} className="block whitespace-nowrap">
                {line.map((w, wi) => (
                  <span key={w} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                    <motion.span
                      className={`mr-[0.22em] inline-block ${w === "warmth" ? "warm-word" : ""}`}
                      initial={{ y: "105%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.9, delay: 0.15 + (li * 3 + wi) * 0.06, ease: EASE }}
                    >
                      {w}
                    </motion.span>
                  </span>
                ))}
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.55, ease: EASE }}
            className="mt-6 max-w-[540px] text-[clamp(16px,1.2vw,18.5px)] leading-relaxed text-white/85"
          >
            Radiators, underfloor heating, heat pumps, boilers and every part between. Supply only, for trade and homeowners, from our Carrum Downs warehouse.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0, transitionEnd: { transform: "none" } }}
            transition={{ duration: 1, delay: 0.7, ease: EASE }}
            className="mt-9 flex flex-wrap gap-3 [text-shadow:none]"
          >
            <a href="#design" className="group inline-flex items-center gap-4 rounded-full bg-white py-2 pl-6 pr-2 text-[15px] font-semibold text-ink shadow-[0_12px_30px_-12px_rgba(0,0,0,0.55)] transition-colors hover:bg-paper">
              Get a system designed
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-white">
                <Arrow className="h-4 w-4" />
              </span>
            </a>
            <a href="#trade" className="group inline-flex items-center gap-4 rounded-full border border-white/20 bg-white/10 py-2 pl-6 pr-2 text-[15px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-2xl backdrop-saturate-150 transition-colors hover:bg-white/15">
              Open a trade account
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink">
                <Arrow className="h-4 w-4" />
              </span>
            </a>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-white/80"
          >
            {["Supply only", "Trade pricing", "Shipped Australia wide"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Check className="h-4 w-4 text-white" strokeWidth={2.4} /> {t}
              </li>
            ))}
          </motion.ul>
        </div>
      </div>

      {/* Bottom edge: popular categories + slide progress, on dark glass */}
      <div className="border-t border-white/20 bg-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-2xl backdrop-saturate-150">
        <div className="mx-auto flex w-full max-w-[1720px] items-center gap-6 px-5 py-4 sm:px-8">
          <span className="hidden flex-none text-[12px] font-semibold uppercase tracking-[0.14em] text-white/55 md:block">Popular</span>
          <div className="-mx-1 flex min-w-0 flex-1 gap-1 overflow-x-auto" data-lenis-prevent-wheel>
            {QUICK.map((q) => (
              <a key={q} href="#ranges" className="flex-none whitespace-nowrap rounded-full px-4 py-2 text-[14px] font-medium text-white/85 transition-colors hover:bg-white/15 hover:text-white">
                {q}
              </a>
            ))}
          </div>
          <div className="hidden flex-none items-center gap-3 lg:flex">
            <AnimatePresence mode="wait">
              <motion.span key={i} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} className="text-[13px] text-white/65">
                {s.product}
              </motion.span>
            </AnimatePresence>
            <div className="flex gap-1.5">
              {SLIDES.map((x, k) => (
                <button key={x.src} aria-label={`Show photo ${k + 1}`} onClick={() => setI(k)} className="relative h-[3px] w-8 overflow-hidden rounded-full bg-white/25">
                  {k === i && <motion.span className="absolute inset-y-0 left-0 bg-white" initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: SLIDE_MS / 1000, ease: "linear" }} />}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
