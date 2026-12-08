"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;
/** rotation (deg) of the three narrow sepals and the two broad petals around the flower centre */
const SEPALS = [0, 125, -125];
const PETALS = [62, -62];
/** SVG transforms pivot around the flower centre (16,16) */
const PIVOT = { transformBox: "view-box", transformOrigin: "16px 16px" } as const;

/**
 * Animated Green Orchid flower mark, in the brand greens with a gold centre.
 * On load the petals bloom open one by one; afterwards the flower sways gently and the centre glows.
 */
export function LogoMark({ className = "h-10 w-10", delay = 0 }: { className?: string; delay?: number }) {
  const id = useId().replace(/:/g, "");
  const reduce = useReducedMotion();
  const bloom = (i: number) =>
    reduce ? { initial: false as const } : { initial: { scale: 0, opacity: 0 }, animate: { scale: 1, opacity: 1 }, transition: { duration: 0.9, delay: delay + i * 0.12, ease: EASE } };

  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <defs>
        <linearGradient id={`petal-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--d1-green-bright)" />
          <stop offset="0.55" stopColor="var(--d1-green)" />
          <stop offset="1" stopColor="var(--d1-green-deep)" />
        </linearGradient>
        <radialGradient id={`glow-${id}`}>
          <stop offset="0" stopColor="var(--d1-green)" stopOpacity="0.45" />
          <stop offset="1" stopColor="var(--d1-green)" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* soft breathing halo behind the flower */}
      <motion.circle
        cx="16"
        cy="16"
        r="15"
        fill={`url(#glow-${id})`}
        style={PIVOT}
        animate={reduce ? undefined : { scale: [0.85, 1.05, 0.85], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* whole flower sways slowly once it has bloomed */}
      <motion.g
        style={PIVOT}
        animate={reduce ? undefined : { rotate: [-5, 5, -5] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: delay + 1 }}
      >
        {SEPALS.map((a, i) => (
          <g key={`s${a}`} transform={`rotate(${a} 16 16)`}>
            <motion.ellipse
              cx="16"
              cy="8.5"
              rx="3"
              ry="6.2"
              fill={`url(#petal-${id})`}
              stroke="var(--d1-green-deep)"
              strokeWidth="0.6"
              style={PIVOT}
              {...bloom(i)}
            />
          </g>
        ))}
        {PETALS.map((a, i) => (
          <g key={`p${a}`} transform={`rotate(${a} 16 16)`}>
            <motion.ellipse
              cx="16"
              cy="10"
              rx="4.2"
              ry="5.2"
              fill={`url(#petal-${id})`}
              fillOpacity="0.85"
              stroke="var(--d1-green-deep)"
              strokeWidth="0.6"
              style={PIVOT}
              {...bloom(i + 3)}
            />
          </g>
        ))}
        {/* lip */}
        <motion.path
          d="M12.4 18.1c.7 3.4 2.1 4.9 3.6 4.9s2.9-1.5 3.6-4.9c-1.2.9-2.3 1.3-3.6 1.3s-2.4-.4-3.6-1.3Z"
          fill="var(--d1-green-deep)"
          style={PIVOT}
          {...bloom(5)}
        />
        {/* gold centre that gently pulses */}
        <motion.circle
          cx="16"
          cy="16"
          r="2"
          fill="#e0b04f"
          stroke="#fff6dc"
          strokeWidth="0.6"
          style={PIVOT}
          initial={reduce ? false : { scale: 0 }}
          animate={reduce ? undefined : { scale: [0, 1.25, 1, 1.15, 1] }}
          transition={{ duration: 2.4, delay: delay + 0.8, repeat: Infinity, repeatDelay: 2.5, ease: "easeInOut" }}
        />
      </motion.g>
    </svg>
  );
}

/** Full logo: animated flower + "GREEN ORCHID" wordmark with a small "Hotel & Residences" line. */
export default function Logo({ size = "md", delay = 0 }: { size?: "md" | "sm"; delay?: number }) {
  const reduce = useReducedMotion();
  const md = size === "md";
  return (
    <span className="group flex items-center gap-2.5">
      <span className="transition-transform duration-700 ease-out group-hover:rotate-[72deg] group-hover:scale-110">
        <LogoMark className={md ? "h-11 w-11" : "h-9 w-9"} delay={delay} />
      </span>
      <motion.span
        className="flex flex-col leading-none"
        initial={reduce ? false : { opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, delay: delay + 0.5, ease: EASE }}
      >
        <span className={`whitespace-nowrap font-display font-black tracking-[0.12em] sm:tracking-[0.16em] ${md ? "text-lg sm:text-xl" : "text-lg"}`}>
          <span className="text-green-gradient">GREEN</span> <span className="text-d1-text">ORCHID</span>
        </span>
        <span className={`mt-1 whitespace-nowrap font-bold uppercase tracking-[0.32em] sm:tracking-[0.42em] text-d1-green ${md ? "text-[8.5px]" : "text-[8px]"}`}>
          Hotel &amp; Residences
        </span>
      </motion.span>
    </span>
  );
}
