"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/basePath";
import { CONTACT, FEATURED, RANGES } from "@/content/site";
import { Arrow } from "@/components/ui";

const LINKS = [
  { label: "Heat pumps", href: "#ranges" },
  { label: "Underfloor", href: "#ranges" },
  { label: "Radiators", href: "#ranges" },
  { label: "Trade", href: "#trade" },
  { label: "Design & quote", href: "#design" },
  { label: "Contact", href: "#contact" },
];

function ProductsPanel({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_minmax(240px,300px)]">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
        {[...FEATURED, ...RANGES].map((r) => (
          <a
            key={r.slug}
            href="#ranges"
            onClick={onNavigate}
            className="group/c flex items-center gap-3 rounded-xl border border-transparent p-2 transition-colors duration-200 hover:border-line hover:bg-paper"
          >
            <span className="flex h-11 w-11 flex-none items-center justify-center rounded-[10px] border border-line bg-white p-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset(r.img)} alt="" className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover/c:scale-110" />
            </span>
            <span className="text-[14px] font-medium tracking-[-0.01em]">{r.name}</span>
          </a>
        ))}
      </div>
      <a
        href="#contact"
        onClick={onNavigate}
        className="grain hero-bg group relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 text-white"
      >
        <div className="relative z-[2]">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-bright">
            Not sure what you need?
          </p>
          <p className="text-[17px] font-semibold leading-snug tracking-[-0.02em]">
            Send us the plans. We&apos;ll size the system and quote every part.
          </p>
        </div>
        <span className="relative z-[2] mt-8 inline-flex items-center gap-2 text-[14px] font-medium">
          Request a design & quote <Arrow />
        </span>
      </a>
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const show = () => {
    if (timer.current) clearTimeout(timer.current);
    setMega(true);
  };
  const hide = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setMega(false), 140);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-[100] border-b bg-paper/90 backdrop-blur-md transition-colors duration-200 ${
          scrolled ? "border-line" : "border-transparent"
        }`}
        onMouseLeave={hide}
      >
        <nav className="grid h-[64px] grid-cols-[1fr_auto_1fr] items-center px-3 xl:flex xl:justify-between xl:gap-5 xl:px-5">
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="relative h-10 w-10 justify-self-start xl:hidden"
          >
            <motion.span
              className="absolute left-2 right-2 h-[2px] bg-ink"
              animate={open ? { top: 20, rotate: 45 } : { top: 14, rotate: 0 }}
              transition={{ duration: 0.3 }}
            />
            <motion.span
              className="absolute left-2 right-2 h-[2px] bg-ink"
              animate={open ? { top: 20, rotate: -45 } : { top: 24, rotate: 0 }}
              transition={{ duration: 0.3 }}
            />
          </button>

          <a href="#top" aria-label="Australian Hydronics home" className="flex items-center gap-2.5 justify-self-center xl:justify-self-start">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("/img/logo-mark.webp")} alt="" className="h-[30px] w-auto sm:h-[40px]" />
            <span className="leading-none">
              <span className="block text-[8.5px] font-semibold uppercase tracking-[0.2em] text-grey sm:text-[10px]">Australian</span>
              <span className="block text-[14px] font-bold uppercase tracking-[0.02em] sm:text-[17px]">Hydronics</span>
            </span>
          </a>

          <div className="hidden items-center gap-6 xl:flex">
            <button
              onMouseEnter={show}
              onFocus={show}
              onClick={() => setMega((v) => !v)}
              aria-expanded={mega}
              className={`flex items-center gap-1.5 text-[14.5px] font-medium transition-opacity ${
                mega ? "opacity-100" : "opacity-85 hover:opacity-100"
              }`}
            >
              Products
              <svg
                viewBox="0 0 24 24"
                className={`h-3 w-3 transition-transform duration-300 ${mega ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            {LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onMouseEnter={() => setMega(false)}
                className="whitespace-nowrap text-[14.5px] font-medium opacity-85 transition-opacity hover:opacity-100"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center justify-end gap-2 justify-self-end sm:gap-4">
            <a href={CONTACT.phoneHref} className="hidden text-[14.5px] font-semibold tracking-[-0.01em] lg:inline">
              {CONTACT.phone}
            </a>
            <a
              href="#contact"
              className="neu-btn-dark group inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-ink px-3.5 py-2 text-[12.5px] sm:px-4 sm:py-2.5 sm:text-[13.5px] font-semibold text-white hover:bg-brand sm:px-5"
            >
              Get a quote
              <Arrow className="hidden h-3.5 w-3.5 sm:block" />
            </a>
          </div>
        </nav>

        <AnimatePresence>
          {mega && (
            <motion.div
              key="mega"
              onMouseEnter={show}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-full hidden border-b border-line bg-white xl:block"
            >
              <div className="mx-auto max-w-[1400px] px-10 py-8">
                <ProductsPanel onNavigate={() => setMega(false)} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 bottom-0 top-[64px] z-[99] overflow-y-auto bg-paper px-5 pb-10 pt-4 xl:hidden"
          >
            <nav className="flex flex-col">
              {[{ label: "Products", href: "#ranges" }, ...LINKS].map((l, i) => (
                <motion.a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center justify-between border-b border-line py-4 text-[22px] font-medium tracking-[-0.03em]"
                >
                  {l.label}
                  <Arrow className="h-5 w-5 text-grey" />
                </motion.a>
              ))}
            </nav>
            <a
              href={CONTACT.phoneHref}
              className="mt-8 flex items-center justify-center rounded-full border border-line bg-white py-3.5 text-[15px] font-semibold"
            >
              Call {CONTACT.phone}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
