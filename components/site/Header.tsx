"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "@/components/ui/Logo";
import { Icon } from "@/components/ui/Icon";
import { NAV, type NavItem } from "./nav-config";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prevOpenRef = useRef<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openIndex = open ? NAV.findIndex((n) => n.label === open) : -1;
  const prevIndex = prevOpenRef.current
    ? NAV.findIndex((n) => n.label === prevOpenRef.current)
    : -1;
  const direction =
    openIndex >= 0 && prevIndex >= 0 && openIndex !== prevIndex
      ? openIndex > prevIndex
        ? 1
        : -1
      : 0;

  const handleOpen = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    prevOpenRef.current = open;
    setOpen(label);
  };
  const handleCloseSoon = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => {
      prevOpenRef.current = open;
      setOpen(null);
    }, 120);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-ink/70 backdrop-blur-xl border-b border-white/10"
          : "bg-ink/30 backdrop-blur-md border-b border-white/10"
      )}
      onMouseLeave={handleCloseSoon}
    >
      <div className="container-wide flex h-16 items-center justify-between">
        <div className="flex items-center gap-10">
          <Logo invert large={!scrolled} />
          <NavList
            open={open}
            hovered={hovered}
            onHover={setHovered}
            onOpen={handleOpen}
          />
        </div>

        <div className="hidden lg:flex items-center gap-2">
          <Link
            href="/login"
            className="px-4 py-2 text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 rounded-full transition-colors"
          >
            Sign In
          </Link>
          <Link href="/register" className="btn-brand text-sm">
            Get Started
            <Icon name="arrow-right" className="h-4 w-4" />
          </Link>
        </div>

        <button
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
        >
          <Icon name="menu" className="h-5 w-5" />
        </button>
      </div>

      <AnimatePresence initial={false} custom={direction}>
        {open && (
          <MegaMenu
            key={open}
            item={NAV.find((n) => n.label === open)!}
            direction={direction}
          />
        )}
      </AnimatePresence>

      {mobileOpen && <MobileDrawer onClose={() => setMobileOpen(false)} />}
    </header>
  );
}

function NavList({
  open,
  hovered,
  onHover,
  onOpen,
}: {
  open: string | null;
  hovered: string | null;
  onHover: (label: string | null) => void;
  onOpen: (label: string) => void;
}) {
  const navRef = useRef<HTMLElement | null>(null);
  const itemRefs = useRef<Record<string, HTMLElement | null>>({});
  const activeLabel = hovered ?? open;
  const [pill, setPill] = useState<{ x: number; width: number } | null>(null);
  const hasPill = useRef(false);

  useLayoutEffect(() => {
    const measure = () => {
      if (!activeLabel || !navRef.current) {
        setPill(null);
        hasPill.current = false;
        return;
      }
      const el = itemRefs.current[activeLabel];
      if (!el) return;
      const navRect = navRef.current.getBoundingClientRect();
      const rect = el.getBoundingClientRect();
      setPill({ x: rect.left - navRect.left, width: rect.width });
      hasPill.current = true;
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [activeLabel]);

  return (
    <nav
      ref={navRef}
      className="hidden lg:flex items-center gap-1 relative"
      onMouseLeave={() => onHover(null)}
    >
      <AnimatePresence>
        {pill && (
          <motion.span
            key="nav-hover-pill"
            aria-hidden
            className="absolute top-0 left-0 h-full rounded-full bg-white/12 border border-white/10 backdrop-blur-sm pointer-events-none"
            initial={{ opacity: 0, x: pill.x, width: pill.width }}
            animate={{ opacity: 1, x: pill.x, width: pill.width }}
            exit={{ opacity: 0 }}
            transition={{
              x: { type: "spring", stiffness: 420, damping: 38, mass: 0.7 },
              width: { type: "spring", stiffness: 420, damping: 38, mass: 0.7 },
              opacity: { duration: 0.15, ease: "easeOut" },
            }}
          />
        )}
      </AnimatePresence>

      {NAV.map((item) => (
        <NavButton
          key={item.label}
          item={item}
          open={open === item.label}
          setRef={(el) => {
            itemRefs.current[item.label] = el;
          }}
          onOpen={() => onOpen(item.label)}
          onHover={() => onHover(item.label)}
        />
      ))}
    </nav>
  );
}

function NavButton({
  item,
  open,
  setRef,
  onOpen,
  onHover,
}: {
  item: NavItem;
  open: boolean;
  setRef: (el: HTMLElement | null) => void;
  onOpen: () => void;
  onHover: () => void;
}) {
  if (!item.mega && item.href) {
    return (
      <Link
        ref={setRef as (el: HTMLAnchorElement | null) => void}
        data-nav-label={item.label}
        href={item.href}
        onMouseEnter={onHover}
        onFocus={onHover}
        className="relative px-3 py-2 text-sm font-medium text-white/80 hover:text-white rounded-full transition-colors"
      >
        <span className="relative">{item.label}</span>
      </Link>
    );
  }
  return (
    <button
      ref={setRef as (el: HTMLButtonElement | null) => void}
      data-nav-label={item.label}
      onMouseEnter={() => {
        onOpen();
        onHover();
      }}
      onFocus={() => {
        onOpen();
        onHover();
      }}
      className={clsx(
        "relative inline-flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-full transition-colors",
        open ? "text-white" : "text-white/80 hover:text-white"
      )}
    >
      <span className="relative">{item.label}</span>
      <Icon
        name="chevron-down"
        className={clsx("relative h-3.5 w-3.5 transition-transform", open && "rotate-180")}
      />
    </button>
  );
}

function MegaMenu({
  item,
  direction,
}: {
  item: NavItem;
  direction: number;
}) {
  const compact = !!item.mega && !item.mega.feature && item.mega.columns.length === 1;
  const [triggerLeft, setTriggerLeft] = useState<number | null>(null);

  useLayoutEffect(() => {
    if (!compact) return;
    const measure = () => {
      const btn = document.querySelector<HTMLElement>(
        `[data-nav-label="${item.label}"]`
      );
      const header = btn?.closest("header");
      if (!btn || !header) return;
      const btnRect = btn.getBoundingClientRect();
      const headerRect = header.getBoundingClientRect();
      setTriggerLeft(btnRect.left - headerRect.left);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [compact, item.label]);

  if (!item.mega) return null;
  const { columns, feature } = item.mega;
  const slide = direction === 0 ? 0 : direction * 24;

  if (compact) {
    return (
      <div
        className="absolute top-full"
        style={{ left: triggerLeft ?? 0, visibility: triggerLeft === null ? "hidden" : "visible" }}
      >
        <motion.div
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="mt-2 w-max rounded-2xl border border-line bg-white shadow-card-lg overflow-hidden"
        >
          <div className="p-4 min-w-[220px]">
            {columns.map((col) => (
              <div key={col.heading}>
                <div className="eyebrow mb-2 px-3">{col.heading}</div>
                <ul className="space-y-1">
                  {col.items.map((entry) => (
                    <li key={entry.label}>
                      <Link
                        href={entry.href}
                        className="group flex items-start gap-3 rounded-xl px-3 py-2 hover:bg-line-soft transition-colors"
                      >
                        {entry.icon && (
                          <span className="mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-brand-700 group-hover:bg-brand group-hover:text-white transition-colors">
                            <Icon name={entry.icon as never} className="h-4 w-4" />
                          </span>
                        )}
                        <span className="flex-1">
                          <span className="block text-sm font-semibold text-ink">
                            {entry.label}
                          </span>
                          {entry.desc && (
                            <span className="block text-xs text-muted mt-0.5">
                              {entry.desc}
                            </span>
                          )}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="absolute inset-x-0 top-full">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <motion.div
          initial={{ opacity: 1, x: slide || 24, y: 0 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          exit={{ opacity: 0, x: (slide ? -slide : -12), y: -4 }}
          transition={{
            x: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
            opacity: { duration: 0.18, ease: "easeOut" },
            y: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
          }}
          className="mt-2 rounded-2xl border border-line bg-white shadow-card-lg overflow-hidden"
        >
          <div className="grid grid-cols-12 gap-0">
            <div
              className={clsx(
                "col-span-12 lg:col-span-8 p-8 grid gap-8",
                columns.length === 2 ? "grid-cols-2" : "grid-cols-3"
              )}
            >
              {columns.map((col) => (
                <div key={col.heading}>
                  <div className="eyebrow mb-4">{col.heading}</div>
                  <ul className="space-y-1">
                    {col.items.map((entry) => (
                      <li key={entry.label}>
                        <Link
                          href={entry.href}
                          className="group flex items-start gap-3 rounded-xl px-3 py-2.5 -mx-3 hover:bg-line-soft transition-colors"
                        >
                          {entry.icon && (
                            <span className="mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-brand-700 group-hover:bg-brand group-hover:text-white transition-colors">
                              <Icon name={entry.icon as never} className="h-4 w-4" />
                            </span>
                          )}
                          <span className="flex-1">
                            <span className="block text-sm font-semibold text-ink">
                              {entry.label}
                            </span>
                            {entry.desc && (
                              <span className="block text-xs text-muted mt-0.5">
                                {entry.desc}
                              </span>
                            )}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            {feature && (
              <div
                className={clsx(
                  "col-span-12 lg:col-span-4 p-8 flex flex-col justify-between",
                  feature.tone === "brand" && "bg-surface-indigo",
                  feature.tone === "accent" && "bg-surface-warm",
                  feature.tone === "mint" && "bg-surface-mint"
                )}
              >
                <div>
                  <div className="eyebrow">{feature.eyebrow}</div>
                  <h4 className="mt-3 text-lg font-semibold text-ink leading-snug tracking-[-0.01em]">
                    {feature.title}
                  </h4>
                  <p className="mt-2 text-sm text-ink/70 leading-relaxed">
                    {feature.body}
                  </p>
                </div>
                <Link
                  href={feature.href}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ink group"
                >
                  {feature.cta}
                  <Icon
                    name="arrow-right"
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function MobileDrawer({ onClose }: { onClose: () => void }) {
  return (
    <div className="lg:hidden fixed inset-0 z-50 bg-white overflow-y-auto">
      <div className="container-wide flex h-16 items-center justify-between">
        <Logo />
        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line"
          onClick={onClose}
          aria-label="Close menu"
        >
          <Icon name="close" className="h-5 w-5" />
        </button>
      </div>
      <div className="container-wide pb-16 pt-4">
        <div className="space-y-8">
          {NAV.map((item) => (
            <div key={item.label}>
              <div className="text-xs uppercase tracking-widest font-semibold text-muted">
                {item.label}
              </div>
              {item.href && (
                <Link
                  href={item.href}
                  onClick={onClose}
                  className="mt-2 block text-2xl font-semibold text-ink"
                >
                  {item.label}
                </Link>
              )}
              {item.mega && (
                <ul className="mt-3 space-y-2">
                  {item.mega.columns.flatMap((c) => c.items).map((e) => (
                    <li key={e.label}>
                      <Link
                        href={e.href}
                        onClick={onClose}
                        className="block text-lg text-ink/90 hover:text-brand"
                      >
                        {e.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          <div className="pt-6 border-t border-line flex flex-col gap-3">
            <Link href="/login" onClick={onClose} className="btn-secondary">
              Sign In
            </Link>
            <Link href="/register" onClick={onClose} className="btn-primary">
              Get Started <Icon name="arrow-right" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
