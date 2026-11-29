'use client';
import React from 'react';

/**
 * PersistentNativityOverlay
 * -------------------------
 * Permanent, static viewport overlay attached to the browser screen.
 * Fixed to the bottom edge across all routes and throughout scrolling.
 * - position: fixed; left: 0; bottom: 0; width: 100%;
 * - pointer-events: none (zero interference with clicks, forms, links)
 * - Completely static, transparent, responsive
 */
export default function PersistentNativityOverlay() {
  return (
    <aside
      id="persistent-nativity-overlay"
      aria-hidden="true"
      className="fixed bottom-0 left-0 right-0 w-full pointer-events-none select-none z-[45] leading-none overflow-hidden"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/nativity-hero-bottom.png"
        alt=""
        className="w-full h-auto block max-h-[110px] sm:max-h-[140px] md:max-h-[180px] lg:max-h-[220px] xl:max-h-[250px] object-cover object-bottom"
        loading="eager"
      />
    </aside>
  );
}
