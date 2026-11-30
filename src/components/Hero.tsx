"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { asset } from "@/lib/basePath";
import { LiveSearch } from "@/components/Search";
import { Arrow, EASE } from "@/components/ui";

/*
 * V2 hero: a full-width photo banner of hydronic heating in a real home.
 * Three interiors crossfade slowly with a gentle zoom; the copy sits on a
 * soft gradient on the left; popular categories sit along the bottom edge.
 */

// Korado interiors. Both leave open wall on the left for the copy.
const SLIDES = [
  { src: "/img/photos/hero-alt1.webp", caption: "Korado vertical panel radiator", pos: "60% 50%" },
  { src: "/img/photos/radiator-room.webp", caption: "Korado Radik design radiator", pos: "55% 60%" },
];

const QUICK = [
  { label: "Radiators", href: "#ranges" },
  { label: "Underfloor", href: "#ranges" },
  { label: "Heat pumps", href: "#ranges" },
  { label: "Gas boilers", href: "#ranges" },
  { label: "Towel rails", href: "#ranges" },
  { label: "Valves & pumps", href: "#ranges" },
];

export function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setI((n) => (n + 1) % SLIDES.length), 7000);
    return () => clearTimeout(t);
  }, [i]);

  return (
    <section id="top" className="relative isolate flex min-h-[700px] flex-col overflow-hidden bg-paper text-ink lg:h-[100svh] lg:max-h-[1000px]">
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
            src={asset(SLIDES[i].src)}
            alt=""
            className="h-full w-full object-cover"
            style={{ objectPosition: SLIDES[i].pos }}
            initial={{ scale: 1.08 }}
            animate={{ scale: 1 }}
            transition={{ duration: 9, ease: "linear" }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Legibility: dark from the left and from the bottom, clear on the right. */}
      {/* Light wash from the left so dark type reads on bright rooms; on a phone it covers more. */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(244,242,237,0.96)_0%,rgba(244,242,237,0.85)_30%,rgba(244,242,237,0.35)_55%,rgba(244,242,237,0)_75%)] max-lg:bg-[linear-gradient(180deg,rgba(244,242,237,0.35)_0%,rgba(244,242,237,0.82)_40%,rgba(244,242,237,0.9)_100%)]" />

      <div className="mx-auto flex w-full max-w-[1720px] flex-1 flex-col justify-center px-5 pb-10 pt-[120px] sm:px-8 lg:pt-[96px]">
        <div className="max-w-[720px]">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/70 px-3.5 py-1.5 text-[12.5px] font-semibold backdrop-blur-md"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-flow" />
            Hydronic heating supplies · Australia wide
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease: EASE }}
            className="font-display mt-6 text-balance text-[clamp(42px,5.6vw,84px)] font-semibold leading-[0.95] tracking-[-0.04em]"
          >
            Quiet, even warmth in every room.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.25, ease: EASE }}
            className="mt-6 max-w-[540px] text-[clamp(16px,1.2vw,18.5px)] leading-relaxed text-ink-2"
          >
            Radiators, underfloor heating, heat pumps, boilers and every part between. Supply only, for trade and homeowners, from our Carrum Downs warehouse.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: EASE }}
            className="mt-9 max-w-[560px]"
          >
            <LiveSearch variant="hero" placeholder="Search radiators, heat pumps, manifolds…" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: EASE }}
            className="mt-6 flex flex-wrap gap-3"
          >
            <a href="#design" className="group inline-flex items-center gap-2.5 rounded-full bg-ink px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-brand">
              Get a system designed <Arrow />
            </a>
            <a href="#trade" className="group inline-flex items-center gap-2.5 rounded-full border border-ink/15 bg-white/60 px-6 py-3.5 text-[15px] font-semibold backdrop-blur-md transition-colors hover:bg-white">
              Trade account <Arrow />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom edge: quick categories + slide indicator */}
      <div className="border-t border-white/60 bg-white/55 backdrop-blur-xl backdrop-saturate-150">
        <div className="mx-auto flex w-full max-w-[1720px] items-center gap-6 px-5 py-4 sm:px-8">
          <span className="hidden flex-none text-[12px] font-semibold uppercase tracking-[0.14em] text-mute md:block">Popular</span>
          <div className="-mx-1 flex min-w-0 flex-1 gap-1 overflow-x-auto" data-lenis-prevent-wheel>
            {QUICK.map((q) => (
              <a key={q.label} href={q.href} className="flex-none whitespace-nowrap rounded-full px-4 py-2 text-[14px] font-medium text-ink-2 transition-colors hover:bg-white hover:text-ink">
                {q.label}
              </a>
            ))}
          </div>
          <div className="hidden flex-none items-center gap-3 lg:flex">
            <AnimatePresence mode="wait">
              <motion.span key={i} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} className="text-[13px] text-mute">
                {SLIDES[i].caption}
              </motion.span>
            </AnimatePresence>
            <div className="flex gap-1.5">
              {SLIDES.map((s, k) => (
                <button key={s.src} aria-label={`Show photo ${k + 1}`} onClick={() => setI(k)} className="relative h-[3px] w-8 overflow-hidden rounded-full bg-ink/15">
                  {k === i && <motion.span className="absolute inset-y-0 left-0 bg-ink" initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 7, ease: "linear" }} />}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
