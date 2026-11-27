"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CornerDownLeft, Search as SearchIcon, X } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { asset } from "@/lib/basePath";
import { GROUPS } from "@/content/site";
import { EASE } from "@/components/ui";

/*
 * One live search, used in the header and the hero. Results update on every
 * keystroke; arrow keys move, Enter opens, Esc closes, "/" or Ctrl/⌘K jumps
 * to the header box from anywhere on the page.
 */

type Hit = { kind: "product" | "page"; slug?: string; title: string; sub: string; href: string; img?: string; terms: string };

const INDEX: Hit[] = [
  ...GROUPS.flatMap((g) =>
    g.items.map((p) => ({
      kind: "product" as const,
      slug: p.slug,
      title: p.name,
      sub: g.name,
      href: "#catalogue",
      img: p.img,
      terms: `${p.name} ${g.name} ${p.line ?? ""} ${p.slug.replace(/-/g, " ")}`.toLowerCase(),
    })),
  ),
  ...[
    ["Open a trade account", "Trade", "#trade", "account trade pricing discount login register"],
    ["Trade portal login", "Trade", "#trade", "login sign in portal account order"],
    ["Price list", "Trade", "#trade", "price pricing list download pdf"],
    ["Design & quote service", "Help", "#design", "design quote plans heat load sizing"],
    ["Underfloor & radiator calculators", "Help", "#design", "calculator sizing heat load"],
    ["Warranty registration", "Help", "#contact", "warranty register boiler"],
    ["Pick-up hours & address", "Contact", "#contact", "hours pick up pickup address carrum downs location"],
    ["Contact us", "Contact", "#contact", "phone call email contact enquiry"],
  ].map(([title, sub, href, terms]) => ({ kind: "page" as const, title, sub, href, terms: `${title} ${terms}`.toLowerCase() })),
];

const POPULAR = ["Heat pumps", "Underfloor heating", "Panel radiators", "Gas boilers", "Radiator valves", "Circulating pumps"];

function score(h: Hit, q: string) {
  const words = q.split(/\s+/).filter(Boolean);
  if (!words.every((w) => h.terms.includes(w))) return -1;
  const t = h.title.toLowerCase();
  return (t.startsWith(q) ? 100 : 0) + (t.includes(q) ? 50 : 0) + (h.kind === "product" ? 5 : 0) - t.length / 100;
}

function Mark({ text, q }: { text: string; q: string }) {
  const w = q.trim().split(/\s+/)[0];
  if (!w) return <>{text}</>;
  const i = text.toLowerCase().indexOf(w.toLowerCase());
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <mark className="rounded-[3px] bg-brand-soft px-0.5 text-brand-ink">{text.slice(i, i + w.length)}</mark>
      {text.slice(i + w.length)}
    </>
  );
}

export function LiveSearch({
  variant = "header",
  placeholder = "Search products, trade, help…",
  hotkey = false,
}: {
  variant?: "header" | "hero";
  placeholder?: string;
  hotkey?: boolean;
}) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const listId = useId();

  const query = q.trim().toLowerCase();
  const hits = useMemo(() => {
    if (!query) return INDEX.filter((h) => POPULAR.includes(h.title)).sort((a, b) => POPULAR.indexOf(a.title) - POPULAR.indexOf(b.title));
    return INDEX.map((h) => [h, score(h, query)] as const)
      .filter(([, s]) => s >= 0)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([h]) => h);
  }, [query]);

  useEffect(() => {
    const off = (e: MouseEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", off);
    return () => document.removeEventListener("mousedown", off);
  }, []);

  useEffect(() => {
    if (!hotkey) return;
    const on = (e: KeyboardEvent) => {
      const typing = /input|textarea|select/i.test((e.target as HTMLElement).tagName);
      if ((e.key === "/" && !typing) || (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey))) {
        e.preventDefault();
        input.current?.focus();
      }
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [hotkey]);

  const go = (h: Hit | undefined) => {
    if (!h) return;
    setOpen(false);
    setQ("");
    input.current?.blur();
    if (h.slug) window.dispatchEvent(new CustomEvent("ah:product", { detail: h.slug }));
    document.querySelector(h.href)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setSel((s) => Math.min(s + 1, products.length + pages.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSel((s) => Math.max(s - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      go([...products, ...pages][sel]);
    } else if (e.key === "Escape") {
      setOpen(false);
      input.current?.blur();
    }
  };

  const hero = variant === "hero";
  const products = hits.filter((h) => h.kind === "product");
  const pages = hits.filter((h) => h.kind === "page");

  const row = (h: Hit, i: number): ReactNode => {
    return (
      <li key={h.title} role="option" aria-selected={sel === i}>
        <a
          href={h.href}
          onMouseEnter={() => setSel(i)}
          onClick={(e) => {
            e.preventDefault();
            go(h);
          }}
          className={`flex items-center gap-3 rounded-xl px-3 py-2 transition-colors duration-150 ${sel === i ? "bg-paper" : ""}`}
        >
          <span className="flex h-10 w-10 flex-none items-center justify-center rounded-lg bg-white">
            {h.img ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={asset(h.img)} alt="" className="max-h-[34px] max-w-[34px] object-contain" />
            ) : (
              <ArrowUpRight className="h-4 w-4 text-mute" />
            )}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[14.5px] font-semibold">
              <Mark text={h.title} q={q} />
            </span>
            <span className="block text-[12.5px] text-mute">{h.sub}</span>
          </span>
          {sel === i && <CornerDownLeft className="h-3.5 w-3.5 flex-none text-mute" />}
        </a>
      </li>
    );
  };

  return (
    <div ref={wrap} className="relative w-full">
      <label
        className={`flex items-center gap-2.5 border transition-all duration-300 ${
          hero ? "rounded-2xl bg-white px-5 py-4" : "rounded-full bg-ink/[0.04] px-4 py-2.5"
        } ${open ? (hero ? "border-ink/30 shadow-[0_20px_50px_-24px_rgba(15,26,22,0.35)]" : "border-ink/20 bg-white") : hero ? "border-line" : "border-transparent hover:bg-ink/[0.07]"}`}
      >
        <SearchIcon className={`flex-none text-mute ${hero ? "h-5 w-5" : "h-4 w-4"}`} />
        <input
          ref={input}
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setSel(0);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKey}
          placeholder={placeholder}
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-label="Search"
          className={`w-full min-w-0 bg-transparent outline-none placeholder:text-mute ${hero ? "text-[16px]" : "text-[14.5px]"}`}
        />
        {q ? (
          <button type="button" aria-label="Clear search" onClick={() => { setQ(""); input.current?.focus(); }} className="flex-none text-mute hover:text-ink">
            <X className="h-4 w-4" />
          </button>
        ) : (
          hotkey && <kbd className="hidden flex-none rounded-md border border-line bg-white px-1.5 py-0.5 text-[11px] font-medium text-mute xl:block">/</kbd>
        )}
      </label>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.99 }}
            transition={{ duration: 0.22, ease: EASE }}
            className={`absolute top-[calc(100%+8px)] z-[120] overflow-hidden rounded-2xl border border-line bg-white/95 p-2 shadow-[0_30px_70px_-30px_rgba(15,26,22,0.45)] backdrop-blur-xl ${
              hero ? "inset-x-0" : "right-0 w-[min(420px,calc(100vw-24px))]"
            }`}
            data-lenis-prevent
          >
            <ul id={listId} role="listbox" className="max-h-[60vh] overflow-y-auto">
              {hits.length === 0 && (
                <li className="px-3 py-5 text-[14px] text-mute">
                  Nothing called &ldquo;{q}&rdquo; yet. Call us, we probably stock it.
                </li>
              )}
              {products.length > 0 && <li className="px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">{query ? "Products" : "Popular"}</li>}
              {products.map((h, i) => row(h, i))}
              {pages.length > 0 && <li className="px-3 pb-1 pt-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">Trade & help</li>}
              {pages.map((h, i) => row(h, products.length + i))}
            </ul>
            <div className="mt-1 hidden items-center gap-4 border-t border-line px-3 pb-1 pt-2.5 text-[11.5px] text-mute sm:flex">
              <span>↑↓ to move</span>
              <span>↵ to open</span>
              <span>esc to close</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
