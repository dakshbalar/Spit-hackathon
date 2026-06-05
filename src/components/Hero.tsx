/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, CheckCircle2, ArrowRight } from "lucide-react";
import { StaggeredWords, TypingText } from "./TypingText";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 35 },
  animate: { opacity: 1, y: 0 },
  transition: { type: "spring", stiffness: 50, damping: 20, delay, ease: "easeOut" },
});

export default function Hero() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;

    setLoading(true);
    // Mimic extremely smooth high-craft premium server processing
    setTimeout(() => {
      setLoading(false);
      setIsSubscribed(true);
      setEmail("");
    }, 1200);
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black"
    >
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
        <video
          className="absolute top-1/2 left-1/2 min-w-full min-h-full -translate-x-1/2 -translate-y-1/2 object-cover opacity-90 brightness-[1.10] contrast-[1.05]"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260325_120549_0cd82c36-56b3-4dd9-b190-069cfc3a623f.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        {/* Soft elegant gradient covers to keep the floating island crisp and beautiful while protecting top text contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/30 to-black/85 pointer-events-none" />
      </div>

      {/* Floating Kinetic Ambient Glowing Orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
        {/* Top Right Ambient Glow */}
        <motion.div
          animate={{
            x: [0, 40, -20, 0],
            y: [0, -30, 40, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-[15%] right-[10%] w-[450px] h-[450px] rounded-full bg-white/[0.015] blur-[150px]"
        />
        {/* Bottom Left Ambient Glow */}
        <motion.div
          animate={{
            x: [0, -50, 30, 0],
            y: [0, 40, -30, 0],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute bottom-[10%] left-[5%] w-[500px] h-[500px] rounded-full bg-white/[0.02] blur-[160px]"
        />
      </div>

      {/* Mouse Tracked Interactive Spotlight Glow */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.28 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute pointer-events-none z-10 rounded-full blur-[100px] hidden md:block"
            style={{
              width: "360px",
              height: "360px",
              background: "radial-gradient(circle, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0) 70%)",
              left: mousePos.x - 180,
              top: mousePos.y - 180,
            }}
          />
        )}
      </AnimatePresence>

      {/* Content Container */}
      <div className="relative z-20 w-full max-w-5xl mx-auto px-6 text-center pt-28 md:pt-32 flex flex-col items-center flex-grow justify-center pb-24">
        {/* Avatar stack */}
        <motion.div
          {...fadeUp(0.1)}
          className="flex items-center gap-2 mb-6 bg-white/[0.04] backdrop-blur-md border border-white/10 rounded-full px-4 py-1.5 shadow-[0_0_15px_rgba(255,255,255,0.03)] hover:border-white/20 transition-all duration-300 pointer-events-auto"
          id="avatar-row-container"
        >
          <span className="bg-white text-black font-mono text-[10px] font-bold px-1.5 py-0.5 rounded uppercase shadow-[0_1px_5px_rgba(255,255,255,0.2)]">
            New
          </span>
          <span className="text-white text-xs md:text-sm font-medium tracking-tight">
            7,000+ people already subscribed
          </span>
        </motion.div>

        {/* Heading */}
        <h1
          className="font-sans font-medium text-5xl md:text-7xl lg:text-8xl tracking-[-1.5px] leading-[1.05] text-foreground mb-6 max-w-4xl drop-shadow-[0_4px_20px_rgba(0,0,0,0.98)] cursor-default select-none"
          id="hero-heading"
        >
          Get <span className="font-serif italic font-normal text-white drop-shadow-[0_0_35px_rgba(255,255,255,0.18)]"><StaggeredWords text="Animated" delay={0.25} /></span> <StaggeredWords text="Details with Clarity." delay={0.35} />
        </h1>

        {/* Subtitle */}
        <p
          className="text-base md:text-lg lg:text-xl font-normal leading-relaxed text-slate-200 tracking-tight max-w-2xl mb-12 drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)] min-h-[3.6rem] md:min-h-[2.5rem]"
          style={{ color: "hsl(var(--hero-subtitle))" }}
          id="hero-subtitle-text"
        >
          <TypingText text="Join our feed for meaningful updates, news around technology, and a shared journey toward depth and direction." delay={0.65} speed={0.012} />
        </p>

        {/* Subscription Form / Status */}
        <motion.div
          {...fadeUp(0.55)}
          className="w-full max-w-md"
          id="hero-subscription-area"
        >
          <AnimatePresence mode="wait">
            {!isSubscribed ? (
              <motion.form
                key="subscription-form"
                onSubmit={handleSubmit}
                className="liquid-glass rounded-full p-1.5 flex items-center shadow-2xl border border-white/10 glow-pulse"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                id="hero-form"
              >
                <div className="pl-4 flex items-center text-muted-foreground mr-1 flex-grow">
                  <Mail size={18} className="text-muted-foreground/60 shrink-0" />
                  <input
                    type="email"
                    required
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-transparent border-none outline-none text-foreground text-sm px-3 py-2 w-full placeholder-muted-foreground focus:ring-0 focus:outline-none"
                    disabled={loading}
                    id="email-input"
                  />
                </div>
                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="bg-foreground text-background text-xs tracking-wider font-bold rounded-full px-7 py-3 transition-colors hover:bg-neutral-200 shrink-0 select-none cursor-pointer flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(255,255,255,0.4)]"
                  id="submit-subscribe-btn"
                >
                  {loading ? (
                    <div className="w-4 h-4 border-2 border-background/20 border-t-background rounded-full animate-spin" />
                  ) : (
                    <>
                      SUBSCRIBE
                      <ArrowRight size={13} className="stroke-[2.5]" />
                    </>
                  )}
                </motion.button>
              </motion.form>
            ) : (
              <motion.div
                key="subscription-success"
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="liquid-glass rounded-full p-4 flex items-center justify-center gap-3 border border-white/20 shadow-[0_0_30px_rgba(255,255,255,0.15)]"
                id="subscription-success-box"
              >
                <CheckCircle2 className="text-white shrink-0 shadow-sm" size={20} />
                <span className="text-foreground text-sm font-medium tracking-tight">
                  You are bound to the loop. Check your inbox.
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Bottom indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.5, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-6 flex flex-col items-center gap-1.5 pointer-events-none"
        >
          <span className="text-[10px] tracking-[4px] font-medium text-muted-foreground uppercase">scroll</span>
          <div className="w-[1px] h-6 bg-muted-foreground/30 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1/2 bg-foreground animate-[shimmer_1.5s_infinite_ease-in-out]" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
