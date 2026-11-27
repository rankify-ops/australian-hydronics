"use client";

import { asset } from "@/lib/basePath";
import { FEATURED, RANGES } from "@/content/site";
import { Arrow, Reveal, SectionHeading } from "@/components/ui";

/* Four big doors for the ranges they lead with, then every other category as
   a compact tile. Same card treatment as Rankify's service cards. */
export function Ranges() {
  return (
    <section id="ranges" className="mx-auto max-w-[1400px] scroll-mt-20 px-5 py-16 sm:px-10 sm:py-24">
      <SectionHeading
        label="The range"
        heading="Every part of the system,"
        headingDim="from the heat source to the last valve."
        sub="Shop by range, or send us your plans and we'll put the whole list together for you."
      />

      <div className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURED.map((r, i) => (
          <Reveal key={r.slug} delay={i * 0.06}>
            <a
              href="#contact"
              className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_24px_60px_-34px_rgba(0,40,20,0.5)]"
            >
              <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-[radial-gradient(80%_80%_at_50%_40%,#ffffff_0%,#eef1ef_100%)] p-8">
                <span className="absolute inset-x-10 bottom-6 h-6 rounded-[50%] bg-black/10 blur-xl transition-all duration-500 group-hover:inset-x-14 group-hover:bg-black/15" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={asset(r.img)}
                  alt={r.name}
                  className="relative max-h-full max-w-full object-contain transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2 group-hover:scale-[1.06]"
                />
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="text-[clamp(18px,1.45vw,21px)] font-semibold tracking-[-0.025em]">{r.name}</h3>
                <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-grey">{r.line}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-brand-text">
                  View range <Arrow />
                </span>
              </div>
            </a>
          </Reveal>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
        {RANGES.map((r, i) => (
          <Reveal key={r.slug} delay={(i % 8) * 0.04}>
            <a
              href="#contact"
              className="neu group flex h-full flex-col items-center rounded-2xl border border-line bg-white p-4 text-center"
            >
              <span className="flex h-[96px] w-full items-center justify-center p-1 sm:h-[110px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={asset(r.img)}
                  alt=""
                  loading="lazy"
                  className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-110"
                />
              </span>
              <span className="mt-2 text-[13.5px] font-medium leading-tight tracking-[-0.01em]">{r.name}</span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
