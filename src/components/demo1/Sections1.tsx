"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PHOTOS, SUITE_PHOTOS, VENUE_PHOTOS } from "@/data/photos";
import { SUITES } from "@/data/suites";
import { VENUES } from "@/data/dining";
import { CONTACT, LANDMARKS, SPA_STATS, TREATMENTS } from "@/data/home";
import Reveal from "@/components/shared/Reveal";
import ParallaxImage from "@/components/shared/ParallaxImage";
import OrchidMark from "@/components/ui/OrchidMark";
import Logo, { LogoMark } from "@/components/ui/Logo";

const eyebrow = "mb-4 flex items-center gap-4 text-xs uppercase tracking-[0.35em] text-d1-accent";
const h2 = "font-display text-[clamp(1.9rem,3.6vw,3.1rem)] font-extrabold leading-[1.12] tracking-tight text-d1-text";

/* ───────────────────────── Intro ───────────────────────── */

export function Intro1() {
  const stats = [
    { n: "96", l: "Rooms & suites" },
    { n: "32", l: "Floors" },
    { n: "3", l: "Restaurants & bars" },
    { n: "1", l: "Rooftop spa" },
  ];
  return (
    <section id="about" className="bg-d1-bg py-14 md:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 md:grid-cols-12">
        <div className="md:col-span-6">
          <Reveal>
            <p className={eyebrow}>
              <span className="h-px w-10 bg-d1-accent" /> Welcome
            </p>
            <h2 className={h2}>
              One quiet address in the <em className="text-d1-accent-soft">middle of everything.</em>
            </h2>
            <p className="mt-6 max-w-lg leading-relaxed text-d1-text/65">
              Green Orchid rises thirty-two floors above Hatigaon, Guwahati. Inside: warm marble, soft light, staff who know your
              name, and a garden of orchids that greets you in the lobby. Step outside and the whole city is a short drive
              away.
            </p>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-d1-text/10 pt-8 sm:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.l} delay={i * 0.1}>
                <p className="font-display text-5xl font-extrabold text-d1-accent-soft">{s.n}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-d1-text/50">{s.l}</p>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="relative h-[440px] md:col-span-6 md:h-[540px]">
          <Reveal className="absolute right-0 top-0 h-[86%] w-[78%]">
            <div className="relative h-full w-full overflow-hidden rounded-t-full">
              <ParallaxImage src={PHOTOS.lobbyDark} alt="Black marble reception desk with gold trim" sizes="(min-width:768px) 40vw, 80vw" />
            </div>
          </Reveal>
          <Reveal delay={0.25} className="absolute bottom-0 left-0 h-[50%] w-[44%]">
            <div className="relative h-full w-full overflow-hidden rounded-2xl border-[6px] border-d1-bg">
              <ParallaxImage src={PHOTOS.orchid} alt="White orchids" sizes="(min-width:768px) 22vw, 45vw" strength={18} />
            </div>
          </Reveal>
          <div className="spin-slow absolute bottom-[8%] right-[4%] hidden h-28 w-28 md:block">
            <svg viewBox="0 0 100 100" className="h-full w-full fill-d1-accent-soft/80 text-[9px] uppercase tracking-[0.3em]">
              <defs>
                <path id="ring1" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" />
              </defs>
              <text>
                <textPath href="#ring1">Green Orchid · Est. 2027 · City Centre ·</textPath>
              </text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Suites ───────────────────────── */

export function Suites1() {
  return (
    <section id="suites" className="bg-d1-bg pb-14 md:pb-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className={eyebrow}>
              <span className="h-px w-10 bg-d1-accent" /> Stay
            </p>
            <h2 className={h2}>Rooms &amp; suites</h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-d1-text/60">
            From a calm city-view king to a whole floor of your own. Every room has floor-to-ceiling glass and a marble
            bathroom.
          </p>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SUITES.map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.1}>
              {/* dark: text over the photo · bright: clean photo with the text on white below it */}
              <a href="#book" className="group relative block overflow-hidden rounded-2xl light:border light:border-d1-text/10 light:bg-d1-bg light:shadow-sm">
                <div className="relative aspect-[3/4] overflow-hidden light:aspect-[4/3]">
                  <Image
                    src={SUITE_PHOTOS[s.slug]}
                    alt={s.name}
                    fill
                    placeholder="blur"
                    sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-d1-bg via-d1-bg/30 to-transparent transition-colors duration-700 group-hover:via-d1-bg/60 light:hidden" />
                  <span className="absolute left-4 top-4 rounded-full border border-d1-text/25 bg-d1-bg/40 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-d1-text/90 backdrop-blur light:border-transparent light:bg-d1-bg light:backdrop-blur-none">
                    {s.view}
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5 light:static">
                  <p className="text-[10px] uppercase tracking-[0.25em] text-d1-accent-soft">{s.tagline}</p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-d1-text">{s.name}</h3>
                  <div className="grid grid-rows-[0fr] transition-all duration-700 group-hover:grid-rows-[1fr]">
                    <p className="overflow-hidden text-sm leading-relaxed text-d1-text/70">
                      <span className="block pt-2">{s.description}</span>
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-d1-text/15 pt-3 text-sm">
                    <span className="text-d1-text/60">
                      {s.size} m² · {s.guests} guests
                    </span>
                    <span className="text-d1-accent-soft">
                      from ₹{s.price.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Dining ───────────────────────── */

export function Dining1() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const venue = VENUES[active] ?? VENUES[0];

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % VENUES.length), 6000);
    return () => clearTimeout(t);
  }, [active, paused]);

  return (
    <section id="dining" className="bg-d1-surface py-14 md:py-20" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <Reveal>
            <p className={eyebrow}>
              <span className="h-px w-10 bg-d1-accent" /> Eat &amp; drink
            </p>
            <h2 className={h2}>Three rooms, three moods.</h2>
          </Reveal>
          <ul className="mt-8 border-t border-d1-text/10">
            {VENUES.map((v, i) => (
              <li key={v.slug} className="border-b border-d1-text/10">
                <button onClick={() => setActive(i)} className="group flex w-full items-baseline gap-5 py-4 text-left" aria-pressed={i === active}>
                  <span className={`text-xs tabular-nums ${i === active ? "text-d1-accent" : "text-d1-text/35"}`}>0{i + 1}</span>
                  <span className="flex-1">
                    <span className={`block font-display text-2xl font-bold transition-colors ${i === active ? "text-d1-text" : "text-d1-text/40 group-hover:text-d1-text/70 light:text-[#6b7d72]! light:group-hover:text-d1-text!"}`}>
                      {v.name}
                    </span>
                    <span className="block text-[11px] uppercase tracking-[0.2em] text-d1-text/45">{v.type}</span>
                  </span>
                  {i === active && !paused && (
                    <motion.span key={active} className="h-px w-12 origin-left bg-d1-accent" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 6, ease: "linear" }} />
                  )}
                </button>
              </li>
            ))}
          </ul>
          <AnimatePresence mode="wait">
            <motion.div
              key={venue.slug}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.5 }}
              className="mt-6"
            >
              <p className="leading-relaxed text-d1-text/65">{venue.description}</p>
              <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.25em] text-d1-accent">Hours</dt>
                  <dd className="mt-1 text-d1-text/80">{venue.hours}</dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.25em] text-d1-accent">Signature</dt>
                  <dd className="mt-1 text-d1-text/80">{venue.signature}</dd>
                </div>
              </dl>
              <a href="#book" className="mt-6 inline-flex items-center gap-3 text-sm uppercase tracking-[0.2em] text-d1-accent-soft hover:text-d1-text">
                {venue.cta} <span aria-hidden>→</span>
              </a>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl lg:col-span-7 lg:aspect-[5/4]">
          <AnimatePresence initial={false}>
            <motion.div
              key={venue.slug}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image src={VENUE_PHOTOS[venue.slug]} alt={venue.name} fill placeholder="blur" sizes="(min-width:1024px) 58vw, 100vw" className="object-cover" />
            </motion.div>
          </AnimatePresence>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-d1-bg/70 to-transparent light:hidden" />
          <p className="absolute bottom-5 left-6 font-display text-xl font-bold italic text-d1-text/90 light:rounded-full light:bg-d1-bg light:px-5 light:py-1.5 light:text-xl light:text-d1-text">
            {venue.seats}
          </p>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Spa ───────────────────────── */

export function Spa1() {
  return (
    <section id="spa" className="relative overflow-hidden py-20 md:py-28">
      <ParallaxImage src={PHOTOS.rooftopPool} alt="Rooftop pool overlooking the city" />
      <div className="absolute inset-0 bg-gradient-to-r from-d1-bg/95 via-d1-bg/75 to-d1-bg/40 light:hidden" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">
        <Reveal className="light:rounded-3xl light:bg-d1-bg light:p-8 light:shadow-2xl light:shadow-black/15">
          <p className={eyebrow}>
            <span className="h-px w-10 bg-d1-accent" /> Spa · 32nd floor
          </p>
          <h2 className={h2}>
            A rooftop spa, <em className="text-d1-accent-soft">above it all.</em>
          </h2>
          <p className="mt-6 max-w-md leading-relaxed text-d1-text/70">
            Swim lengths with the skyline beside you, then let our therapists take the city out of your shoulders.
          </p>
          <div className="mt-10 grid max-w-md grid-cols-4 gap-4">
            {SPA_STATS.map((s) => (
              <div key={s.label}>
                <p className="font-display text-4xl font-extrabold text-d1-accent-soft">
                  {s.value}
                  <span className="text-2xl">{s.suffix}</span>
                </p>
                <p className="mt-1 text-[10px] uppercase leading-snug tracking-[0.15em] text-d1-text/55">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="rounded-3xl border border-d1-text/10 bg-d1-bg/50 p-6 backdrop-blur-xl sm:p-8 light:bg-d1-bg light:shadow-2xl light:shadow-black/15 light:backdrop-blur-none">
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-d1-accent">Signature treatments</p>
            <ul className="divide-y divide-d1-text/10">
              {TREATMENTS.map((t) => (
                <li key={t.name} className="flex items-baseline justify-between gap-4 py-4">
                  <div>
                    <p className="font-display text-xl font-bold text-d1-text">{t.name}</p>
                    <p className="text-sm text-d1-text/55">{t.detail}</p>
                  </div>
                  <p className="shrink-0 text-right text-sm text-d1-text/70">
                    {t.duration} min
                    <span className="block text-d1-accent-soft">₹{t.price.toLocaleString("en-IN")}</span>
                  </p>
                </li>
              ))}
            </ul>
            <a href="#book" className="mt-6 block rounded-full bg-d1-accent py-3.5 text-center text-sm font-semibold text-d1-on-accent transition-colors hover:bg-d1-accent-soft">
              Book a treatment
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────────────────── Gallery ───────────────────────── */

const ROW_A = [PHOTOS.lobbyLight, PHOTOS.cocktail, PHOTOS.roomAvenue, PHOTOS.spaPool, PHOTOS.diningRoom, PHOTOS.bathroom];
const ROW_B = [PHOTOS.breakfast, PHOTOS.loungeGreen, PHOTOS.spaMassage, PHOTOS.orchid, PHOTOS.roomSkyline, PHOTOS.bar];

function Strip({ photos, reverse }: { photos: typeof ROW_A; reverse?: boolean }) {
  return (
    <div className="flex overflow-hidden">
      <div className={`marquee flex w-max shrink-0 gap-4 pr-4 ${reverse ? "marquee-reverse" : ""}`} style={{ "--marquee-speed": "60s" } as React.CSSProperties}>
        {[...photos, ...photos].map((p, i) => (
          <div key={i} className="relative h-44 w-64 shrink-0 overflow-hidden rounded-xl md:h-56 md:w-80">
            <Image src={p} alt="" fill placeholder="blur" sizes="320px" className="object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function Gallery1() {
  return (
    <section className="bg-d1-bg py-14 md:py-20">
      <Reveal className="mx-auto mb-10 max-w-7xl px-5 text-center sm:px-8">
        <p className={`${eyebrow} justify-center`}>
          <span className="h-px w-10 bg-d1-accent" /> Moments <span className="h-px w-10 bg-d1-accent" />
        </p>
        <h2 className={h2}>Life at Green Orchid</h2>
      </Reveal>
      <div className="space-y-4">
        <Strip photos={ROW_A} />
        <Strip photos={ROW_B} reverse />
      </div>
    </section>
  );
}

/* ───────────────────────── Location ───────────────────────── */

export function Location1() {
  return (
    <section id="location" className="bg-d1-bg pb-14 md:pb-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">
        <Reveal className="relative rounded-[1.75rem] border-2 border-d1-accent bg-d1-surface p-2 shadow-2xl shadow-black/20">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] border border-d1-text/15">
          {/* Google Maps embed; in the dark theme the map is colour-inverted to match the page */}
          <iframe
            title="Map: Green Orchid, Hatigaon, Guwahati"
            src={`https://maps.google.com/maps?q=${CONTACT.map.lat},${CONTACT.map.lng}&z=17&output=embed`}
            className="absolute inset-0 h-full w-full border-0 [filter:invert(0.92)_hue-rotate(180deg)_saturate(0.7)] light:[filter:none]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          </div>
          {/* label badge */}
          <span className="pointer-events-none absolute -top-3.5 left-6 rounded-full bg-d1-accent px-4 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-d1-on-accent shadow-md">
            Green Orchid · Hatigaon
          </span>
        </Reveal>
        <div>
          <Reveal>
            <p className={eyebrow}>
              <span className="h-px w-10 bg-d1-accent" /> Location
            </p>
            <h2 className={h2}>
              In the heart of <em className="text-d1-accent-soft">the city.</em>
            </h2>
            <p className="mt-5 text-d1-text/65">
              {CONTACT.address.join(", ")}.
            </p>
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${CONTACT.map.lat},${CONTACT.map.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-d1-accent px-6 py-3 text-sm font-semibold text-d1-on-accent transition-colors hover:bg-d1-accent-soft"
            >
              <OrchidMark className="h-5 w-5" strokeWidth={1.6} /> Get directions
            </a>
          </Reveal>
          <ul className="mt-8 border-t border-d1-text/10">
            {LANDMARKS.map((l, i) => (
              <Reveal key={l.name} delay={i * 0.06}>
                <li className="flex items-center justify-between gap-4 border-b border-d1-text/10 py-3.5">
                  <span className="font-display text-lg font-bold leading-snug text-d1-text/90 sm:text-xl">{l.name}</span>
                  <span className="shrink-0 text-sm text-d1-accent-soft">{l.time}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Footer ───────────────────────── */

export function Footer1() {
  const [sent, setSent] = useState(false);
  return (
    <footer id="reserve" className="relative overflow-hidden">
      <div className="relative py-24 text-center md:py-32">
        <ParallaxImage src={PHOTOS.bar} alt="" />
        <div className="absolute inset-0 bg-d1-bg/75 light:hidden" />
        <Reveal className="relative mx-auto max-w-3xl px-5 light:mx-5 light:rounded-3xl light:border light:border-white/60 light:bg-white/65 light:py-12 light:shadow-2xl light:shadow-black/25 light:backdrop-blur-xl light:backdrop-saturate-150 sm:light:mx-auto">
          <LogoMark className="mx-auto mb-6 h-16 w-16" />
          <h2 className="font-display text-[clamp(2.2rem,4.8vw,4rem)] font-extrabold leading-[1.08] tracking-tight text-d1-text">
            Your evening <em className="text-green-gradient">begins here.</em>
          </h2>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a href="#book" className="rounded-full bg-d1-accent px-8 py-3.5 text-sm font-semibold text-d1-on-accent hover:bg-d1-accent-soft">
              Reserve your stay
            </a>
            <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className="rounded-full border border-d1-text/30 px-8 py-3.5 text-sm text-d1-text hover:border-d1-accent hover:text-d1-accent-soft light:bg-white/50">
              Call the concierge
            </a>
          </div>
        </Reveal>
      </div>
      {/* footer body: always deep brand green; local palette vars keep the logo light on it in both themes */}
      <div className="relative overflow-hidden bg-[#04170f] text-[#eef5f0] [--d1-green-bright:#a8ecc8] [--d1-green-deep:#1d8a55] [--d1-green:#3fbf7f] [--d1-text:#eef5f0]">
        {/* soft green glows */}
        <div aria-hidden className="pointer-events-none absolute -left-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-[#1d8a55]/25 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -right-32 bottom-0 h-[24rem] w-[24rem] rounded-full bg-[#3fbf7f]/15 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          {/* newsletter card */}
          <Reveal className="relative -mb-2 flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-gradient-to-br from-[#15834f] via-[#1d8a55] to-[#0b5434] p-7 shadow-2xl shadow-black/30 md:mt-14 md:flex-row md:items-center md:p-10 mt-12">
            <div className="max-w-md">
              <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#c9f2dc]">Newsletter</p>
              <h3 className="mt-2 font-display text-2xl font-extrabold leading-tight md:text-3xl">Members&apos; offers, before anyone else.</h3>
              <p className="mt-2 text-sm text-[#d8efe2]">Seasonal rates, chef&apos;s table nights and spa days. One short email a month.</p>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                // TODO: connect to the newsletter service
                setSent(true);
              }}
              className="flex w-full max-w-md items-center gap-2 rounded-full bg-white p-1.5 shadow-lg"
            >
              <label htmlFor="news1" className="sr-only">
                Your email
              </label>
              <input
                id="news1"
                type="email"
                required
                placeholder="Your email address"
                className="min-w-0 flex-1 bg-transparent px-4 py-2 text-sm text-[#0f1a14] placeholder:text-[#6b7d72] focus:outline-none"
              />
              <button className="shrink-0 rounded-full bg-[#04170f] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#0b5434]">
                {sent ? "Subscribed ✓" : "Subscribe"}
              </button>
            </form>
          </Reveal>

          {/* columns */}
          <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.2fr]">
            <div>
              <Logo size="sm" />
              <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#a9c4b5]">
                A quiet, green retreat in the heart of Guwahati. Thirty-two floors of rooms, dining and calm.
              </p>
              <div className="mt-6 flex gap-2.5">
                {SOCIALS.map((s) => (
                  <a
                    key={s.label}
                    href="#"
                    aria-label={s.label}
                    className="grid h-10 w-10 place-items-center rounded-full border border-[#2f5c46] text-[#cfe3d8] transition-all hover:-translate-y-0.5 hover:border-[#3fbf7f] hover:bg-[#3fbf7f] hover:text-[#04170f]"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[18px]">
                      {s.icon}
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            <div>
              <p className={footHead}>Explore</p>
              <ul className="space-y-2.5 text-sm">
                {FOOT_LINKS.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="group inline-flex items-center text-[#cfe3d8] transition-colors hover:text-[#a8ecc8]">
                      <span className="h-px w-0 bg-[#3fbf7f] transition-all group-hover:mr-2 group-hover:w-3" />
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className={footHead}>Visit</p>
              <div className="flex gap-3 text-sm text-[#cfe3d8]">
                <FootIcon d={<><path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="9" r="2.5" /></>} />
                <div>
                  {CONTACT.address.map((a) => (
                    <p key={a}>{a}</p>
                  ))}
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${CONTACT.map.lat},${CONTACT.map.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block font-bold text-[#3fbf7f] hover:text-[#a8ecc8]"
                  >
                    Get directions →
                  </a>
                </div>
              </div>
            </div>

            <div>
              <p className={footHead}>Contact</p>
              <ul className="space-y-3 text-sm text-[#cfe3d8]">
                <li className="flex items-center gap-3">
                  <FootIcon d={<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />} />
                  <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className="hover:text-[#a8ecc8]">
                    {CONTACT.phone}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <FootIcon d={<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>} />
                  <a href={`mailto:${CONTACT.email}`} className="break-all hover:text-[#a8ecc8]">
                    {CONTACT.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <FootIcon d={<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>} />
                  Reception open 24/7
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* giant wordmark */}
        <p
          aria-hidden
          className="pointer-events-none relative select-none text-center font-display text-[15vw] font-black leading-[0.8] tracking-tight text-transparent [-webkit-text-stroke:1px_#1f4a36] lg:text-[12.5rem]"
        >
          GREEN ORCHID
        </p>

        {/* bottom bar */}
        <div className="relative border-t border-[#163a2a]">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-5 text-xs text-[#8fae9e] sm:flex-row sm:px-8">
            <p>© 2026 Green Orchid Hotel &amp; Residences. All rights reserved.</p>
            <div className="flex items-center gap-5">
              <a href="#" className="hover:text-[#a8ecc8]">
                Privacy
              </a>
              <a href="#" className="hover:text-[#a8ecc8]">
                Terms
              </a>
              <a
                href="#top"
                aria-label="Back to top"
                className="grid h-9 w-9 place-items-center rounded-full bg-[#3fbf7f] text-base font-black text-[#04170f] transition-transform hover:-translate-y-1"
              >
                ↑
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

const footHead = "mb-4 text-[11px] font-bold uppercase tracking-[0.3em] text-[#3fbf7f]";

const FOOT_LINKS = [
  { href: "#suites", label: "Rooms & suites" },
  { href: "#dining", label: "Dining" },
  { href: "#spa", label: "Spa & wellness" },
  { href: "#services", label: "Services" },
  { href: "#location", label: "Location" },
];

const SOCIALS = [
  { label: "Instagram", icon: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" /></> },
  { label: "Facebook", icon: <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8a1 1 0 0 1 1-1z" /> },
  { label: "YouTube", icon: <><rect x="2.5" y="5.5" width="19" height="13" rx="4" /><path d="m10 9 5 3-5 3z" /></> },
  { label: "WhatsApp", icon: <><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z" /><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1 2 1-.5 1.5c-3 .5-7-3.5-6.5-6.5L11 8.5l1 2z" /></> },
];

function FootIcon({ d }: { d: React.ReactNode }) {
  return (
    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#0c2f20] text-[#3fbf7f]">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
        {d}
      </svg>
    </span>
  );
}
