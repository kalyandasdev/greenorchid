"use client";

import Image, { type StaticImageData } from "next/image";
import { useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { PHOTOS } from "@/data/photos";
import Reveal from "@/components/shared/Reveal";

/* Simple line icons (24×24, currentColor) */
const icon = (d: ReactNode) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
    {d}
  </svg>
);
const ICONS = {
  car: icon(<><path d="M5 16V11l2-5h10l2 5v5" /><path d="M3 16h18v3H3z" /><circle cx="7.5" cy="16" r="1" /><circle cx="16.5" cy="16" r="1" /><path d="M5 11h14" /></>),
  events: icon(<><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /><path d="m9 15 2 2 4-4" /></>),
  dining: icon(<><path d="M4 3v8a3 3 0 0 0 6 0V3M7 3v18" /><path d="M17 21V3c-2 1.5-3 4-3 7s1 4 3 4" /></>),
  pool: icon(<><path d="M2 18c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5" /><path d="M8 15V5a2 2 0 0 1 4 0M16 15V5a2 2 0 0 0-4 0" /><path d="M8 9h8M8 12.5h8" /></>),
  concierge: icon(<><path d="M3 18h18" /><path d="M5 18a7 7 0 0 1 14 0" /><path d="M12 9V7M10 7h4" /></>),
  celebrate: icon(<><path d="M12 3c-2 3-5 4.5-5 8a5 5 0 0 0 10 0c0-3.5-3-5-5-8z" /><path d="M12 21v-5" /><path d="M9.5 21h5" /></>),
};

type Service = {
  title: string;
  text: string;
  tags: string[];
  photo: StaticImageData;
  alt: string;
  icon: ReactNode;
  /** colours of the closed tab */
  tab: string;
};

const SERVICES: Service[] = [
  {
    title: "Airport & city transfers",
    text: "Our chauffeurs meet you at the airport or station and bring you straight to the door. Cars are on call all day for meetings, shopping or a night out.",
    tags: ["Airport pick-up", "Chauffeur on call", "Railway station", "City tours"],
    photo: PHOTOS.cityNight,
    alt: "City streets lit up at night",
    icon: ICONS.car,
    tab: "bg-[#0c2f20] text-white",
  },
  {
    title: "Meetings & events",
    text: "Boardrooms, a pillarless ballroom and a dedicated events team. From a ten-person meeting to a three-hundred-guest reception, we plan every detail with you.",
    tags: ["Ballroom", "Boardrooms", "AV & live streaming", "Event planner"],
    photo: PHOTOS.diningRoom,
    alt: "Elegant dining hall set for an event",
    icon: ICONS.events,
    tab: "bg-gradient-to-b from-[#1d8a55] to-[#0b5434] text-white",
  },
  {
    title: "In-room dining",
    text: "Breakfast in bed, a late-night curry or a full dinner for two. Our kitchen cooks to order around the clock and brings it to your room on a proper table.",
    tags: ["24 hours", "Assamese specials", "Breakfast in bed", "Dietary menus"],
    photo: PHOTOS.breakfast,
    alt: "Breakfast tray served in a hotel room",
    icon: ICONS.dining,
    tab: "border border-d1-text/15 bg-d1-surface text-d1-text",
  },
  {
    title: "Rooftop pool & fitness",
    text: "Swim above the city lights, then work out in a fully equipped gym with a personal trainer on request. Open from sunrise until late.",
    tags: ["Heated pool", "Gym 6am to 11pm", "Personal trainer", "Yoga deck"],
    photo: PHOTOS.rooftopPool,
    alt: "Rooftop pool overlooking the city",
    icon: ICONS.pool,
    tab: "bg-gradient-to-b from-[#3fbf7f] to-[#15834f] text-white",
  },
  {
    title: "Concierge & local guides",
    text: "Tickets, tables, temple visits and tea-garden day trips. Tell the concierge what you would like to do and we take care of the rest.",
    tags: ["Restaurant bookings", "Day trips", "Local guides", "Shopping help"],
    photo: PHOTOS.lobbyLight,
    alt: "Bright hotel lobby with reception desk",
    icon: ICONS.concierge,
    tab: "bg-gradient-to-br from-[#0b5434] via-[#15834f] to-[#3fbf7f] text-white",
  },
  {
    title: "Weddings & celebrations",
    text: "Birthdays, anniversaries and weddings, styled with fresh orchids and a menu written just for you. Our team handles décor, music and guest stays.",
    tags: ["Weddings", "Birthdays", "Floral décor", "Guest room blocks"],
    photo: PHOTOS.loungeGreen,
    alt: "Lounge decorated with green plants",
    icon: ICONS.celebrate,
    tab: "bg-gradient-to-b from-[#a8ecc8] to-[#36b877] text-[#0b2a1c]",
  },
];

const num = (i: number) => String(i + 1).padStart(2, "0");

/** Hotel services: an accordion of vertical tabs; the chosen one opens into a full card. */
export default function Services1() {
  const [active, setActive] = useState(1);
  const reduce = useReducedMotion();

  return (
    <section id="services" className="bg-d1-bg py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-4 flex items-center gap-4 text-xs uppercase tracking-[0.35em] text-d1-accent">
              <span className="h-px w-10 bg-d1-accent" /> Services
            </p>
            <h2 className="font-display text-[clamp(1.9rem,3.6vw,3.1rem)] font-extrabold leading-[1.12] tracking-tight text-d1-text">
              Everything handled, <em className="text-green-gradient">before you ask.</em>
            </h2>
          </div>
          <p className="max-w-sm text-d1-text/65">Six ways our team makes your stay easier. Pick one to see what is included.</p>
        </Reveal>

        <Reveal>
          <div className="flex flex-col gap-3 md:h-[440px] md:flex-row">
            {SERVICES.map((s, i) => {
              const open = i === active;
              return (
                <div
                  key={s.title}
                  className={`relative overflow-hidden rounded-[2rem] shadow-lg shadow-black/15 transition-[flex-grow,background-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] md:min-w-[84px] ${
                    open ? "bg-[#0c2f20] text-white md:flex-[1_1_0%]" : `${s.tab} md:flex-[0_0_84px]`
                  }`}
                >
                  {/* closed tab */}
                  {!open && (
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      aria-expanded={false}
                      className="flex h-full w-full cursor-pointer items-center gap-4 px-5 py-4 text-left md:flex-col md:justify-between md:px-0 md:py-6"
                    >
                      <span className="text-sm font-bold opacity-70">{num(i)}</span>
                      <span className="flex-1 text-base font-extrabold md:flex-none md:rotate-180 md:[writing-mode:vertical-rl] md:text-lg">
                        {s.title}
                      </span>
                      <span className="grid h-11 w-11 place-items-center rounded-xl bg-white text-[#15834f] shadow-md md:h-12 md:w-12">
                        {s.icon}
                      </span>
                    </button>
                  )}

                  {/* open card */}
                  <AnimatePresence>
                    {open && (
                      <motion.div
                        key={s.title}
                        initial={reduce ? false : { opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: reduce ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="relative grid h-full gap-6 p-6 sm:p-8 md:grid-cols-[1fr_0.9fr] md:p-10"
                        aria-live="polite"
                      >
                        <div className="relative z-10 flex flex-col justify-center">
                          <p className="text-sm font-bold text-[#a8ecc8]">Service {num(i)}</p>
                          <h3 className="mt-2 font-display text-[clamp(1.6rem,2.4vw,2.2rem)] font-extrabold leading-tight">{s.title}</h3>
                          <p className="mt-3 max-w-md leading-relaxed text-[#cfe3d8]">{s.text}</p>
                          <ul className="mt-5 flex flex-wrap gap-2">
                            {s.tags.map((t) => (
                              <li key={t} className="rounded-full border border-[#2f6b4f] px-3.5 py-1.5 text-sm text-[#e3f1e9]">
                                {t}
                              </li>
                            ))}
                          </ul>
                          <div className="mt-6 flex items-center gap-6">
                            <a
                              href="#reserve"
                              className="group inline-flex items-center gap-2 rounded-full bg-[#3fbf7f] px-6 py-3 text-sm font-bold text-[#04100a] transition-colors hover:bg-[#a8ecc8]"
                            >
                              Ask about this
                              <span className="transition-transform group-hover:translate-x-1">→</span>
                            </a>
                            <a href="#book" className="border-b border-white pb-0.5 text-sm font-bold hover:border-[#a8ecc8] hover:text-[#a8ecc8]">
                              Book a stay
                            </a>
                          </div>
                        </div>

                        <div className="relative z-10 min-h-[200px] overflow-hidden rounded-3xl md:min-h-0">
                          <Image src={s.photo} alt={s.alt} fill placeholder="blur" sizes="(min-width:768px) 32vw, 90vw" className="object-cover" />
                          <span className="absolute left-4 top-4 grid h-12 w-12 place-items-center rounded-xl bg-white text-[#15834f] shadow-md">
                            {s.icon}
                          </span>
                        </div>

                        {/* big faint number */}
                        <span aria-hidden className="pointer-events-none absolute -bottom-6 right-6 font-display text-[7rem] font-black leading-none text-white/5">
                          {num(i)}
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
