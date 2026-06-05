/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SOLUTION_FEATURES } from "../data";
import { StaggeredWords, TypingText } from "./TypingText";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-120px" },
  transition: { type: "spring", stiffness: 60, damping: 18, delay, ease: "easeOut" },
});

export default function SolutionSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Connect scroll to container progress
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Calculate high-fidelity parallax scale and slight rotation mapping
  const videoScale = useTransform(scrollYProgress, [0, 0.5], [0.93, 1.02]);
  const videoFilter = useTransform(scrollYProgress, [0, 0.5], ["contrast-[1.0] brightness-[1.0]", "contrast-[1.10] brightness-[1.15]"]);

  return (
    <section
      ref={containerRef}
      id="use-cases"
      className="relative bg-black text-foreground py-32 md:py-44 border-t border-border/30 px-6 overflow-hidden"
    >
      {/* Dynamic Backlight */}
      <div className="absolute bottom-[10%] right-[10%] w-[650px] h-[350px] rounded-full bg-white/[0.008] blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10" id="solution-section-container">
        {/* Label & Title bar */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-4">
          <div className="max-w-2xl">
            <motion.span
              {...fadeUp(0.1)}
              className="text-xs tracking-[3px] uppercase text-muted-foreground block mb-4 font-semibold"
              id="solution-label"
            >
              FEATURED ENGINEERING
            </motion.span>
            <h2
              className="font-sans font-medium text-4xl md:text-6xl tracking-tight leading-tight text-white mb-2"
              id="solution-heading"
            >
              <StaggeredWords text="The paradigm for" delay={0.2} /> <span className="font-serif italic font-normal text-white drop-shadow-[0_0_25px_rgba(255,255,255,0.12)]"><StaggeredWords text="Tailwind" delay={0.3} /></span> <StaggeredWords text="engineering" delay={0.4} />
            </h2>
          </div>
          <motion.div
            {...fadeUp(0.35)}
            className="text-muted-foreground text-sm font-medium tracking-tight border-l border-white/10 pl-4 py-2 hidden md:block animate-pulse"
          >
            Assembled with utmost precision. <br />Dedicated to Daksh's syllabus & aesthetic research.
          </motion.div>
        </div>

        {/* Panoramic Horizontal Video with responsive kinetic spring transform */}
        <motion.div
          style={{ scale: videoScale }}
          className="relative w-full aspect-[2.8/1] rounded-2xl overflow-hidden border border-white/10 bg-black mb-16 shadow-[0_25px_70px_-12px_rgba(0,0,0,0.98)] hover:border-white/20 transition-all duration-400"
          id="solution-panoramic-video-container"
        >
          <motion.video
            className="absolute inset-0 w-full h-full object-cover opacity-95 grayscale-[5%]"
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260325_125119_8e5ae31c-0021-4396-bc08-f7aebeb877a2.mp4"
            autoPlay
            loop
            muted
            playsInline
          />
          {/* Subtle light edge vignette gradients to ensure maximum video clarity */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/25 via-transparent to-black/25 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/30 pointer-events-none" />
        </motion.div>

        {/* 4-Column Feature Grid with staggered spring physics and custom reflective gloss */}
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-8" id="solution-feature-grid">
          {SOLUTION_FEATURES.map((feature, idx) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{
                type: "spring",
                stiffness: 60,
                damping: 18,
                delay: 0.1 * idx,
              }}
              whileHover={{
                y: -10,
                scale: 1.025,
                transition: { type: "spring", stiffness: 200, damping: 14 }
              }}
              className="group flex flex-col p-6 rounded-xl border border-white/5 bg-white/[0.012] reflective-card-glow cursor-pointer"
              id={`solution-feature-${feature.id}`}
            >
              {/* Decimal design element with glowing status node */}
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs text-muted-foreground/30 group-hover:text-foreground/50 transition-colors">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-white/10 group-hover:bg-white/80 group-hover:shadow-[0_0_8px_rgba(255,255,255,0.8)] transition-all duration-300" />
              </div>
              
              {/* Feature Title */}
              <h3 className="font-sans font-semibold text-base text-white mb-3 tracking-tight group-hover:text-white transition-colors">
                {feature.title}
              </h3>
              
              {/* Feature Description */}
              <p className="text-muted-foreground text-sm leading-relaxed group-hover:text-muted-foreground/90 transition-colors">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
