'use client';
import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export interface LightboxProps {
  isOpen: boolean;
  onClose: () => void;
  images: { id: string; image: string; caption?: string; category?: string }[];
  currentIndex: number;
  onNavigate: (index: number) => void;
}

export function Lightbox({ isOpen, onClose, images, currentIndex, onNavigate }: LightboxProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && currentIndex < images.length - 1) onNavigate(currentIndex + 1);
      if (e.key === 'ArrowLeft' && currentIndex > 0) onNavigate(currentIndex - 1);
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, currentIndex, images.length, onClose, onNavigate]);

  if (!isOpen || images.length === 0) return null;

  const current = images[currentIndex];

  return (
    <AnimatePresence>
      <div
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
        className="fixed inset-0 z-40 flex flex-col items-center justify-between bg-[#FCFAF5]/95 dark:bg-[#1C252B]/95 backdrop-blur-2xl transition-all duration-300"
      >
        {/* Top Header Words (Neat, Light, Clearly Visible Above Image) */}
        <div className="pt-20 sm:pt-20 pb-2 px-6 text-center max-w-3xl mx-auto z-10 shrink-0">
          <div className="flex items-center justify-center gap-2 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold">
              MOMENTS OF FAITH
            </span>
            <span className="text-xs text-muted-foreground">•</span>
            <span className="text-xs font-semibold text-foreground/80">
              Photo {currentIndex + 1} of {images.length}
            </span>
          </div>
          <p className="text-sm sm:text-base text-foreground font-medium leading-snug">
            Capturing moments of worship, fellowship, and church life at Bethesda AG Church.
          </p>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-20 sm:top-20 right-4 sm:right-8 z-20 p-2.5 rounded-full bg-card hover:bg-muted text-foreground border border-border shadow-md transition-all hover:scale-105"
          aria-label="Close lightbox"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Previous Button */}
        {currentIndex > 0 && (
          <button
            onClick={() => onNavigate(currentIndex - 1)}
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-card/90 hover:bg-card text-foreground border border-border shadow-lg transition-all hover:scale-110 z-20"
            aria-label="Previous image"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        )}

        {/* Next Button */}
        {currentIndex < images.length - 1 && (
          <button
            onClick={() => onNavigate(currentIndex + 1)}
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-card/90 hover:bg-card text-foreground border border-border shadow-lg transition-all hover:scale-110 z-20"
            aria-label="Next image"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        )}

        {/* Image Display — Beautifully Framed, Uncropped, Natural Aspect Ratio */}
        <motion.div
          key={current?.id}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.2 }}
          className="relative flex-1 w-full max-w-5xl flex items-center justify-center px-4 py-2 my-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <div className="relative max-h-[66vh] sm:max-h-[70vh] flex items-center justify-center rounded-2xl overflow-hidden shadow-2xl border border-sand/60 bg-card">
            <img
              src={current?.image || ''}
              alt="Bethesda AG Church Photo"
              className="max-h-[66vh] sm:max-h-[70vh] max-w-full w-auto h-auto object-contain block"
            />
          </div>
        </motion.div>

        {/* Bottom Helper Controls */}
        <div className="pb-4 pt-1 text-center text-xs text-muted-foreground z-10 shrink-0">
          <span>Click outside or press <kbd className="px-1.5 py-0.5 rounded bg-muted border border-border font-mono text-[10px]">Esc</kbd> to close</span>
          <span className="mx-2">•</span>
          <span>Use <kbd className="px-1.5 py-0.5 rounded bg-muted border border-border font-mono text-[10px]">←</kbd> <kbd className="px-1.5 py-0.5 rounded bg-muted border border-border font-mono text-[10px]">→</kbd> to browse</span>
        </div>
      </div>
    </AnimatePresence>
  );
}
