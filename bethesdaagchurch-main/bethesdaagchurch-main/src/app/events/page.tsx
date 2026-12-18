'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/Button';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import {
  EventItem,
  IMAGES,
  formatEventDateLabel,
  getLocalTodayIso,
  getNextNotificationEvent,
  getPartitionedEvents,
} from '@/lib/mock-data';
import AppImage from '@/components/ui/AppImage';
import { SearchOverlay } from '@/components/ui/SearchOverlay';
import { ToastContainer } from '@/components/ui/Toast';
import { Modal } from '@/components/ui/Modal';
import { AIChat } from '@/components/AIChat';

function EventCard({ event, isPast = false }: { event: EventItem; isPast?: boolean }) {
  return (
    <div
      className={`bg-card border border-border rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col group ${
        isPast ? 'opacity-85 hover:opacity-100' : ''
      }`}
    >
      {/* Poster image — full visible, natural aspect ratio */}
      <div className="w-full overflow-hidden rounded-t-3xl bg-soft-cream">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-auto block object-contain"
        />
      </div>

      {/* Card footer — date, title, location, button */}
      <div className="p-5 flex flex-col gap-3">
        <div>
          <span className="text-xs text-gold font-bold uppercase tracking-wider block mb-1">
            {formatEventDateLabel(event, 'short')}
          </span>
          <h3 className="font-display font-bold text-lg text-foreground group-hover:text-gold transition-colors leading-snug">
            {event.title}
          </h3>
          {event.subtitle && (
            <p className="text-xs text-muted-foreground italic mt-0.5">{event.subtitle}</p>
          )}
          <p className="text-xs text-muted-foreground font-medium flex items-center gap-1 mt-2">
            <svg
              className="w-3.5 h-3.5 text-gold shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            {event.location}
          </p>
        </div>
        <Link href={`/events/${event.slug}`}>
          <Button variant={isPast ? 'outline' : 'gold'} size="sm" className="w-full">
            VIEW DETAILS
          </Button>
        </Link>
      </div>
    </div>
  );
}

export default function EventsPage() {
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

  const { upcoming: upcomingEvents, past: pastEvents } = getPartitionedEvents(todayIso);
  const nextEvent = getNextNotificationEvent(todayIso);

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <Breadcrumbs items={[{ label: 'Events' }]} />
        </div>

        {/* Hero */}
        <section className="relative bg-navy text-ivory text-center py-20 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <AppImage
              src={IMAGES.gathering}
              alt="Events background"
              fill
              className="object-cover opacity-20 filter brightness-75 scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/90 to-navy" />
          </div>
          <div className="max-w-4xl mx-auto px-4 relative z-10">
            <span className="text-overline font-semibold uppercase tracking-[0.25em] text-gold">
              WHAT&apos;S HAPPENING
            </span>
            <h1 className="font-display font-bold text-display-md sm:text-display-lg text-ivory mt-3 mb-4 leading-tight">
              Church Events &amp; Gatherings
            </h1>
            <p className="text-body-lg text-ivory/90 max-w-2xl mx-auto leading-relaxed">
              Connect, grow, and fellowship together. View upcoming celebrations, special services,
              and community gatherings.
            </p>
          </div>
        </section>

        {/* ── Top Event Reminder Strip (Date-Driven) ──────────── */}
        {nextEvent && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 relative z-10">
            <div className="bg-gradient-to-r from-navy via-navy-deep to-navy border border-gold/50 text-ivory rounded-2xl p-5 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <span className="w-12 h-12 rounded-xl bg-gold/20 border border-gold/40 flex items-center justify-center text-gold shrink-0">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                    />
                  </svg>
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-gold">
                      Upcoming Event Reminder
                    </span>
                    <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white mt-0.5">
                    {nextEvent.title}
                  </h3>
                  <p className="text-xs text-ivory/80">
                    {formatEventDateLabel(nextEvent, 'short')} • {nextEvent.location}
                  </p>
                </div>
              </div>
              <Link href={`/events/${nextEvent.slug}`}>
                <Button variant="gold" size="sm" className="whitespace-nowrap shadow-md">
                  VIEW DETAILS →
                </Button>
              </Link>
            </div>
          </section>
        )}

        {/* ── Upcoming & Active Events (Newest/Current on Top) ─────────── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 mb-16">
          {upcomingEvents.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
              {upcomingEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          ) : (
            <div className="bg-card border border-border rounded-3xl p-12 text-center max-w-2xl mx-auto space-y-4 shadow-sm">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gold/15 border border-gold/30 flex items-center justify-center text-gold">
                <svg
                  className="w-8 h-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.75"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="font-display font-bold text-2xl text-foreground">
                No Upcoming Events Scheduled Right Now
              </h3>
              <p className="text-body-sm text-muted-foreground leading-relaxed">
                New event posters and announcements will appear here automatically as their dates approach!
              </p>
            </div>
          )}
        </section>

        {/* ── Past Events (Below Upcoming Events) ───────────────────────── */}
        {pastEvents.length > 0 && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 mb-12 pt-10 border-t border-border">
            <div className="mb-6">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                EARLIER THIS SEASON
              </span>
              <h2 className="font-display font-bold text-heading-lg text-foreground mt-1">
                Past Events
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
              {pastEvents.map((event) => (
                <EventCard key={event.id} event={event} isPast />
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
      <SearchOverlay />
      <ToastContainer />
      <Modal />
      <AIChat />
    </>
  );
}
