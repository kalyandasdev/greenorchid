"use client";

import Image, { type StaticImageData } from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";

/**
 * A photo that fills its (positioned) parent and drifts slightly slower than the page,
 * giving a gentle depth effect. `strength` is the drift in percent of the frame height.
 */
export default function ParallaxImage({
  src,
  alt,
  sizes = "100vw",
  strength = 12,
  className = "",
  preload = false,
}: {
  src: StaticImageData;
  alt: string;
  sizes?: string;
  strength?: number;
  className?: string;
  preload?: boolean;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`]);

  return (
    <div ref={frame} className={`absolute inset-0 overflow-hidden ${className}`}>
      <motion.div style={{ y: reduce ? 0 : y }} className="absolute -inset-y-[15%] inset-x-0">
        <Image src={src} alt={alt} fill sizes={sizes} placeholder="blur" preload={preload} className="object-cover" />
      </motion.div>
    </div>
  );
}
