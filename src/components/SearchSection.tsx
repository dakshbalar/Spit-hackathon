/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "framer-motion";
import { PLATFORM_CARDS } from "../data";
import { StaggeredWords, TypingText } from "./TypingText";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 35 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-120px" },
  transition: { type: "spring", stiffness: 60, damping: 18, delay, ease: "easeOut" },
});

export default function SearchSection() {
  return (
    <section
      id="philosophy"
      className="relative bg-black text-foreground pt-52 md:pt-64 pb-12 md:pb-16 px-6 overflow-hidden"
    >
      {/* Background Soft Spotlight Element */}
      <div className="absolute top-[45%] left-1/2 -translate-x-1/2 w-[850px] h-[350px] rounded-full bg-white/[0.012] blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto z-10 relative" id="search-section-container">
        {/* Header Block */}
        <div className="text-center mb-24">
          <h2
            className="font-sans font-medium text-4xl md:text-7xl lg:text-8xl tracking-[-2px] leading-[1.1] text-foreground mb-6"
            id="search-section-heading"
          >
            <StaggeredWords text="Search has" delay={0.1} /> <span className="font-serif italic font-normal text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.15)]"><StaggeredWords text="changed." delay={0.25} /></span> <StaggeredWords text="Have you?" delay={0.35} />
          </h2>
          <p
            className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto font-normal leading-relaxed tracking-tight min-h-[5rem]"
            id="search-section-subtitle"
          >
            <TypingText text="Algorithmic indexes and raw search keywords are giving way to contextual reasoning engines. Learn how to navigate information in an age of synthesizers and semantic retrieval." delay={0.5} speed={0.01} />
          </p>
        </div>

        {/* Platform Cards Grid */}
        <div className="grid md:grid-cols-3 gap-12 md:gap-8 mb-20" id="platform-grid">
          {PLATFORM_CARDS.map((platform, idx) => (
            <motion.div
              key={platform.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{
                type: "spring",
                stiffness: 70,
                damping: 20,
                delay: 0.12 * idx,
              }}
              whileHover={{
                y: -12,
                scale: 1.02,
                transition: { type: "spring", stiffness: 200, damping: 15 }
              }}
              className="group flex flex-col items-center text-center p-8 rounded-2xl border border-white/5 bg-white/[0.012] reflective-card-glow cursor-pointer"
              id={`platform-card-${platform.id}`}
            >
              {/* Centered Image Container */}
              <div className="relative w-48 h-48 md:w-52 md:h-52 mb-8 flex items-center justify-center rounded-2xl bg-black border border-white/5 overflow-hidden group-hover:border-white/25 transition-all duration-350 shadow-[inset_0_2px_10px_rgba(255,255,255,0.03)]">
                {/* Subtle backlight */}
                <div className="absolute inset-0 bg-white/[0.01] group-hover:bg-white/[0.04] transition-colors" />
                {/* Glowing inner shadow overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                <img
                  src={platform.iconUrl}
                  alt={`${platform.name} icon`}
                  className="w-24 h-24 object-contain rounded-xl select-none referrer-no-refer group-hover:scale-110 transition-transform duration-500 filter drop-shadow-[0_5px_15px_rgba(255,255,255,0.1)]"
                  referrerPolicy="no-referrer"
                  id={`platform-icon-${platform.id}`}
                />
              </div>

              {/* Platform Title */}
              <h3 className="font-sans font-semibold text-lg text-white mb-3 tracking-tight group-hover:text-white transition-colors">
                {platform.name}
              </h3>

              {/* Platform Description */}
              <p className="text-muted-foreground text-sm leading-relaxed max-w-xs group-hover:text-muted-foreground/90 transition-colors">
                {platform.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Tagline */}
        <motion.div
          {...fadeUp(0.85)}
          className="text-center pt-8 border-t border-white/5"
          id="tagline-container"
        >
          <span className="text-muted-foreground text-xs md:text-sm font-medium tracking-wide">
            Add this masterpiece to your catalog —{" "}
            <span className="text-foreground tracking-tight underline underline-offset-4 decoration-white/20">designed entirely by Daksh.</span>
          </span>
        </motion.div>
      </div>
    </section>
  );
}
