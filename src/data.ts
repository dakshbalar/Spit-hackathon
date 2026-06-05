/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { NavLink, PlatformCard, FeatureCard } from "./types";

export const NAV_LINKS: NavLink[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "how-it-works", label: "How It Works", href: "#how-it-works" },
  { id: "philosophy", label: "Philosophy", href: "#philosophy" },
  { id: "use-cases", label: "Use Cases", href: "#use-cases" },
];

export const PLATFORM_CARDS: PlatformCard[] = [
  {
    id: "chatgpt",
    name: "ChatGPT",
    iconUrl: "/icon-chatgpt.png",
    description: "Use structured context to deliver accurate answers users trust and rely on."
  },
  {
    id: "perplexity",
    name: "Perplexity",
    iconUrl: "/icon-perplexity.png",
    description: "Surfaces credible, well-structured sources and prioritizes clear, authoritative explanations."
  },
  {
    id: "google-ai",
    name: "Google AI",
    iconUrl: "/icon-google.png",
    description: "Highlights content that dynamic search indexes cite, prioritizing comprehensiveness and direct usefulness."
  }
];

export const SOLUTION_FEATURES: FeatureCard[] = [
  {
    id: "curated-feed",
    title: "Curated Feed",
    description: "An algorithm-free timeline designed for clarity. Get insights delivered in their raw, native format direct to your device."
  },
  {
    id: "writer-tools",
    title: "Writer Tools",
    description: "A distraction-free typography editor optimized for markdown. Publish with a single click across all RSS and newsletter channels."
  },
  {
    id: "community",
    title: "Community",
    description: "A private, token-gated dialogue space. Connect directly with peer writers, researchers, and highly engaged readers."
  },
  {
    id: "distribution",
    title: "Distribution",
    description: "Decentralized dissemination channels. Your audience is yours to keep, with complete data portability and zero platform lock-in."
  }
];
