'use client';
import React from 'react';
import LiveSnowfall from './LiveSnowfall';
import PersistentNativityOverlay from './PersistentNativityOverlay';

export default function ChristmasEffect() {
  return (
    <div
      id="christmas-theme-overlay"
      aria-hidden="true"
      className="pointer-events-none select-none"
    >
      <LiveSnowfall />
      <PersistentNativityOverlay />
    </div>
  );
}
