"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { PHOTOS } from "@/data/photos";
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
          solid ? "border-b border-d1-text/10 bg-d1-bg/80 backdrop-blur-xl" : "bg-transparent"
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
              onClick={() => setOpen((o) => !o)}
              className="text-sm uppercase tracking-[0.2em] text-d1-text md:hidden"
              aria-expanded={open}
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </nav>
      </motion.header>
      {open && (
        <div className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-7 bg-d1-bg/95 backdrop-blur-xl light:bg-d1-bg md:hidden">
          {[...LINKS, { href: "#book", label: "Reserve" }].map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="font-display text-4xl font-bold text-d1-text">
              {l.label}
            </a>
          ))}
        </div>
      )}
    </>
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
    <section ref={ref} id="top" className="relative flex min-h-[560px] h-svh flex-col overflow-hidden bg-d1-bg">
      {/* photo with a slow "camera push" and scroll parallax */}
      <motion.div
        style={{ y: reduce ? 0 : y }}
        className="absolute inset-0 light:transform-none! light:top-auto light:h-[34%] light:overflow-hidden md:light:inset-y-0 md:light:top-18 md:light:left-1/2 md:light:h-auto md:light:rounded-bl-[3rem]"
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
      <div className="absolute inset-0 bg-gradient-to-r from-d1-bg/95 via-d1-bg/55 to-transparent light:hidden" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-d1-bg via-d1-bg/60 to-transparent light:hidden" />

      <motion.div style={{ opacity: fade }} className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pt-20 sm:px-8">
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: EASE }}
          className="mb-6 flex items-center gap-4 text-xs uppercase tracking-[0.35em] text-d1-accent-soft"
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
          <a href="#dining" className="group flex items-center gap-3 text-sm uppercase tracking-[0.2em] text-d1-text/80 hover:text-d1-accent-soft">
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
