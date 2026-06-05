/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState, FormEvent } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Sparkles, Check } from "lucide-react";
import Hls from "hls.js";
import { StaggeredWords, TypingText } from "./TypingText";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-120px" },
  transition: { type: "spring", stiffness: 60, damping: 18, delay, ease: "easeOut" },
});

export default function CTASection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [emailOpen, setEmailOpen] = useState(false);
  const [emailInput, setEmailInput] = useState("");
  const [subCompleted, setSubCompleted] = useState(false);
  const [btnLoading, setBtnLoading] = useState(false);

  // Link scrollProgress of footer CTA
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  // Calculate high-fidelity parallax scale and slight rotation mapping
  const videoScale = useTransform(scrollYProgress, [0, 0.65], [1.0, 1.15]);
  const logoRotate = useTransform(scrollYProgress, [0, 1], [0, 240]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const sourceUrl = "https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8";
    let hls: Hls | null = null;

    if (Hls.isSupported()) {
      hls = new Hls({
        maxMaxBufferLength: 10,
        enableWorker: true,
        lowLatencyMode: true,
      });
      hls.loadSource(sourceUrl);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch((err) => {
          console.log("HLS auto-play blocked or error: ", err);
        });
      });
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      // Native Apple HLS (Safari)
      video.src = sourceUrl;
      video.addEventListener("loadedmetadata", () => {
        video.play().catch((err) => {
          console.log("Safari auto-play blocked or error: ", err);
        });
      });
    }

    return () => {
      if (hls) {
        hls.destroy();
      }
    };
  }, []);

  const handleCTARedirect = () => {
    const heroInput = document.getElementById("email-input");
    if (heroInput) {
      heroInput.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => {
        heroInput.focus();
      }, 800);
    } else {
      // Fallback: Toggle local quick subscription form
      setEmailOpen(true);
    }
  };

  const handleLocalSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!emailInput || !emailInput.includes("@")) return;

    setBtnLoading(true);
    setTimeout(() => {
      setBtnLoading(false);
      setSubCompleted(true);
      setEmailInput("");
    }, 1000);
  };

  return (
    <section
      ref={sectionRef}
      id="philosophy-cta"
      className="relative bg-black py-32 md:py-44 border-t border-border/30 overflow-hidden min-h-[600px] flex items-center justify-center px-6"
    >
      {/* Background HLS Video with scroll scaling */}
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none overflow-hidden">
        <motion.video
          ref={videoRef}
          style={{ scale: videoScale }}
          className="w-full h-full object-cover opacity-60 grayscale-[10%]"
          loop
          muted
          playsInline
        />
        {/* Subtle, clearer overlays to ensure excellent design legibility while video remains highly crisp */}
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute top-0 left-0 right-0 h-48 bg-gradient-to-b from-black via-black/15 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-black via-black/15 to-transparent" />
      </div>

      {/* Floating Ambient Halo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] rounded-full bg-white/[0.01] blur-[150px] pointer-events-none" />

      {/* Content Container */}
      <div className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center">
        {/* Concentric Circles Logo with dynamic scroll spin and accent shadow glow */}
        <motion.div
          style={{ rotate: logoRotate }}
          className="relative w-11 h-11 rounded-full border-2 border-white/60 flex items-center justify-center mb-8 shadow-[0_0_20px_rgba(255,255,255,0.15)] bg-black/40 cursor-default"
          id="cta-logo"
        >
          <div className="w-5 h-5 rounded-full border border-white/60" />
        </motion.div>

        {/* Heading */}
        <h2
          className="font-sans font-medium text-4xl md:text-6xl tracking-tight text-white mb-6 leading-tight drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)] font-sans"
          id="cta-heading"
        >
          <StaggeredWords text="Start Your" delay={0.25} /> <span className="font-serif italic font-normal text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.18)]"><StaggeredWords text="Journey" delay={0.4} /></span>
        </h2>

        {/* Subtitle */}
        <p
          className="text-muted-foreground text-sm md:text-base max-w-xl mb-10 leading-relaxed font-normal tracking-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] min-h-[3.5rem]"
          id="cta-subtitle"
        >
          <TypingText text="Step into a streamlined space of intelligence, craft, and clarity. Join thousands who shape their perspectives through the Mindloop frequency." delay={0.6} speed={0.01} />
        </p>

        {/* Action Button cluster */}
        <motion.div
          {...fadeUp(0.55)}
          className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center max-w-md mb-8"
          id="cta-button-container"
        >
          {!emailOpen ? (
            <>
              {/* Subscribe button redirects seamlessly to top email focus */}
              <motion.button
                onClick={handleCTARedirect}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="w-full sm:w-auto bg-foreground text-background font-bold text-sm rounded-lg px-8 py-3.5 hover:bg-neutral-200 transition-colors select-none cursor-pointer flex items-center justify-center gap-2 shadow-lg glow-btn"
                id="cta-sub-now-btn"
              >
                <span>Subscribe Now</span>
                <Sparkles size={14} className="stroke-[2.5]" />
              </motion.button>

              <motion.button
                onClick={() => setEmailOpen(true)}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="w-full sm:w-auto liquid-glass font-semibold text-sm rounded-lg px-8 py-3.5 hover:bg-white/[0.04] transition-colors border border-white/20 text-white select-none cursor-pointer flex items-center justify-center gap-2 shadow-sm"
                id="cta-write-btn"
              >
                <span>Start Writing</span>
                <ArrowUpRight size={14} />
              </motion.button>
            </>
          ) : (
            <div className="w-full" id="cta-inline-form-container">
              <AnimatePresence mode="wait">
                {!subCompleted ? (
                  <motion.form
                    onSubmit={handleLocalSubmit}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="liquid-glass rounded-xl p-1.5 flex items-center border border-white/15 w-full shadow-2xl glow-pulse"
                    id="cta-inline-form"
                  >
                    <input
                      type="email"
                      required
                      placeholder="Enter your email"
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      className="bg-transparent border-none outline-none text-foreground text-sm px-4 py-2 w-full placeholder-muted-foreground focus:ring-0 focus:outline-none"
                      disabled={btnLoading}
                      id="cta-email-input"
                    />
                    <button
                      type="submit"
                      disabled={btnLoading}
                      className="bg-foreground text-background text-xs tracking-wider font-bold rounded-lg px-5 py-2.5 hover:bg-neutral-200 transition-colors shrink-0 cursor-pointer flex items-center justify-center gap-1.5 shadow-md"
                      id="cta-inline-submit-btn"
                    >
                      {btnLoading ? (
                        <div className="w-3 h-3 border-2 border-background/25 border-t-background rounded-full animate-spin" />
                      ) : (
                        "JOIN"
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="liquid-glass rounded-xl p-4 flex items-center justify-center gap-2.5 border border-white/20 text-white text-sm font-medium w-full shadow-[0_0_30px_rgba(255,255,255,0.15)]"
                    id="cta-inline-success"
                  >
                    <Check size={16} className="text-white shrink-0 stroke-[2.5]" />
                    <span>Welcome. Check your inbox to begin.</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </motion.div>

        {/* Showcase presentation signature */}
        <motion.div
          {...fadeUp(0.7)}
          className="mt-12 text-center text-xs text-muted-foreground/80 font-mono tracking-tight"
          id="cta-showcase-signature"
        >
          <p>
            Featherlight Tailwind Showcase • Curated by{" "}
            <span className="text-white underline decoration-dashed decoration-white/20">Daksh A Balar</span>
          </p>
          <p className="mt-1 text-[10px] text-muted-foreground/60 uppercase">
            SY IT BTech • K J Somaiya Institute of Technology
          </p>
        </motion.div>
      </div>
    </section>
  );
}
