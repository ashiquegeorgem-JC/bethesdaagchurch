'use client';
import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function HeroSection() {
  return (
    <section className="relative min-h-[calc(100svh-104px)] lg:min-h-[calc(100svh-108px)] flex items-center justify-center overflow-hidden bg-[#DCECF9] text-[#081F44] py-12 sm:py-16 lg:py-20">
      {/* Full-Bleed 2027 "A Year of Overflow" Scenic Background */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/overflow-2027-hero-bg.jpg"
          alt="2027 A Year of Overflow — Pouring water and radiant heavenly doorway"
          className="w-full h-full object-cover object-center"
          loading="eager"
        />
        {/* Gentle readability veil on smaller screens only; keeps desktop bright like design */}
        <div
          className="absolute inset-0 md:hidden"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(247,251,255,0.72) 0%, rgba(235,245,253,0.45) 60%, rgba(220,236,249,0.2) 100%)',
          }}
        />
      </div>

      {/* Hero Center Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center flex flex-col items-center">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4"
        >
          <span className="w-8 sm:w-14 h-px bg-[#C79B42]" />
          <span className="text-[11px] sm:text-xs font-bold tracking-[0.28em] uppercase text-[#9E7324]">
            BETHESDA AG CHURCH
          </span>
          <span className="w-8 sm:w-14 h-px bg-[#C79B42]" />
        </motion.div>

        {/* Main 2027 A Year of OVERFLOW Lockup */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08 }}
          className="w-full max-w-[700px] mx-auto select-none"
        >
          {/* Line 1: 2027 A Year of */}
          <div className="flex items-baseline justify-center gap-2 sm:gap-3.5 leading-none -mb-2 sm:-mb-4">
            <span
              className="font-display italic font-bold lining-nums text-[2.75rem] sm:text-[4.25rem] md:text-[5rem] lg:text-[5.5rem] text-[#123564] tracking-tight drop-shadow-[0_1px_12px_rgba(255,255,255,0.65)]"
              style={{ fontVariantNumeric: 'lining-nums' }}
            >
              2027
            </span>
            <span className="font-display italic font-semibold text-[1.65rem] sm:text-[2.5rem] md:text-[3rem] lg:text-[3.35rem] text-[#123564] tracking-tight drop-shadow-[0_1px_12px_rgba(255,255,255,0.65)]">
              A Year of
            </span>
          </div>

          {/* Line 2: OVERFLOW */}
          <h1 className="font-display font-bold uppercase text-[3.1rem] sm:text-[4.85rem] md:text-[6.25rem] lg:text-[7rem] leading-[0.9] tracking-[-0.02em] text-[#123564] drop-shadow-[0_2px_18px_rgba(255,255,255,0.8)]">
            OVERFLOW
          </h1>

          {/* Flowing Golden Wave Swoosh + Ps 23:5 */}
          <div className="relative w-[92%] sm:w-[94%] mx-auto -mt-1 sm:-mt-2">
            <svg
              viewBox="0 0 800 58"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-auto overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="overflowGoldWave" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#B88424" />
                  <stop offset="28%" stopColor="#E4BE63" />
                  <stop offset="52%" stopColor="#F1D583" />
                  <stop offset="76%" stopColor="#C99733" />
                  <stop offset="100%" stopColor="#E5C068" />
                </linearGradient>
              </defs>
              <path
                d="M12 46 C125 6, 250 4, 372 30 C488 54, 608 14, 788 40 C622 26, 496 66, 364 40 C244 16, 128 18, 12 46 Z"
                fill="url(#overflowGoldWave)"
              />
            </svg>
            <span
              className="block text-right pr-[5%] sm:pr-[8%] -mt-3 sm:-mt-4 font-display italic font-bold lining-nums text-lg sm:text-2xl md:text-[1.75rem] text-[#123564] tracking-tight drop-shadow-[0_1px_10px_rgba(255,255,255,0.85)]"
              style={{ fontVariantNumeric: 'lining-nums' }}
            >
              Ps 23:5
            </span>
          </div>
        </motion.div>

        {/* Theme Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.18 }}
          className="mt-2 sm:mt-3 mb-4 sm:mb-5 font-display italic font-bold text-[#123564] drop-shadow-[0_1px_12px_rgba(255,255,255,0.85)]"
        >
          <p className="text-[1.2rem] sm:text-[1.55rem] md:text-[1.8rem] leading-[1.2]">
            Walking in God&rsquo;s
          </p>
          <p className="text-[1.2rem] sm:text-[1.6rem] md:text-[1.85rem] leading-[1.25]">
            Abundant Grace, Daily Renewal, Open Heavens
          </p>
        </motion.div>

        {/* Supporting Text */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.26 }}
          className="text-sm sm:text-base md:text-[1.0625rem] text-[#2E4E78] max-w-xl mx-auto mb-7 sm:mb-8 leading-relaxed font-normal drop-shadow-[0_1px_8px_rgba(255,255,255,0.85)]"
        >
          A community of faith in Bengaluru, growing together through worship, the Word, prayer, and
          fellowship.
        </motion.p>

        {/* Pill CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.34 }}
          className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4"
        >
          <Link
            href="/visit"
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-gradient-to-b from-[#DFB864] to-[#C89B42] hover:from-[#E5C272] hover:to-[#BA8E36] text-[#123564] text-sm sm:text-[0.9375rem] font-bold tracking-wider uppercase shadow-[0_8px_24px_rgba(140,101,28,0.25)] hover:shadow-[0_10px_28px_rgba(140,101,28,0.35)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300"
          >
            PLAN YOUR VISIT
          </Link>
          <a
            href="https://www.youtube.com/@Bethesda_AG"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-white/90 hover:bg-white border-2 border-[#D1A34A] text-[#9E7324] hover:text-[#7D5815] text-sm sm:text-[0.9375rem] font-bold tracking-wider uppercase shadow-[0_6px_20px_rgba(8,31,68,0.08)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300"
          >
            <svg className="w-5 h-5 fill-[#FF0000] shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
            WATCH ON YOUTUBE
          </a>
        </motion.div>
      </div>
    </section>
  );
}
