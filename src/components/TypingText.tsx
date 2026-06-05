/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "framer-motion";

interface TypingTextProps {
  text: string;
  className?: string;
  /** Delay before starting the typing animation (in seconds) */
  delay?: number;
  /** Speed coefficient for typing individual letters */
  speed?: number;
  once?: boolean;
}

export function TypingText({
  text,
  className = "",
  delay = 0,
  speed = 0.02,
  once = true,
}: TypingTextProps) {
  // Split words into characters to produce pristine typing precision
  const characters = Array.from(text);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: (customDelay = delay) => ({
      opacity: 1,
      transition: {
        staggerChildren: speed,
        delayChildren: customDelay,
      },
    }),
  };

  const letterVariants = {
    hidden: { 
      opacity: 0, 
      y: 8,
      filter: "blur(2px)"
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        type: "spring",
        stiffness: 140,
        damping: 14,
      },
    },
  };

  return (
    <motion.span
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-100px" }}
      custom={delay}
      className={`inline-block select-none ${className}`}
    >
      {characters.map((char, index) => (
        <motion.span
          key={`${char}-${index}`}
          variants={letterVariants}
          className="inline-block whitespace-pre"
        >
          {char}
        </motion.span>
      ))}
    </motion.span>
  );
}

interface StaggeredWordsProps {
  text: string;
  className?: string;
  delay?: number;
  once?: boolean;
}

export function StaggeredWords({
  text,
  className = "",
  delay = 0,
  once = true,
}: StaggeredWordsProps) {
  const words = text.split(" ");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.04,
        delayChildren: delay,
      },
    },
  };

  const wordVariants = {
    hidden: { 
      opacity: 0, 
      y: 12,
      scale: 0.98
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 90,
        damping: 14,
      },
    },
  };

  return (
    <motion.span
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-120px" }}
      className={`inline-block leading-normal ${className}`}
    >
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          variants={wordVariants}
          className="inline-block mr-[0.25em]"
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
}
