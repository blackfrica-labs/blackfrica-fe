"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Globe } from "lucide-react";

const svg = (path: React.ReactNode) => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden>
    {path}
  </svg>
);

const socialLinks: { name: string; href: string; icon: React.ReactNode }[] = [
  {
    name: "X (Twitter)",
    href: "https://x.com/BLACKfrica_",
    icon: svg(
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />,
    ),
  },
  {
    name: "YouTube",
    href: "https://youtube.com/@officialblackfrica?si=_rG3-GnicvZuYZy5",
    icon: svg(
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />,
    ),
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/share/1dNtkEQaL1/",
    icon: svg(
      <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.413c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.971H15.83c-1.491 0-1.956.931-1.956 1.886v2.264h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073Z" />,
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/officialblackfrica?knvt=azUyejlmN3N3b2Jk",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@officialblackfrica?_r=1&_t=ZS-9BoTaKTp3eU",
    icon: svg(
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07Z" />,
    ),
  },
  {
    name: "Official website",
    href: "https://www.blackfrica.xyz",
    icon: <Globe className="w-4 h-4" />,
  },
];

export const Footer = () => {
  return (
    <footer className="bg-bg-secondary text-text-primary border-t border-border-primary transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand Col */}
          <div className="md:col-span-1 space-y-4">
            <Link href="/" className="flex items-center group">
              <div className="relative w-36 h-10 overflow-hidden">
                {/* Light Mode Logo */}
                <Image
                  src="/assets/Blackfrica-logo-light.png"
                  alt="BLACKfrica Logo"
                  fill
                  sizes="150px"
                  className="object-contain block dark:hidden group-hover:scale-105 transition-transform duration-300"
                />
                {/* Dark Mode Logo */}
                <Image
                  src="/assets/Blackfrica-logo-dark.png"
                  alt="BLACKfrica Logo"
                  fill
                  sizes="150px"
                  className="object-contain hidden dark:block group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            </Link>
            <p className="text-xs text-text-secondary leading-relaxed">
              A digital home for African fashion, modelling, art and
              storytelling. Built by Africans, for Africans, with Africans.
            </p>
            <div className="flex flex-wrap items-center gap-3 text-text-secondary pt-2">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-bg-tertiary hover:text-brand-gold hover:bg-card-bg transition-colors"
                  title={link.name}
                  aria-label={link.name}
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-brand-gold mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-text-secondary">
              <li>
                <Link
                  href="/december-challenge"
                  className="hover:text-brand-gold transition-colors"
                >
                  December Challenge
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-brand-gold transition-colors"
                >
                  About Us
                </Link>
              </li>
            </ul>
          </div>


          {/* Newsletter */}
          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-brand-gold mb-4">
              Join the community
            </h4>
            <p className="text-xs text-text-secondary mb-4">
              Subscribe for new collections, creator stories, challenges and
              community updates.
            </p>
            <div className="flex items-center">
              <input
                type="email"
                placeholder="Enter email address..."
                className="w-full px-3 py-2.5 rounded-l-xl bg-card-bg border border-border-primary text-xs text-text-primary placeholder-text-muted focus:outline-none"
              />
              <button className="px-4 py-2.5 rounded-r-xl bg-brand-gold hover:bg-brand-gold-hover text-black font-bold text-xs transition-colors whitespace-nowrap">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border-primary flex flex-col sm:flex-row items-center justify-between text-xs text-text-muted gap-4">
          <p>
            © {new Date().getFullYear()} BLACKfrica Platform. All rights
            reserved.
          </p>
          <div className="flex items-center gap-6 font-mono text-[11px]">
            <span>By Africans, for Africans, with Africans.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
