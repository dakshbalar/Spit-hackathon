/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Instagram, Linkedin, Twitter, Menu, X } from "lucide-react";
import { NAV_LINKS } from "../data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-8 md:px-28 py-4 ${
          scrolled ? "bg-black/80 backdrop-blur-md border-b border-white/5 py-3" : "bg-transparent"
        }`}
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        id="navbar"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group shrink-0" id="nav-logo">
            <div className="relative w-7 h-7 rounded-full border-2 border-foreground/60 flex items-center justify-center transition-colors group-hover:border-foreground">
              <div className="w-3 h-3 rounded-full border border-foreground/60 group-hover:border-foreground" />
            </div>
            <div className="flex flex-col items-start leading-none">
              <span className="font-sans font-bold text-lg md:text-xl tracking-tight text-foreground">
                Mindloop
              </span>
              <span className="text-[9px] font-mono tracking-wider text-muted-foreground mt-0.5 uppercase hidden sm:inline">
                by Daksh A Balar
              </span>
            </div>
          </a>

          {/* Designer badge */}
          <div className="hidden lg:flex items-center gap-2 bg-white/[0.03] border border-white/10 px-3 py-1 rounded-full text-[10px] font-mono tracking-tight text-slate-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse inline-block"></span>
            <span>SY IT BTech • KJ Somaiya Institute of Technology</span>
          </div>

          {/* Center Links (Desktop) */}
          <div className="hidden md:flex items-center gap-4 text-sm font-medium" id="nav-desktop-links">
            {NAV_LINKS.map((link, idx) => (
              <div key={link.id} className="flex items-center">
                <a
                  href={link.href}
                  className="text-muted-foreground hover:text-foreground hover:underline hover:underline-offset-4 transition-colors"
                >
                  {link.label}
                </a>
                {idx < NAV_LINKS.length - 1 && (
                  <span className="mx-3 text-[10px] text-muted-foreground/40 font-bold">•</span>
                )}
              </div>
            ))}
          </div>

          {/* Right Socials & Mobile Toggle */}
          <div className="flex items-center gap-3">
            {/* Social Icons (Desktop) */}
            <div className="hidden md:flex items-center gap-3" id="nav-socials">
              <motion.a
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="liquid-glass w-10 h-10 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground"
                id="social-instagram"
              >
                <Instagram size={18} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="liquid-glass w-10 h-10 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground"
                id="social-linkedin"
              >
                <Linkedin size={18} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="liquid-glass w-10 h-10 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground"
                id="social-twitter"
              >
                <Twitter size={18} />
              </motion.a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden liquid-glass w-10 h-10 rounded-full flex items-center justify-center text-foreground cursor-pointer"
              id="mobile-menu-btn"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-16 left-0 right-0 z-40 bg-black/95 backdrop-blur-lg border-b border-white/10 md:hidden overflow-hidden"
            id="mobile-drawer"
          >
            <div className="px-8 py-6 flex flex-col gap-5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-muted-foreground hover:text-foreground text-lg py-1 border-b border-white/5 font-medium transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="flex items-center gap-4 pt-4">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-muted-foreground hover:text-foreground"
                >
                  <Instagram size={20} />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-muted-foreground hover:text-foreground"
                >
                  <Linkedin size={20} />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-muted-foreground hover:text-foreground"
                >
                  <Twitter size={20} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
