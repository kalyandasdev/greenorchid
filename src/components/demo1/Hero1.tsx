"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { PHOTOS } from "@/data/photos";
import { CONTACT } from "@/data/home";
import Logo from "@/components/ui/Logo";
import BookingBar from "@/components/hero/BookingBar";
import ThemeToggle from "./ThemeToggle";

const EASE = [0.22, 1, 0.36, 1] as const;
const LINKS = [
  { href: "#suites", label: "Suites" },
  { href: "#dining", label: "Dining" },
  { href: "#spa", label: "Spa" },
  { href: "#services", label: "Services" },
  { href: "#location", label: "Location" },
];

export function Nav1() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.6, ease: EASE }}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 light:border-b light:border-d1-text/10 light:bg-d1-bg light:backdrop-blur-none ${
          solid ? "border-b border-d1-text/10 bg-d1-bg/80 backdrop-blur-xl" : `bg-transparent ${open ? "" : "nav-over-hero"}`
        }`}
      >
        <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link href="/" aria-label="Green Orchid home">
            <Logo delay={0.6} />
          </Link>
          <ul className="hidden items-center gap-9 text-[13px] uppercase tracking-[0.2em] text-d1-text/75 md:flex">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors hover:text-d1-accent-soft">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <a
              href="#book"
              className="hidden rounded-full border border-d1-accent/60 px-6 py-2.5 text-[13px] uppercase tracking-[0.2em] text-d1-accent-soft transition-colors hover:bg-d1-accent hover:text-d1-on-accent md:block"
            >
              Reserve
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-d1-text/20 text-d1-text transition-colors hover:border-d1-accent md:hidden"
            >
              <span className={`absolute h-[1.5px] w-4 rounded-full bg-current transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[3.5px]"}`} />
              <span className={`absolute h-[1.5px] w-4 rounded-full bg-current transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[3.5px]"}`} />
            </button>
          </div>
        </nav>
      </motion.header>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}

/** Full-height mobile menu that slides down under the navbar. */
function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  // lock page scroll and close on Escape while open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="fixed inset-x-0 top-18 bottom-0 z-40 flex flex-col overflow-y-auto border-t border-d1-text/10 bg-d1-bg px-6 pb-8 pt-6 md:hidden"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-d1-accent">Explore</p>
          <ul className="mt-3">
            {LINKS.map((l, i) => (
              <motion.li
                key={l.href}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: 0.05 + i * 0.05, ease: EASE }}
                className="border-b border-d1-text/10"
              >
                <a href={l.href} onClick={onClose} className="group flex items-center gap-4 py-4">
                  <span className="w-6 text-xs font-bold tabular-nums text-d1-accent">{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex-1 font-display text-2xl font-bold text-d1-text transition-colors group-hover:text-d1-accent-soft">{l.label}</span>
                  <span aria-hidden className="text-d1-text/40 transition-transform group-hover:translate-x-1 group-hover:text-d1-accent-soft">
                    →
                  </span>
                </a>
              </motion.li>
            ))}
          </ul>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35, ease: EASE }}
            className="mt-auto pt-8"
          >
            <a
              href="#book"
              onClick={onClose}
              className="flex w-full items-center justify-center rounded-full bg-d1-accent py-4 text-sm font-bold uppercase tracking-[0.2em] text-d1-on-accent transition-colors hover:bg-d1-accent-soft"
            >
              Reserve your stay
            </a>
            <div className="mt-6 grid grid-cols-2 gap-4 rounded-2xl bg-d1-surface p-4 text-sm">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-d1-accent">Call us</p>
                <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className="mt-1 block font-semibold text-d1-text">
                  {CONTACT.phone}
                </a>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-d1-accent">Find us</p>
                <a href="#location" onClick={onClose} className="mt-1 block font-semibold leading-snug text-d1-text">
                  Hatigaon, Guwahati
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Line({ children, delay, className = "" }: { children: React.ReactNode; delay: number; className?: string }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span
        className={`block ${className}`}
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1.2, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero1() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} id="top" className="hero-dark relative flex min-h-[560px] h-svh flex-col overflow-hidden bg-d1-bg">
      {/* photo with a slow "camera push" and scroll parallax */}
      <motion.div
        style={{ y: reduce ? 0 : y }}
        className="absolute inset-0 md:light:transform-none! md:light:overflow-hidden md:light:inset-y-0 md:light:top-18 md:light:left-1/2 md:light:h-auto md:light:rounded-bl-[3rem]"
      >
        <motion.div
          className="absolute inset-0"
          initial={{ scale: reduce ? 1 : 1.2 }}
          animate={{ scale: 1.04 }}
          transition={{ duration: 16, ease: "easeOut" }}
        >
          <Image
            src={PHOTOS.towerNight}
            alt="Green Orchid tower lit up at night"
            fill
            preload
            placeholder="blur"
            sizes="100vw"
            className="object-cover object-[60%_40%]"
          />
        </motion.div>
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-d1-bg/95 via-d1-bg/55 to-transparent md:light:hidden" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-d1-bg via-d1-bg/60 to-transparent md:light:hidden" />

      <motion.div style={{ opacity: fade }} className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pt-20 sm:px-8">
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: EASE }}
          className="mb-6 flex items-center gap-4 whitespace-nowrap text-[11px] uppercase tracking-[0.25em] text-d1-accent-soft sm:text-xs sm:tracking-[0.35em]"
        >
          <span className="h-px w-12 bg-d1-accent" /> Luxury hotel · City centre
        </motion.p>
        <h1 className="font-display text-[clamp(2.6rem,min(6.2vw,10svh),5.8rem)] font-extrabold tracking-tight md:light:text-[clamp(2.4rem,min(4.9vw,10svh),5rem)] leading-[1.05] text-d1-text">
          <Line delay={0.45}>Where the city</Line>
          <Line delay={0.6} className="italic text-green-gradient">
            learns to rest.
          </Line>
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1, ease: EASE }}
          className="mt-6 max-w-md text-base leading-relaxed text-d1-text/70"
        >
          Ninety-six suites, a rooftop spa and three places to eat and drink, all in the heart of the city.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.3, ease: EASE }}
          className="mt-8 flex flex-wrap items-center gap-6"
        >
          <a href="#suites" className="rounded-full bg-d1-accent px-8 py-3.5 text-sm font-semibold text-d1-on-accent transition-colors hover:bg-d1-accent-soft">
            Explore suites
          </a>
          <a href="#dining" className="group hidden items-center gap-3 text-sm uppercase tracking-[0.2em] text-d1-text/80 hover:text-d1-accent-soft sm:flex">
            Discover <span className="h-px w-10 bg-current transition-all group-hover:w-16" />
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        id="book"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.5, ease: EASE }}
        className="relative z-10 mx-auto w-full max-w-5xl px-5 pb-8 sm:px-8"
      >
        <BookingBar />
      </motion.div>
    </section>
  );
}
