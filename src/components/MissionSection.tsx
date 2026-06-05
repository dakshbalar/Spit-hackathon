/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

interface WordProps {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  isHighlight?: boolean;
  key?: string | number;
}

function Word({ children, progress, range, isHighlight = false }: WordProps) {
  const opacity = useTransform(progress, range, [0.15, 1.0]);
  
  return (
    <motion.span
      style={{ opacity }}
      className={`inline-block mr-2 select-none transition-colors duration-200 ${
        isHighlight 
          ? "text-white font-semibold underline underline-offset-4 decoration-white/20" 
          : "text-slate-300"
      }`}
    >
      {children}
    </motion.span>
  );
}

export default function MissionSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progress of this specific section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const p1Text = "We are charting a course where clean syntax meets extreme design fidelity — where interactive interfaces find depth, Somaiya students find reach, and every BTech project becomes a masterclass in modern Tailwind.";
  const p2Text = "An educational showcase engineered by Daksh Balar at Somaiya, proving that pure monochrome architectures can gracefully balance intricate computer logic with beautiful user experiences.";

  const p1Words = p1Text.split(" ");
  const p2Words = p2Text.split(" ");

  // We map p1 to occupy the first half of scroll (0.2 to 0.5)
  // and p2 to occupy the second half of scroll (0.5 to 0.8)
  const p1Start = 0.25;
  const p1End = 0.5;
  const p2Start = 0.5;
  const p2End = 0.75;

  const isP1Highlight = (word: string) => {
    const clean = word.toLowerCase().replace(/[^a-z]/g, "");
    return ["clean", "meets", "fidelity", "somaiya", "tailwind"].includes(clean);
  };

  // Add scroll driven physics for the circular content window
  const frameScale = useTransform(scrollYProgress, [0, 0.45], [0.85, 1.05]);
  const frameRotate = useTransform(scrollYProgress, [0, 1], [-5, 15]);

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="relative bg-black text-foreground pt-0 pb-32 md:pb-44 px-6 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Dynamic ambient backlight */}
      <div className="absolute top-1/4 left-1/4 w-[700px] h-[700px] rounded-full bg-white/[0.012] blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto flex flex-col items-center w-full z-10 relative" id="mission-inner-container">
        {/* Large Centered Video and frame with kinetic rotation and spring-like scaling */}
        <motion.div 
          style={{ scale: frameScale, rotate: frameRotate }}
          className="relative w-full max-w-xl aspect-square mb-20 md:mb-24 rounded-full overflow-hidden border border-white/10 bg-black shadow-[0_0_100px_rgba(255,255,255,0.18)] hover:shadow-[0_0_140px_rgba(255,255,255,0.32)] transition-shadow duration-500"
          id="mission-video-frame"
        >
          {/* Subtle concentric orbital ring overlay for aesthetics */}
          <div className="absolute inset-0 border border-white/20 rounded-full scale-[0.85] pointer-events-none z-10 animate-[spin_120s_linear_infinite]" />
          <div className="absolute inset-0 border border-dashed border-white/10 rounded-full scale-[0.95] pointer-events-none z-10 animate-[spin_180s_sans_infinite]" />
          
          <video
            className="absolute inset-0 w-full h-full object-cover opacity-95 grayscale-[10%]"
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260325_132944_a0d124bb-eaa1-4082-aa30-2310efb42b4b.mp4"
            autoPlay
            loop
            muted
            playsInline
          />
          {/* Inside light vignetting to keep video crisp and highly visible */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/25 pointer-events-none" />
        </motion.div>

        {/* Text Area */}
        <div className="w-full text-center md:text-left space-y-10" id="mission-scroll-text-container">
          {/* Paragraph 1 */}
          <div 
            className="text-2xl md:text-4xl lg:text-5xl font-medium tracking-[-1px] leading-snug"
            id="mission-p1"
          >
            {p1Words.map((word, index) => {
              // Range computation for each word in paragraph 1
              const step = (p1End - p1Start) / p1Words.length;
              const start = p1Start + index * step;
              const end = start + step * 1.5; // slight overlap for smoothness
              
              return (
                <Word
                  key={`p1-word-${index}`}
                  progress={scrollYProgress}
                  range={[start, Math.min(end, p1End)]}
                  isHighlight={isP1Highlight(word)}
                >
                  {word}
                </Word>
              );
            })}
          </div>

          {/* Paragraph 2 */}
          <div 
            className="text-xl md:text-2xl lg:text-3xl font-medium leading-relaxed"
            id="mission-p2"
          >
            {p2Words.map((word, index) => {
              // Range computation for each word in paragraph 2
              const step = (p2End - p2Start) / p2Words.length;
              const start = p2Start + index * step;
              const end = start + step * 1.5; // slight overlap for smoothness
              
              return (
                <Word
                  key={`p2-word-${index}`}
                  progress={scrollYProgress}
                  range={[start, Math.min(end, p2End)]}
                >
                  {word}
                </Word>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
