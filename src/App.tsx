/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SearchSection from "./components/SearchSection";
import MissionSection from "./components/MissionSection";
import SolutionSection from "./components/SolutionSection";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      className="relative bg-black text-foreground antialiased min-h-screen selection:bg-white selection:text-black overflow-x-hidden"
      id="app-root-container"
    >
      {/* Global Cinematic Grid & Ambient Constellation Backdrop Layer */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute inset-0 matrix-grid opacity-60" />
        <div className="absolute inset-0 star-pattern opacity-40 animate-[pulse_10s_infinite_alternate]" />
        
        {/* Giant glowing mesh vignettes */}
        <div className="absolute top-[20%] left-[-10%] w-[80vw] h-[80vw] rounded-full bg-white/[0.012] blur-[140px]" />
        <div className="absolute top-[55%] right-[-10%] w-[80vw] h-[80vw] rounded-full bg-white/[0.008] blur-[160px]" />
        <div className="absolute bottom-0 left-[20%] w-[60vw] h-[60vw] rounded-full bg-white/[0.015] blur-[150px]" />
      </div>

      {/* Main visual sections */}
      <main className="relative z-10">
        <Hero />
        <SearchSection />
        <MissionSection />
        <SolutionSection />
        <CTASection />
      </main>

      {/* Undersigned standard footer */}
      <Footer />
    </motion.div>
  );
}
