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
        className="fixed inset-0 z-[90] flex flex-col justify-between bg-[#FCFAF5]/98 backdrop-blur-3xl transition-all duration-300 select-none overflow-hidden"
      >
        {/* Top Header Bar — Clean light background, crystal clear words */}
        <header className="relative w-full max-w-5xl mx-auto px-4 sm:px-6 pt-4 sm:pt-6 pb-2 sm:pb-3 flex items-center justify-between shrink-0 z-20">
          <div className="flex-1 text-center pr-4 sm:pr-10 pl-2">
            <div className="flex items-center justify-center gap-2 mb-1.5 flex-wrap">
              <span className="text-[12px] font-extrabold uppercase tracking-[0.25em] text-[#B8860B]">
                MOMENTS OF FAITH
              </span>
              <span className="text-xs text-[#6B7280] font-bold">•</span>
              <span className="text-xs font-bold text-[#1C252B] tracking-wide bg-[#F3EFE6] px-2.5 py-0.5 rounded-full border border-[#E5DFD3]">
                Photo {currentIndex + 1} of {images.length}
              </span>
            </div>
            <p className="text-sm sm:text-base text-[#1C252B] font-semibold leading-relaxed max-w-2xl mx-auto drop-shadow-sm">
              Capturing moments of worship, fellowship, and church life at Bethesda AG Church.
            </p>
          </div>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-white hover:bg-[#F3EFE6] text-[#1C252B] border border-[#E5DFD3] shadow-md transition-all hover:scale-105 shrink-0"
            aria-label="Close lightbox"
            title="Close (Esc)"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </header>

        {/* Previous Button */}
        {currentIndex > 0 && (
          <button
            onClick={() => onNavigate(currentIndex - 1)}
            className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 p-2 sm:p-3.5 rounded-full bg-white/95 hover:bg-white text-[#1C252B] border border-[#E5DFD3] shadow-xl transition-all hover:scale-110 z-30"
            aria-label="Previous image"
            title="Previous (←)"
          >
            <svg
              className="w-5 h-5 sm:w-6 sm:h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        )}

        {/* Next Button */}
        {currentIndex < images.length - 1 && (
          <button
            onClick={() => onNavigate(currentIndex + 1)}
            className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 p-2 sm:p-3.5 rounded-full bg-white/95 hover:bg-white text-[#1C252B] border border-[#E5DFD3] shadow-xl transition-all hover:scale-110 z-30"
            aria-label="Next image"
            title="Next (→)"
          >
            <svg
              className="w-5 h-5 sm:w-6 sm:h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        )}

        {/* Image Stage — Framed cleanly, zero overlap with text */}
        <motion.div
          key={current?.id}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.2 }}
          className="relative flex-1 w-full max-w-5xl mx-auto flex items-center justify-center px-10 sm:px-16 py-2 min-h-0"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <div className="relative flex items-center justify-center rounded-2xl overflow-hidden shadow-2xl border border-[#E5DFD3] bg-white max-h-[60vh] sm:max-h-[68vh] max-w-full">
            <img
              src={current?.image || ''}
              alt="Bethesda AG Church Photo"
              className="max-h-[60vh] sm:max-h-[68vh] max-w-full w-auto h-auto object-contain block select-none"
            />
          </div>
        </motion.div>

        {/* Bottom Controls — Clearly visible, dark contrasting text on soft light pill */}
        <footer className="w-full text-center pb-4 sm:pb-6 pt-2 px-4 shrink-0 z-20">
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-semibold text-[#374151] bg-white/90 backdrop-blur-md px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full border border-[#E5DFD3] shadow-sm">
            <span>Click outside or press <kbd className="px-1.5 py-0.5 rounded bg-[#F3EFE6] border border-[#D1D5DB] font-mono text-[11px] text-[#111827]">Esc</kbd> to close</span>
            <span className="text-[#9CA3AF]">•</span>
            <span>Use <kbd className="px-1.5 py-0.5 rounded bg-[#F3EFE6] border border-[#D1D5DB] font-mono text-[11px] text-[#111827]">←</kbd> <kbd className="px-1.5 py-0.5 rounded bg-[#F3EFE6] border border-[#D1D5DB] font-mono text-[11px] text-[#111827]">→</kbd> to browse</span>
          </div>
        </footer>
      </div>
    </AnimatePresence>
  );
}
