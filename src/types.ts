/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface NavLink {
  id: string;
  label: string;
  href: string;
}

export interface SocialLink {
  id: string;
  platform: string;
  icon: string;
  href: string;
}

export interface PlatformCard {
  id: string;
  name: string;
  iconUrl: string;
  description: string;
}

export interface FeatureCard {
  id: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  avatar: string;
}
