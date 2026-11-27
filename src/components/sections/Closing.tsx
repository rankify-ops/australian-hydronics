"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { asset } from "@/lib/basePath";
import { CONTACT } from "@/content/site";
import { Arrow, Reveal, SectionHeading } from "@/components/ui";

/* ── FAQ ───────────────────────────────────────────────────────────────── */

const FAQ = [
  {
    q: "Do you install, or supply only?",
    a: "Supply only. We design the system and supply every part, and your plumber or hydronic installer fits it. If you don't have an installer yet, ask us and we'll point you to one.",
  },
  {
    q: "Can I buy if I'm not a plumber?",
    a: "Yes. We supply homeowners, renovators and builders as well as the trade. Send us your plans and we'll put the right system together for your installer.",
  },
  {
    q: "How do I get trade pricing?",
    a: "Open a trade account. You'll get trade discounts, access to the trade portal and the current price list.",
  },
  {
    q: "Do you deliver outside Victoria?",
    a: "Yes, we ship Australia wide. Trade customers can also pick up from our Carrum Downs warehouse from 6:30am, Monday to Friday.",
  },
  {
    q: "Can you size a system for my house?",
    a: "Yes. Send us floor plans or room sizes and we'll work out the heat load room by room, then quote the heat source, emitters and every fitting.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="mx-auto grid max-w-[1400px] gap-10 px-5 py-16 sm:px-10 sm:py-24 lg:grid-cols-[1fr_1.3fr] lg:py-32">
      <SectionHeading label="FAQ" heading="Questions we get" headingDim="every day." />
      <div className="divide-y divide-line border-y border-line">
        {FAQ.map((f, i) => (
          <Reveal key={f.q} delay={i * 0.05}>
            <button
              className="flex w-full items-center justify-between gap-6 py-6 text-left"
              aria-expanded={open === i}
              onClick={() => setOpen(open === i ? null : i)}
            >
              <span className="text-[clamp(17px,1.3vw,20px)] font-medium tracking-[-0.02em]">{f.q}</span>
              <span className="relative h-5 w-5 flex-none text-grey">
                <span className="absolute left-0 top-1/2 h-[2px] w-5 -translate-y-1/2 bg-current" />
                <motion.span
                  className="absolute left-1/2 top-0 h-5 w-[2px] -translate-x-1/2 bg-current"
                  animate={{ scaleY: open === i ? 0 : 1 }}
                  transition={{ duration: 0.3 }}
                />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-[620px] pb-6 text-[15.5px] leading-relaxed text-grey">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ── Contact + footer ──────────────────────────────────────────────────── */

const field =
  "w-full rounded-xl border border-white/12 bg-white/[0.06] px-4 py-3.5 text-[16px] text-white placeholder:text-white/40 outline-none transition-colors focus:border-brand-bright focus:bg-white/[0.09]";

export function ContactFooter() {
  const [sent, setSent] = useState(false);
  const [type, setType] = useState("Trade");

  return (
    <section id="contact" className="grain hero-bg relative mx-2 mb-2 scroll-mt-20 overflow-hidden rounded-[32px] text-white">
      <span aria-hidden className="glow pointer-events-none absolute -right-32 top-10 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(255,122,61,0.25)_0%,rgba(255,122,61,0)_70%)] blur-[40px]" />
      <div className="relative z-[2] mx-auto max-w-[1400px] px-5 py-16 sm:px-10 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <SectionHeading
              dark
              label="Get a quote"
              heading="Tell us about the job."
              headingDim="We'll come back with a full parts list."
            />
            <Reveal delay={0.2}>
              <div className="mt-10 grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/45">Call</p>
                  <a href={CONTACT.phoneHref} className="mt-2 block text-[22px] font-medium tracking-[-0.03em] hover:text-brand-bright">
                    {CONTACT.phone}
                  </a>
                  <a href={CONTACT.phoneAltHref} className="mt-1 block text-[15px] text-white/60 hover:text-white">
                    {CONTACT.phoneAlt}
                  </a>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/45">Warehouse & trade counter</p>
                  <p className="mt-2 text-[15.5px] leading-relaxed text-white/80">
                    {CONTACT.address}
                    <br />
                    {CONTACT.suburb}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/45">Office</p>
                  {CONTACT.office.map(([d, h]) => (
                    <p key={d} className="mt-2 flex justify-between gap-4 text-[14.5px] text-white/75">
                      <span>{d}</span>
                      <span>{h}</span>
                    </p>
                  ))}
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/45">Trade pick-ups</p>
                  {CONTACT.pickups.map(([d, h]) => (
                    <p key={d} className="mt-2 flex justify-between gap-4 text-[14.5px] text-white/75">
                      <span>{d}</span>
                      <span>{h}</span>
                    </p>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur sm:p-8">
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex min-h-[420px] flex-col items-center justify-center text-center"
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white">
                      <svg viewBox="0 0 20 20" className="h-7 w-7" fill="currentColor"><path d="M8.2 13.6 4.8 10.2l-1.2 1.2 4.6 4.6 8.4-8.4-1.2-1.2z" /></svg>
                    </span>
                    <p className="mt-5 text-[24px] font-medium tracking-[-0.03em]">Thanks, we&apos;ve got it.</p>
                    <p className="mt-2 text-white/60">We&apos;ll be in touch within one business day.</p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    exit={{ opacity: 0, y: -12 }}
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSent(true);
                    }}
                    className="grid gap-3"
                  >
                    <div className="mb-2 flex gap-2 rounded-full border border-white/10 bg-white/[0.04] p-1">
                      {["Trade", "Homeowner", "Builder"].map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setType(t)}
                          className="relative flex-1 rounded-full py-2.5 text-[14px] font-semibold"
                        >
                          {type === t && (
                            <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-white" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />
                          )}
                          <span className={`relative ${type === t ? "text-ink" : "text-white/70"}`}>{t}</span>
                        </button>
                      ))}
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <input required className={field} placeholder="Name" aria-label="Name" />
                      <input required className={field} placeholder="Phone" aria-label="Phone" type="tel" />
                    </div>
                    <input required className={field} placeholder="Email" aria-label="Email" type="email" />
                    {type !== "Homeowner" && <input className={field} placeholder="Business name" aria-label="Business name" />}
                    <select className={`${field} appearance-none`} aria-label="What do you need?" defaultValue="">
                      <option value="" disabled className="text-ink">What do you need?</option>
                      {["Heat pump system", "Underfloor heating", "Radiators & valves", "Parts & accessories", "A full system design", "Trade account"].map((o) => (
                        <option key={o} className="text-ink">{o}</option>
                      ))}
                    </select>
                    <textarea className={`${field} min-h-[110px] resize-none`} placeholder="Tell us about the job (optional)" aria-label="Message" />
                    <button className="group mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-4 text-[15.5px] font-semibold text-white transition-colors hover:bg-brand-bright hover:text-ink">
                      Send my enquiry <Arrow />
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>

        <div className="mt-20 flex flex-col gap-6 border-t border-white/10 pt-8 text-[13.5px] text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("/img/logo-light.webp")} alt="Australian Hydronics" className="h-24 w-auto" />
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a href="#ranges" className="hover:text-white">Products</a>
            <a href="#trade" className="hover:text-white">Trade</a>
            <a href="#design" className="hover:text-white">Design & quote</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </div>
          <p>© {new Date().getFullYear()} Australian Hydronics</p>
        </div>
      </div>
    </section>
  );
}
