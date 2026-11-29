'use client';
import React, { use } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { EVENTS } from '@/lib/mock-data';
import AppImage from '@/components/ui/AppImage';
import { SearchOverlay } from '@/components/ui/SearchOverlay';
import { ToastContainer } from '@/components/ui/Toast';
import { Modal } from '@/components/ui/Modal';
import { AIChat } from '@/components/AIChat';

export default function SingleEventPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);

  const event = EVENTS.find((e) => e.slug === resolvedParams.slug);

  function formatDate(dateStr: string) {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }

  if (!event) {
    return (
      <>
        <Header />
        <main className="min-h-[70vh] bg-background flex flex-col items-center justify-center p-6 text-center">
          <div className="bg-card border border-border p-10 rounded-3xl max-w-lg shadow-sm space-y-4">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-gold/15 border border-gold/30 flex items-center justify-center text-gold">
              <svg
                className="w-7 h-7"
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
            <h1 className="font-display font-bold text-2xl text-foreground">Event Not Found</h1>
            <p className="text-body-sm text-muted-foreground">
              This event may have already taken place or is not yet published.
            </p>
            <Link href="/events">
              <Button variant="gold" size="sm">
                ← BACK TO EVENTS
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
        <SearchOverlay />
        <ToastContainer />
        <Modal />
        <AIChat />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <Breadcrumbs items={[{ label: 'Events', href: '/events' }, { label: event.title }]} />
        </div>

        {/* Top Reminder Strip */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
          <div className="bg-gradient-to-r from-navy via-navy-deep to-navy border border-gold/40 text-ivory rounded-2xl p-4 shadow-lg flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-gold/20 border border-gold/40 flex items-center justify-center text-gold shrink-0">
              <svg
                className="w-5 h-5"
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
              <span className="text-[10px] font-bold uppercase tracking-wider text-gold">
                Event Reminder
              </span>
              <p className="text-sm font-semibold text-white">
                Scheduled for {formatDate(event.date)}{(event as any).endDate ? ` – ${formatDate((event as any).endDate)}` : ''} — {event.location}
              </p>
            </div>
          </div>
        </section>

        {/* Full Poster Display Section */}
        <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="rounded-3xl overflow-hidden border border-border shadow-2xl bg-card">
            <img
              src={event.image}
              alt={event.title}
              className="w-full h-auto block object-contain"
            />
          </div>

          {/* Event Details Card */}
          <div className="bg-card border border-border p-8 sm:p-10 rounded-3xl shadow-sm mt-8 space-y-6">
            <div className="space-y-2">
              <span className="text-xs text-gold font-bold uppercase tracking-wider">
                {formatDate(event.date)}{(event as any).endDate ? ` – ${formatDate((event as any).endDate)}` : ''} • {event.time}
              </span>
              <h1 className="font-display font-bold text-display-md text-foreground leading-tight">
                {event.title}
              </h1>
              {event.subtitle && (
                <p className="text-base text-gold font-medium">{event.subtitle}</p>
              )}
              <p className="text-body text-muted-foreground font-medium flex items-center gap-2 pt-1">
                <svg
                  className="w-4 h-4 text-gold shrink-0"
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
                </svg>{' '}
                {event.location}
              </p>
            </div>

            <hr className="border-border" />

            <div>
              <h3 className="font-display font-bold text-heading-md text-foreground mb-3">
                Event Details
              </h3>
              <p className="text-body text-muted-foreground leading-relaxed whitespace-pre-line">
                {event.description}
              </p>
            </div>

            {/* Schedule if available */}
            {event.schedule && event.schedule.length > 0 && (
              <div>
                <h3 className="font-display font-bold text-heading-md text-foreground mb-4">
                  Schedule
                </h3>
                <div className="space-y-4">
                  {event.schedule.map((dayItem, i) => (
                    <div
                      key={i}
                      className="p-4 bg-muted border border-border rounded-2xl space-y-2"
                    >
                      <h4 className="font-display font-bold text-base text-gold">{dayItem.day}</h4>
                      <ul className="list-disc list-inside text-xs text-muted-foreground space-y-1">
                        {dayItem.items.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-border flex items-center justify-between">
              <Link href="/events">
                <Button variant="outline" size="sm">
                  ← BACK TO ALL EVENTS
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <SearchOverlay />
      <ToastContainer />
      <Modal />
      <AIChat />
    </>
  );
}
