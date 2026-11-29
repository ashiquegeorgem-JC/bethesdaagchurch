'use client';
import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Lightbox } from '@/components/ui/Lightbox';
import { SearchOverlay } from '@/components/ui/SearchOverlay';
import { ToastContainer } from '@/components/ui/Toast';
import { Modal } from '@/components/ui/Modal';
import { AIChat } from '@/components/AIChat';
import { GALLERY_ITEMS } from '@/lib/mock-data';

export default function GalleryPage() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openImage = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <Breadcrumbs items={[{ label: 'Photo Gallery' }]} />
        </div>

        {/* Hero */}
        <section className="bg-navy text-ivory text-center py-16">
          <div className="max-w-4xl mx-auto px-4">
            <span className="text-overline font-semibold uppercase tracking-[0.25em] text-gold">
              MOMENTS OF FAITH
            </span>
            <h1 className="font-display font-bold text-display-md sm:text-display-lg text-ivory mt-3 mb-4 leading-tight">
              Photo Gallery
            </h1>
            <p className="text-body-lg text-ivory/90 max-w-2xl mx-auto leading-relaxed">
              Capturing moments of worship, fellowship, and church life at Bethesda AG Church.
            </p>
          </div>
        </section>

        {/* Gallery — True Masonry (unusual arrangement, photos fully visible, no cropping) */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-12">
          <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3">
            {GALLERY_ITEMS.map((item, idx) => (
              <div
                key={item.id}
                onClick={() => openImage(idx)}
                className="break-inside-avoid group relative rounded-2xl overflow-hidden cursor-pointer border border-border shadow-sm hover:shadow-2xl hover:border-gold/60 transition-all duration-300 bg-sand/10"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt="Bethesda AG Church"
                  className="w-full h-auto block object-cover group-hover:scale-[1.02] transition-transform duration-500"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Lightbox */}
      <Lightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        images={GALLERY_ITEMS}
        currentIndex={currentIndex}
        onNavigate={setCurrentIndex}
      />

      <Footer />
      <SearchOverlay />
      <ToastContainer />
      <Modal />
      <AIChat />
    </>
  );
}
