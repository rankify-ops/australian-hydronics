"use client";

import { motion, useMotionValue, useSpring, type Variants } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

/* Shared bits, lifted from rankify.com.au: the reveal, the counter, the
   section heading and the arrow. Same easing, same distances. */

function useInView<T extends Element>(threshold = 0.1) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.95 && r.bottom > 0) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (e) => {
        if (e[0]?.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -5% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, inView] as const;
}

const variants: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0 },
};

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <motion.div
      ref={ref}
      className={className}
      variants={variants}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Counter({ to, suffix = "", prefix = "" }: { to: number; suffix?: string; prefix?: string }) {
  const [ref, inView] = useInView<HTMLSpanElement>(0.4);
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { duration: 1.6, bounce: 0 });
  useEffect(() => {
    if (inView) mv.set(to);
  }, [inView, to, mv]);
  useEffect(
    () =>
      spring.on("change", (v) => {
        if (ref.current) ref.current.textContent = prefix + Math.round(v) + suffix;
      }),
    [spring, suffix, prefix, ref],
  );
  return (
    <span ref={ref}>
      {prefix}0{suffix}
    </span>
  );
}

export function SectionHeading({
  label,
  heading,
  headingDim,
  sub,
  dark = false,
  centred = false,
}: {
  label?: string;
  heading: string;
  headingDim?: string;
  sub?: string;
  dark?: boolean;
  centred?: boolean;
}) {
  return (
    <div className={centred ? "text-center" : ""}>
      {label && (
        <Reveal>
          <p
            className={`mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] ${
              dark ? "text-brand-bright" : "text-brand-text"
            }`}
          >
            {label}
          </p>
        </Reveal>
      )}
      <Reveal delay={0.1}>
        <h2
          className={`text-balance text-[clamp(28px,2.7vw,44px)] font-medium leading-[1.05] tracking-[-0.04em] ${
            centred ? "mx-auto max-w-[900px]" : "max-w-[860px]"
          }`}
        >
          {heading}
          {headingDim && <span className={dark ? "text-white/50" : "text-grey"}> {headingDim}</span>}
        </h2>
      </Reveal>
      {sub && (
        <Reveal delay={0.15}>
          <p
            className={`mt-4 text-[15.5px] leading-relaxed ${dark ? "text-white/60" : "text-grey"} ${
              centred ? "mx-auto max-w-[640px]" : "max-w-[560px]"
            }`}
          >
            {sub}
          </p>
        </Reveal>
      )}
    </div>
  );
}

export function Arrow({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`${className} transition-transform duration-300 group-hover:translate-x-0.5`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M5 12h13M12 5.5 18.5 12 12 18.5" />
    </svg>
  );
}

export function SmoothScroll() {
  useEffect(() => {
    const enable = () => document.documentElement.classList.add("smooth-scroll");
    if (document.readyState === "complete") return enable();
    window.addEventListener("load", enable, { once: true });
    return () => window.removeEventListener("load", enable);
  }, []);
  return null;
}
