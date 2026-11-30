"use client";

import { motion, type Variants } from "framer-motion";
import Lenis from "lenis";
import { useEffect, useRef, useState, type ReactNode } from "react";

export const EASE = [0.22, 1, 0.36, 1] as const;

export function useInView<T extends Element>(threshold = 0.15) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (e) => {
        if (e[0]?.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, inView] as const;
}

const v: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
  // Clear the filter (and transform) once revealed: any filter left on an
  // ancestor, even blur(0px), stops backdrop-filter glass inside from working.
  show: { opacity: 1, y: 0, filter: "blur(0px)", transitionEnd: { filter: "none", transform: "none" } },
};

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <motion.div
      ref={ref}
      className={className}
      variants={v}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Small numbered eyebrow, then a display headline. */
export function Heading({
  num,
  label,
  title,
  sub,
  dark = false,
  className = "",
}: {
  num: string;
  label: string;
  title: ReactNode;
  sub?: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      <Reveal>
        <p className={`flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.16em] ${dark ? "text-white/55" : "text-mute"}`}>
          <span className={dark ? "text-white" : "text-brand"}>{num}</span>
          <span className={`h-px w-8 ${dark ? "bg-white/25" : "bg-line"}`} />
          {label}
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="font-display mt-5 max-w-[880px] text-balance text-[clamp(32px,4vw,58px)] font-semibold leading-[1] tracking-[-0.035em]">
          {title}
        </h2>
      </Reveal>
      {sub && (
        <Reveal delay={0.16}>
          <p className={`mt-5 max-w-[560px] text-[16.5px] leading-relaxed ${dark ? "text-white/65" : "text-ink-2"}`}>{sub}</p>
        </Reveal>
      )}
    </div>
  );
}

export function Arrow({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`${className} transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function Button({
  href,
  children,
  variant = "dark",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "dark" | "light" | "ghost" | "brand";
  className?: string;
}) {
  const styles = {
    dark: "bg-ink text-white hover:bg-brand",
    brand: "bg-brand text-white hover:bg-brand-ink",
    light: "bg-white text-ink hover:bg-paper",
    ghost: "border border-ink/15 text-ink hover:border-ink/40",
  }[variant];
  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-2.5 whitespace-nowrap rounded-full px-6 py-3.5 text-[15px] font-semibold transition-colors duration-300 ${styles} ${className}`}
    >
      {children}
      <Arrow />
    </a>
  );
}

/** Buttery scrolling, and anchor links that glide. */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.1, anchors: { offset: -80 }, smoothWheel: true });
    let id = 0;
    const raf = (t: number) => {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
    };
  }, []);
  return null;
}
