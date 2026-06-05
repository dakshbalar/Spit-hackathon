/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer 
      className="bg-black text-foreground border-t border-white/5 py-12 px-8 md:px-28"
      id="footer"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left Side */}
        <div id="footer-copyright">
          <span className="text-muted-foreground text-xs md:text-sm tracking-tight font-normal">
            &copy; 2026 Mindloop. Engineered for excellence by Daksh A Balar.
          </span>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-6" id="footer-links">
          <a
            href="#privacy"
            className="text-muted-foreground text-xs md:text-sm hover:text-foreground hover:underline hover:underline-offset-4 transition-colors font-medium"
            id="privacy-link"
          >
            Privacy
          </a>
          <a
            href="#terms"
            className="text-muted-foreground text-xs md:text-sm hover:text-foreground hover:underline hover:underline-offset-4 transition-colors font-medium"
            id="terms-link"
          >
            Terms
          </a>
          <a
            href="mailto:daksh@mindloop.io"
            className="text-muted-foreground text-xs md:text-sm hover:text-foreground hover:underline hover:underline-offset-4 transition-colors font-medium"
            id="contact-link"
          >
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
