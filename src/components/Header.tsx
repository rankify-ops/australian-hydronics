"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  BadgePercent,
  BookOpen,
  Building2,
  Calculator,
  Clock,
  FileText,
  Flame,
  Home,
  KeyRound,
  Layers,
  MapPin,
  Phone,
  Ruler,
  ShieldCheck,
  Truck,
  Users,
  Waves,
  Wrench,
} from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { asset } from "@/lib/basePath";
import { CONTACT, GROUPS, PRODUCTS } from "@/content/site";
import { Arrow, EASE } from "@/components/ui";
import { LiveSearch } from "@/components/Search";
import { CircleUser, LogIn, Search as SearchIcon, UserPlus } from "lucide-react";

type LinkItem = { icon: typeof Flame; title: string; sub: string; href: string };

const SYSTEMS: LinkItem[] = [
  { icon: Flame, title: "Heat pump systems", sub: "Air-to-water heating, cooling and hot water", href: "#system" },
  { icon: Waves, title: "Underfloor heating", sub: "Slab and floor systems, manifolds and controls", href: "#system" },
  { icon: Layers, title: "Radiator systems", sub: "Panel, designer and towel rail circuits", href: "#system" },
  { icon: Building2, title: "Commercial hydronics", sub: "Larger plant, buffer tanks and exchangers", href: "#system" },
];

const TRADE: LinkItem[] = [
  { icon: KeyRound, title: "Open a trade account", sub: "Trade pricing on the full range", href: "#trade" },
  { icon: FileText, title: "Price list", sub: "The current trade price list", href: "#trade" },
  { icon: BadgePercent, title: "Trade portal", sub: "Order, quote and reorder online", href: "#trade" },
  { icon: Clock, title: "Early pick-ups", sub: "From the warehouse, 6:30am", href: "#contact" },
];

const RESOURCES: LinkItem[] = [
  { icon: Ruler, title: "Design & quote service", sub: "Send plans, get a sized parts list", href: "#design" },
  { icon: Calculator, title: "Calculators", sub: "Underfloor and radiator sizing", href: "#design" },
  { icon: BookOpen, title: "Learning hub", sub: "How hydronic heating works", href: "#system" },
  { icon: ShieldCheck, title: "Warranty registration", sub: "Register a boiler or heat pump", href: "#contact" },
];

const COMPANY: LinkItem[] = [
  { icon: Users, title: "About us", sub: "Hydronics only, from Carrum Downs", href: "#trade" },
  { icon: Truck, title: "Delivery", sub: "Shipped Australia wide", href: "#contact" },
  { icon: MapPin, title: "Visit the warehouse", sub: `${CONTACT.address}, ${CONTACT.suburb}`, href: "#contact" },
  { icon: Phone, title: "Contact", sub: CONTACT.phone, href: "#contact" },
];

function LinkGrid({ items, onNav }: { items: LinkItem[]; onNav: () => void }) {
  return (
    <div className="grid grid-cols-2 gap-1">
      {items.map((l) => (
        <a key={l.title} href={l.href} onClick={onNav} className="group flex gap-4 rounded-2xl p-4 transition-colors duration-300 hover:bg-paper">
          <span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-brand-soft text-brand transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110">
            <l.icon className="h-[18px] w-[18px]" strokeWidth={1.8} />
          </span>
          <span>
            <span className="block text-[15px] font-semibold tracking-[-0.01em]">{l.title}</span>
            <span className="mt-0.5 block text-[13.5px] leading-snug text-mute">{l.sub}</span>
          </span>
        </a>
      ))}
    </div>
  );
}

function Feature({ img, kicker, title, cta, href, onNav }: { img: string; kicker: string; title: string; cta: string; href: string; onNav: () => void }) {
  return (
    <a href={href} onClick={onNav} className="group relative flex flex-col overflow-hidden rounded-2xl bg-paper p-6">
      <span className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-brand">{kicker}</span>
      <span className="font-display mt-2 text-[20px] font-semibold leading-tight tracking-[-0.02em]">{title}</span>
      <span className="relative my-4 flex h-[130px] items-center justify-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset(img)} alt="" className="max-h-full max-w-[80%] object-contain transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105" />
      </span>
      <span className="inline-flex items-center gap-2 text-[14px] font-semibold">
        {cta} <Arrow />
      </span>
    </a>
  );
}

const MENUS: { key: string; label: string; render: (onNav: () => void) => ReactNode }[] = [
  {
    key: "products",
    label: "Products",
    render: (onNav) => (
      <div className="grid grid-cols-[1fr_1fr_1fr_1fr_260px] gap-8">
        {GROUPS.map((g) => (
          <div key={g.key}>
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-mute">{g.name}</p>
            <ul className="mt-3 space-y-0.5">
              {g.items.map((it) => (
                <li key={it.slug}>
                  <a href="#catalogue" onClick={onNav} className="group -mx-2 flex items-center gap-3 rounded-xl px-2 py-1.5 transition-colors hover:bg-paper">
                    <span className="flex h-9 w-9 flex-none items-center justify-center">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={asset(it.img)} alt="" className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-110" />
                    </span>
                    <span className="text-[14.5px] font-medium">{it.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <Feature img={PRODUCTS.packages.img} kicker="Start here" title="Not sure what you need?" cta="Get a system designed" href="#design" onNav={onNav} />
      </div>
    ),
  },
  {
    key: "systems",
    label: "Systems",
    render: (onNav) => (
      <div className="grid grid-cols-[1fr_300px] gap-8">
        <LinkGrid items={SYSTEMS} onNav={onNav} />
        <Feature img={PRODUCTS.heatPumps.img} kicker="Most asked about" title="Heat pump hydronics" cta="See how it fits together" href="#system" onNav={onNav} />
      </div>
    ),
  },
  {
    key: "trade",
    label: "Trade",
    render: (onNav) => (
      <div className="grid grid-cols-[1fr_300px] gap-8">
        <LinkGrid items={TRADE} onNav={onNav} />
        <div className="flex flex-col justify-between rounded-2xl bg-ink p-6 text-white">
          <div>
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-white/50">Trade pick-ups</p>
            <p className="font-display mt-2 text-[20px] font-semibold leading-tight">Pick up from 6:30am, Monday to Friday.</p>
          </div>
          <a href="#trade" onClick={onNav} className="group mt-6 inline-flex items-center gap-2 text-[14px] font-semibold">
            Open an account <Arrow />
          </a>
        </div>
      </div>
    ),
  },
  {
    key: "resources",
    label: "Resources",
    render: (onNav) => (
      <div className="grid grid-cols-[1fr_300px] gap-8">
        <LinkGrid items={RESOURCES} onNav={onNav} />
        <Feature img={PRODUCTS.underfloor.img} kicker="Free service" title="Send us your plans" cta="Request a design" href="#design" onNav={onNav} />
      </div>
    ),
  },
  {
    key: "company",
    label: "Company",
    render: (onNav) => (
      <div className="grid grid-cols-[1fr_300px] gap-8">
        <LinkGrid items={COMPANY} onNav={onNav} />
        <div className="rounded-2xl bg-paper p-6">
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-mute">Office hours</p>
          {CONTACT.office.map(([d, h]) => (
            <p key={d} className="mt-3 flex justify-between text-[14px]">
              <span className="text-mute">{d}</span>
              <span className="font-medium">{h}</span>
            </p>
          ))}
          <a href={CONTACT.phoneHref} className="font-display mt-6 block text-[22px] font-semibold tracking-[-0.02em] hover:text-brand">
            {CONTACT.phone}
          </a>
        </div>
      </div>
    ),
  },
];

function LoginMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const off = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", off);
    return () => document.removeEventListener("mousedown", off);
  }, []);
  return (
    <div ref={ref} className="relative hidden flex-none sm:block">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Log in"
        className={`flex h-11 items-center gap-2 rounded-full px-3 text-[14px] font-semibold transition-colors duration-300 xl:px-4 ${open ? "bg-white shadow-[0_6px_20px_-10px_rgba(15,26,22,0.3)]" : "glass-chip"}`}
      >
        <CircleUser className="h-[18px] w-[18px]" strokeWidth={1.8} />
        <span className="hidden lg:inline">Log in</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.22, ease: EASE }}
            className="absolute right-0 top-[calc(100%+10px)] z-[120] w-[300px] rounded-2xl border border-line bg-white/95 p-2 text-ink shadow-[0_30px_70px_-30px_rgba(15,26,22,0.45)] backdrop-blur-xl"
          >
            <a href="#trade" onClick={() => setOpen(false)} className="group flex items-center gap-3 rounded-xl p-3 hover:bg-paper">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-white"><LogIn className="h-[18px] w-[18px]" /></span>
              <span className="flex-1">
                <span className="block text-[14.5px] font-semibold">Trade portal</span>
                <span className="block text-[12.5px] text-mute">Pricing, orders and reorders</span>
              </span>
              <Arrow className="h-4 w-4 text-mute" />
            </a>
            <a href="#contact" onClick={() => setOpen(false)} className="group flex items-center gap-3 rounded-xl p-3 hover:bg-paper">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-paper"><CircleUser className="h-[18px] w-[18px]" /></span>
              <span className="flex-1">
                <span className="block text-[14.5px] font-semibold">My account</span>
                <span className="block text-[12.5px] text-mute">Quotes, warranties and details</span>
              </span>
              <Arrow className="h-4 w-4 text-mute" />
            </a>
            <div className="mt-1 border-t border-line p-3">
              <a href="#trade" onClick={() => setOpen(false)} className="group flex items-center justify-center gap-2 rounded-full bg-brand py-3 text-[14px] font-semibold text-white transition-colors hover:bg-brand-ink">
                <UserPlus className="h-4 w-4" /> Open a trade account
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Dark frosted header (white text) while over the hero, light once past it.
 *  Set to false to go back to the light header everywhere. */
const DARK_OVER_HERO = false;

export function Header() {
  const [active, setActive] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [mobileOpen, setMobileOpen] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [overHero, setOverHero] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const menusRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const searchBtnRef = useRef<HTMLButtonElement>(null);
  const [searchBox, setSearchBox] = useState<{ left: number; width: number } | null>(null);
  // Below 280px of room the bar is too cramped: fall back to the search icon.
  const searchFits = !!searchBox && searchBox.width >= 280;

  // Put the search bar at the true centre of the header if it fits there at a
  // useful width; otherwise centre it in the free gap. Re-run on resize.
  useEffect(() => {
    const nav = navRef.current;
    const menus = menusRef.current;
    const right = rightRef.current;
    if (!nav || !menus || !right) return;
    const place = () => {
      const n = nav.getBoundingClientRect();
      const gap = 24;
      const L = menus.getBoundingClientRect().right - n.left + gap;
      // Ignore the search icon's own width, or showing it would keep the bar hidden.
      const btn = searchBtnRef.current?.getBoundingClientRect().width ?? 0;
      const R = right.getBoundingClientRect().left - n.left - gap + (btn ? btn + 8 : 0);
      const centre = n.width / 2;
      const half = Math.min(centre - L, R - centre, 280);
      if (half * 2 >= 360) {
        setSearchBox({ left: Math.round(centre - half), width: Math.round(half * 2) });
      } else {
        const width = Math.max(0, Math.min(R - L, 560));
        setSearchBox({ left: Math.round(L + (R - L - width) / 2), width: Math.round(width) });
      }
    };
    place();
    const ro = new ResizeObserver(place);
    [nav, menus, right].forEach((el) => ro.observe(el));
    return () => ro.disconnect();
  }, []);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const on = () => {
      setScrolled(window.scrollY > 10);
      const hero = document.getElementById("top");
      // Dark glass while the bar sits over the hero photo; light once past it.
      setOverHero(!!hero && window.scrollY < hero.offsetHeight - 72);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = mobile ? "hidden" : "";
  }, [mobile]);

  const open = (k: string) => {
    if (timer.current) clearTimeout(timer.current);
    setActive(k);
  };
  const close = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setActive(null), 160);
  };
  const shut = () => setActive(null);
  const menu = MENUS.find((m) => m.key === active);

  return (
    <>
      {/* Dim the page under an open menu. */}
      <AnimatePresence>
        {active && (
          <motion.div
            key="scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[90] hidden bg-ink/20 backdrop-blur-[2px] lg:block"
          />
        )}
      </AnimatePresence>

      <header className="fixed inset-x-0 top-0 z-[100]" data-tone={DARK_OVER_HERO && overHero && !active && !mobile ? "dark" : "light"} onMouseLeave={close}>
        {/* Full width, edge to edge. Frosted from the start so it reads over
            the photo banner, a touch more solid once you scroll. */}
        <div
          className={`glass-bar w-full border-b transition-[background-color,box-shadow,border-color] duration-500 ${
            active
              ? "border-white/70 bg-white/80 shadow-[0_24px_60px_-28px_rgba(15,26,22,0.35)]"
              : scrolled
                ? "border-white/50 bg-white/30 shadow-[0_12px_40px_-24px_rgba(15,26,22,0.3)]"
                : "border-white/40 bg-white/20"
          }`}
        >
          {/* One row: logo far left, then the menus, search filling the middle, log in + quote far right. 20px from each edge. */}
          <nav ref={navRef} className="relative grid h-[72px] w-full grid-cols-[auto_1fr_auto] items-center gap-4 px-5 lg:grid-cols-[auto_auto_1fr_auto] lg:gap-6">
            <a href="#top" aria-label="Australian Hydronics home" className="flex flex-none items-center gap-2.5 justify-self-start" onMouseEnter={close}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset("/img/logo-mark.webp")} alt="" className="h-[36px] w-auto" />
              <span className="font-display leading-[0.95]">
                <span className="hdr-mute block text-[9px] font-semibold uppercase tracking-[0.28em] text-mute">Australian</span>
                <span className="hdr-ink block text-[18px] font-bold uppercase tracking-[0.01em]">Hydronics</span>
              </span>
            </a>

            <div ref={menusRef} className="hidden flex-none items-center lg:flex">
              {MENUS.map((m) => (
                <button
                  key={m.key}
                  onMouseEnter={() => open(m.key)}
                  onFocus={() => open(m.key)}
                  onClick={() => setActive(active === m.key ? null : m.key)}
                  aria-expanded={active === m.key}
                  className="hdr-ink relative flex items-center gap-1 rounded-full px-3 py-2 text-[14.5px] xl:px-3.5 font-medium"
                >
                  {active === m.key && (
                    <motion.span layoutId="nav-pill" className="hdr-pill absolute inset-0 rounded-full bg-paper" transition={{ type: "spring", bounce: 0.15, duration: 0.5 }} />
                  )}
                  <span className="relative">{m.label}</span>
                  <svg viewBox="0 0 24 24" className={`relative h-3 w-3 transition-transform duration-300 ${active === m.key ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>
              ))}
            </div>
            <span />
            {/* Search: dead centre of the page when there's room, otherwise centred in
                the gap between the menus and the right-hand buttons (see placeSearch). */}
            <div
              className="absolute top-1/2 hidden -translate-y-1/2 xl:block"
              style={searchFits && searchBox ? { left: searchBox.left, width: searchBox.width } : { visibility: "hidden", pointerEvents: "none" }}
              onMouseEnter={close}
            >
              <LiveSearch hotkey placeholder="Search radiators, heat pumps, valves…" />
            </div>

            <div ref={rightRef} className="flex items-center justify-end gap-2 justify-self-end" onMouseEnter={close}>
              <a href={CONTACT.phoneHref} aria-label={`Call ${CONTACT.phone}`} className="hidden h-11 w-11 flex-none items-center justify-center rounded-full glass-chip transition-colors lg:flex 2xl:hidden">
                <Phone className="h-[18px] w-[18px] text-brand" />
              </a>
              <a href={CONTACT.phoneHref} className="hdr-ink hidden flex-none items-center gap-2 whitespace-nowrap rounded-full px-3 py-2 text-[14.5px] font-semibold 2xl:flex">
                <Phone className="hdr-brand h-4 w-4 text-brand" /> {CONTACT.phone}
              </a>
              <button
                ref={searchBtnRef}
                aria-label="Search"
                onClick={() => setSearchOpen((v) => !v)}
                className={`flex h-11 w-11 flex-none items-center justify-center rounded-full glass-chip ${searchFits ? "xl:hidden" : ""}`}
              >
                <SearchIcon className="h-[18px] w-[18px]" />
              </button>
              <LoginMenu />
              <a href="#contact" className="hdr-quote group hidden flex-none items-center gap-2 whitespace-nowrap rounded-full bg-ink px-5 py-3 text-[14px] font-semibold text-white transition-colors duration-300 hover:bg-brand sm:inline-flex">
                Get a quote <Arrow className="h-3.5 w-3.5" />
              </a>
              <button
                aria-label={mobile ? "Close menu" : "Open menu"}
                onClick={() => setMobile((v) => !v)}
                className="relative flex h-11 w-11 flex-none items-center justify-center rounded-full bg-ink lg:hidden"
              >
                <motion.span className="absolute h-[2px] w-[18px] rounded bg-white" animate={mobile ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }} />
                <motion.span className="absolute h-[2px] w-[18px] rounded bg-white" animate={mobile ? { rotate: -45, y: 0 } : { rotate: 0, y: 4 }} />
              </button>
            </div>
          </nav>


          {/* Mobile search row */}
          <AnimatePresence initial={false}>
            {searchOpen && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: EASE }} className={searchFits ? "xl:hidden" : ""}>
                <div className="mx-auto max-w-[720px] px-5 pb-3">
                  <LiveSearch placeholder="Search products, trade, help…" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Desktop mega menu: one panel that changes height smoothly as you move between menus. */}
          <AnimatePresence>
            {menu && (
              <motion.div
                key="mega"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="hidden overflow-hidden lg:block"
                onMouseEnter={() => open(menu.key)}
              >
                <div className="mx-auto max-w-[1720px] border-t border-line px-5 pb-8 pt-7">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={menu.key}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.25, ease: EASE }}
                    >
                      {menu.render(shut)}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Mobile: full-screen sheet, each menu an accordion. */}
      <AnimatePresence>
        {mobile && (
          <motion.div
            key="sheet"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="fixed inset-x-3 bottom-3 top-[80px] z-[99] overflow-y-auto rounded-[22px] border border-line bg-white p-5 lg:hidden"
            data-lenis-prevent
          >
            {[
              { key: "products", label: "Products", items: GROUPS.flatMap((g) => g.items).map((i) => ({ title: i.name, href: "#catalogue" })) },
              { key: "systems", label: "Systems", items: SYSTEMS },
              { key: "trade", label: "Trade", items: TRADE },
              { key: "resources", label: "Resources", items: RESOURCES },
              { key: "company", label: "Company", items: COMPANY },
            ].map((m) => (
              <div key={m.key} className="border-b border-line">
                <button onClick={() => setMobileOpen(mobileOpen === m.key ? null : m.key)} className="font-display flex w-full items-center justify-between py-4 text-[22px] font-semibold tracking-[-0.02em]">
                  {m.label}
                  <motion.span animate={{ rotate: mobileOpen === m.key ? 45 : 0 }} className="text-[26px] font-light text-mute">+</motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {mobileOpen === m.key && (
                    <motion.ul initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.35, ease: EASE }} className="overflow-hidden">
                      {m.items.map((i) => (
                        <li key={i.title}>
                          <a href={i.href} onClick={() => setMobile(false)} className="block py-2 text-[16px] text-ink-2">
                            {i.title}
                          </a>
                        </li>
                      ))}
                      <li className="h-3" />
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>
            ))}
            <div className="mt-6 grid gap-2">
              <a href="#contact" onClick={() => setMobile(false)} className="rounded-full bg-ink py-4 text-center text-[15px] font-semibold text-white">
                Get a quote
              </a>
              <a href="#trade" onClick={() => setMobile(false)} className="flex items-center justify-center gap-2 rounded-full border border-line py-4 text-[15px] font-semibold">
                <CircleUser className="h-4 w-4" /> Log in to the trade portal
              </a>
              <a href={CONTACT.phoneHref} className="flex items-center justify-center gap-2 rounded-full border border-line py-4 text-[15px] font-semibold">
                <Phone className="h-4 w-4 text-brand" /> {CONTACT.phone}
              </a>
            </div>
            <p className="mt-6 flex items-center gap-2 text-[13px] text-mute">
              <Home className="h-3.5 w-3.5" /> Supply only, for trade and homeowners <Wrench className="h-3.5 w-3.5" />
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
