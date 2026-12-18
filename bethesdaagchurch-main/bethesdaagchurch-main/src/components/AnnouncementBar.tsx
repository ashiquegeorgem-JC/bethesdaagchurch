'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import {
  formatEventDateLabel,
  getLocalTodayIso,
  getNextNotificationEvent,
} from '@/lib/mock-data';

export function AnnouncementBar() {
  const { showAnnouncement, dismissAnnouncement } = useApp();
  const [todayIso, setTodayIso] = useState<string>(() => getLocalTodayIso());

  useEffect(() => {
    const syncDate = () => setTodayIso(getLocalTodayIso());
    syncDate();
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') syncDate();
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  const nextEvent = getNextNotificationEvent(todayIso);

  // If there are no upcoming events or if dismissed, do not show any notification
  if (!showAnnouncement || !nextEvent) return null;

  return (
    <div className="bg-cream text-charcoal py-2.5 px-4 relative border-b border-sand/60 text-xs font-medium tracking-wide">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2 gap-y-0.5 mx-auto sm:mx-0 text-center sm:text-left leading-relaxed">
          <span className="w-2 h-2 rounded-full bg-gold animate-pulse shrink-0" />
          <span>
            {nextEvent.title} — {formatEventDateLabel(nextEvent, 'short')}
          </span>
          <Link
            href={`/events/${nextEvent.slug}`}
            className="text-gold-dark underline underline-offset-4 hover:text-gold transition-colors font-semibold ml-1 whitespace-nowrap"
          >
            View Details →
          </Link>
        </div>
        <button
          onClick={dismissAnnouncement}
          className="text-muted-text hover:text-charcoal p-1 transition-colors shrink-0"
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
