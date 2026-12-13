"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

/*
 * Layout follows Figma "Wireframe - 32" (node 365:3988), a 1257 x 413 content
 * frame. On large screens every element is placed at its Figma coordinates:
 * horizontal values as a percentage of the 1257px frame so the composition
 * scales, vertical values in px. The artwork PNGs are exported from Figma with
 * their tilt already baked in (transparent corners), so they are never rotated
 * in code. Figma shows them at 70% opacity.
 */

const FRAME_W = 1257;
const pct = (px: number) => `${(px / FRAME_W) * 100}%`;

const points = [
  { text: "Access to IRL and virtual events.", x: 76, y: 174 },
  { text: "Voting rights on future collections.", x: 183, y: 226 },
  { text: "Exclusive behind-the-scenes content.", x: 291, y: 278 },
  { text: "Early access to fashion and art collaboration", x: 395, y: 330 },
];

const artworks = [
  {
    src: "/assets/why-join/illustrated-woman.png",
    alt: "Illustrated portrait of an African woman",
    w: 323,
    h: 317,
    x: -11,
    y: 207,
  },
  {
    src: "/assets/why-join/mask-wall.png",
    alt: "Wall of traditional African masks",
    w: 138,
    h: 156,
    x: 500,
    y: 18,
  },
  {
    src: "/assets/why-join/pink-sun-portrait.png",
    alt: "Afro-futurist portrait against a pink sun",
    w: 300,
    h: 316,
    x: 811,
    y: -5,
  },
  {
    src: "/assets/why-join/red-headwrap-model.png",
    alt: "Model in a red headwrap and yellow sunglasses",
    w: 292,
    h: 311,
    x: 980,
    y: 236,
  },
];

const Dot = () => (
  <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-[#029834] to-[#fe0002] shrink-0 inline-block" />
);

export const WhyCollect = () => {
  const reduceMotion = useReducedMotion();

  // Entrance: fade and rise once. Afterwards a slow, gentle float.
  const artMotion = (i: number) => ({
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 0.7, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: { duration: 0.8, delay: 0.15 * i, ease: "easeOut" as const },
  });
  const float = (i: number) =>
    reduceMotion
      ? {}
      : {
          animate: { y: [0, -8, 0] },
          transition: {
            duration: 6 + i,
            delay: 1 + i * 0.4,
            repeat: Infinity,
            ease: "easeInOut" as const,
          },
        };

  return (
    <section className="relative w-full py-20 sm:py-28 overflow-hidden transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Large screens: Figma composition */}
        <div className="relative hidden lg:block h-[540px]">
          {artworks.map((a, i) => (
            <motion.div
              key={a.src}
              {...artMotion(i)}
              className="absolute z-0 pointer-events-none"
              style={{ left: pct(a.x), top: a.y, width: pct(a.w) }}
            >
              <motion.div {...float(i)}>
                <Image
                  src={a.src}
                  alt={a.alt}
                  width={a.w}
                  height={a.h}
                  sizes="25vw"
                  className="w-full h-auto"
                />
              </motion.div>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="absolute z-10 left-0 top-0"
          >
            <div className="w-20 h-2 rounded-full bg-[linear-gradient(to_right,black,#029834,#795548,#fe0002,#f59e0b)]" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="absolute z-10 left-0 top-[61px] text-[52px] leading-tight font-medium text-text-primary tracking-tight"
          >
            Why Join?
          </motion.h2>

          {points.map((pt, i) => (
            <motion.div
              key={pt.text}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
              className="absolute z-10 flex items-center gap-[19px] whitespace-nowrap"
              style={{ left: pct(pt.x), top: pt.y }}
            >
              <Dot />
              <span className="text-2xl text-text-secondary font-extralight tracking-wide">
                {pt.text}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Small and medium screens: stacked */}
        <div className="lg:hidden">
          <div className="w-20 h-1.5 rounded-full bg-[linear-gradient(to_right,black,#029834,#795548,#fe0002,#f59e0b)] mb-6" />
          <h2 className="text-4xl sm:text-5xl font-medium text-text-primary tracking-tight mb-8">
            Why Join?
          </h2>
          <div className="space-y-5">
            {points.map((pt, i) => (
              <motion.div
                key={pt.text}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-center gap-3"
                style={{ marginLeft: `${i * 1.25}rem` }}
              >
                <Dot />
                <span className="text-lg sm:text-xl text-text-secondary font-extralight tracking-wide">
                  {pt.text}
                </span>
              </motion.div>
            ))}
          </div>
          <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 items-center">
            {artworks.map((a, i) => (
              <motion.div key={a.src} {...artMotion(i)}>
                <Image
                  src={a.src}
                  alt={a.alt}
                  width={a.w}
                  height={a.h}
                  sizes="50vw"
                  className={`h-auto mx-auto ${i === 1 ? "w-1/2" : "w-full"}`}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyCollect;
