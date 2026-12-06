'use client';
import React from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { EVENTS } from '@/lib/mock-data';

export function AnnouncementBar() {
  const { showAnnouncement, dismissAnnouncement } = useApp();

  const sortedEvents = [...EVENTS].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );
  const nextEvent = sortedEvents[0] || null;

  // If there are no upcoming events or if dismissed, do not show any notification
  if (!showAnnouncement || !nextEvent) return null;

  return (
    <div className="bg-cream dark:bg-charcoal text-charcoal dark:text-ivory py-2.5 px-4 relative border-b border-sand/60 text-xs font-medium tracking-wide">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 mx-auto sm:mx-0">
          <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
          <span>{nextEvent.title} — {nextEvent.date}</span>
          <Link
            href={`/events/${nextEvent.slug}`}
            className="text-gold-dark dark:text-gold underline underline-offset-4 hover:text-gold transition-colors font-semibold ml-1"
          >
            View Details →
          </Link>
        </div>
        <button
          onClick={dismissAnnouncement}
          className="text-muted-text hover:text-charcoal dark:hover:text-ivory p-1 transition-colors shrink-0 hidden sm:block"
          aria-label="Dismiss announcement"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
}
