'use client';
import React, { useEffect, useMemo, useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Lightbox } from '@/components/ui/Lightbox';
import { SearchOverlay } from '@/components/ui/SearchOverlay';
import { ToastContainer } from '@/components/ui/Toast';
import { Modal } from '@/components/ui/Modal';
import { AIChat } from '@/components/AIChat';
import { GALLERY_CATEGORIES, GALLERY_ITEMS, type GalleryItem } from '@/lib/mock-data';

const CHRISTMAS_CATEGORY = 'From Prophecy to Promise — Christmas Service';

function shuffleItems(items: GalleryItem[]): GalleryItem[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [allItemsOrder, setAllItemsOrder] = useState<GalleryItem[]>(GALLERY_ITEMS);

  useEffect(() => {
    const christmasItems = GALLERY_ITEMS.filter((item) => item.category === CHRISTMAS_CATEGORY);
    const otherItems = GALLERY_ITEMS.filter((item) => item.category !== CHRISTMAS_CATEGORY);
    setAllItemsOrder([...shuffleItems(christmasItems), ...otherItems]);
  }, []);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return allItemsOrder;
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory, allItemsOrder]);

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setCurrentIndex(0);
    setLightboxOpen(false);
  };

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
        <section className="bg-navy text-ivory text-center py-12 sm:py-16">
          <div className="max-w-4xl mx-auto px-4">
            <span className="text-overline font-semibold uppercase tracking-[0.25em] text-gold">
              MOMENTS OF FAITH
            </span>
            <h1 className="font-display font-bold text-display-md sm:text-display-lg text-ivory mt-3 mb-4 leading-tight">
              Photo Gallery
            </h1>
            <p className="text-body sm:text-body-lg text-ivory/90 max-w-2xl mx-auto leading-relaxed">
              Capturing moments of worship, fellowship, and church life at Bethesda AG Church.
            </p>
          </div>
        </section>

        {/* Category Filter Tabs */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 sm:mt-10">
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {GALLERY_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => handleCategoryChange(category)}
                  className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 border ${
                    isActive
                      ? 'bg-gold text-white border-gold shadow-md'
                      : 'bg-card text-foreground border-border hover:border-gold/60 hover:text-gold'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </section>

        {/* Gallery — True Masonry (unusual arrangement, photos fully visible, no descriptions) */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 mb-12">
          {filteredItems.length > 0 ? (
            <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-3 sm:gap-4 space-y-3 sm:space-y-4">
              {filteredItems.map((item, idx) => (
                <div
                  key={item.id}
                  onClick={() => openImage(idx)}
                  className="break-inside-avoid group relative rounded-2xl overflow-hidden cursor-pointer border border-border shadow-sm hover:shadow-2xl hover:border-gold/60 transition-all duration-300 bg-sand/10"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.category || 'Bethesda AG Church'}
                    className="w-full h-auto block object-contain group-hover:scale-[1.02] transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 px-4 rounded-2xl border border-dashed border-border bg-card">
              <p className="font-display text-heading-sm text-foreground font-semibold">
                {selectedCategory}
              </p>
              <p className="text-sm text-muted-text mt-2">
                No photos have been added to this folder yet.
              </p>
            </div>
          )}
        </section>
      </main>

      {/* Lightbox */}
      <Lightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        images={filteredItems}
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
