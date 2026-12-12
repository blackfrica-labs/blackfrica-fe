"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export const WhyCollect = () => {
  const points = [
    { text: "Access to IRL and virtual events.", indent: "ml-6 sm:ml-12" },
    { text: "Voting rights on future collections.", indent: "ml-12 sm:ml-24" },
    { text: "Exclusive behind-the-scenes content.", indent: "ml-18 sm:ml-36" },
    {
      text: "Early access to fashion and art collaboration",
      indent: "ml-24 sm:ml-48",
    },
  ];

  return (
    <section className="relative w-full py-20 sm:py-32 overflow-hidden transition-colors min-h-[650px] sm:min-h-[750px] flex items-center">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Side: Headline & Staggered Bullet List */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, margin: "-30px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col items-start text-left z-20"
          >
            {/* Top Accent Gradient Bar (Green -> Gold -> Red) */}
            <div className="w-20 h-1.5 rounded-full bg-[linear-gradient(to_right,black,#029834,#795548,#fe0002,#f59e0b)] mb-6" />

            {/* Headline */}
            <h2 className="text-4xl sm:text-5xl md:text-6xl text-text-primary tracking-tight mb-10">
              Why Collect?
            </h2>

            {/* Bulleted Points with Custom Two-Color Dot & Progressive Indentation */}
            <div className="relative space-y-6 sm:space-y-8 w-full min-h-[300px] flex flex-col justify-center">
              {/* Picture placed before the text (Natural size, no background) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85, rotate: 0 }}
                whileInView={{ opacity: 1, scale: 1, rotate: -35 }}
                viewport={{ once: false }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="absolute -left-2 sm:-left-4 md:-left-6 top-8 sm:top-10 z-0 pointer-events-none"
              >
                <Image
                  src="/assets/collections/art-1.png"
                  alt="Illustrated African Queen"
                  width={208}
                  height={247}
                  className="w-auto h-auto max-w-[160px] sm:max-w-[208px] object-contain"
                />
              </motion.div>

              {points.map((pt, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className={`relative z-10 flex items-center gap-3 ${pt.indent}`}
                >
                  {/* Two-color Dot (Green & Red) */}
                  <span className="w-3 h-3 rounded-full bg-gradient-to-r from-[#029834] to-[#fe0002] shrink-0 inline-block shadow-sm" />
                  <span className="text-lg sm:text-xl md:text-2xl text-text-secondary font-extralight tracking-wide">
                    {pt.text}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Side & Background: Tilted Floating Images (Natural size, no background) */}
          <div className="lg:col-span-5 relative w-full h-[400px] sm:h-[500px] lg:h-[550px] flex items-center justify-center">
            {/* 1. Top-Center Tilted Small Image */}
            <motion.div
              initial={{ opacity: 0, y: -20, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: 14 }}
              viewport={{ once: false }}
              transition={{ duration: 0.7 }}
              className="absolute -top-6 sm:top-2 left-1/4 sm:left-1/3 -translate-x-1/2 z-10"
            >
              <Image
                src="/assets/collections/art-2.png"
                alt="African Culture Collection"
                width={208}
                height={247}
                className="w-auto h-auto max-w-[130px] sm:max-w-[180px] md:max-w-[208px] object-contain"
              />
            </motion.div>

            {/* 2. Right Prominent Large Tilted Image (Futuristic Portrait Pink Sun) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, rotate: 0 }}
              whileInView={{ opacity: 1, scale: 1, rotate: -18 }}
              viewport={{ once: false }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="absolute top-4 sm:top-0 right-4 sm:right-12 z-30"
            >
              <Image
                src="/assets/hero-model-4.png"
                alt="Afro-Futuristic NFT Art"
                width={698}
                height={905}
                className="w-auto h-auto max-w-[260px] sm:max-w-[320px] lg:max-w-[349px] object-contain"
              />
            </motion.div>

            {/* 3. Bottom-Right Tilted Rectangular Image (Model with sunglasses & red headwrap) */}
            <motion.div
              initial={{ opacity: 0, y: 30, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: 18 }}
              viewport={{ once: false }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="absolute -bottom-8 sm:bottom-2 -right-4 sm:right-0 z-20"
            >
              <Image
                src="/assets/story-1.png"
                alt="African Fashion Editorial"
                width={349}
                height={346}
                className="w-auto h-auto max-w-[220px] sm:max-w-[280px] lg:max-w-[349px] object-contain"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyCollect;
