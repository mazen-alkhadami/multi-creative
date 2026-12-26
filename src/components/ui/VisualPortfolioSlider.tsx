"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, Images } from "lucide-react";
import { ExtendedPortfolioItem } from "@/lib/data/projects";
import { LightboxItem } from "@/components/ui/Lightbox";
import { useLanguage } from "@/hooks";
import { cn } from "@/lib/utils";

function formatCounter(idx: number, total: number) {
  const curr = idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`;
  const tot = total < 10 ? `0${total}` : `${total}`;
  return `${curr} / ${tot}`;
}

export interface VisualProjectCardProps {
  item: ExtendedPortfolioItem;
  onOpenLightbox: (slides: LightboxItem[], startIndex: number) => void;
}

/**
 * Interactive per-project visual slider card for Visual Identity, Graphic Design,
 * Print, and Promotional Gifts (opens full-screen Lightbox rather than a text case study).
 */
export function VisualProjectCard({
  item,
  onOpenLightbox,
}: VisualProjectCardProps) {
  const { lang } = useLanguage();
  const isArabic = lang === "ar";
  const [slideIdx, setSlideIdx] = useState(0);

  const images =
    item.gallery && item.gallery.length > 0 ? item.gallery : [item.coverImage];

  const slides: LightboxItem[] = images.map((img, i) => ({
    image: img,
    title: `${item.title[lang]}${images.length > 1 ? ` — ${i + 1}/${images.length}` : ""}`,
    desc: `${item.categoryName[lang]} • ${item.year}`,
    tag: item.number,
  }));

  const nextSlide = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setSlideIdx((prev) => (prev + 1) % images.length);
  };

  const prevSlide = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setSlideIdx((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (images.length <= 1) return;
    if (info.offset.x < -45) {
      if (isArabic) prevSlide();
      else nextSlide();
    } else if (info.offset.x > 45) {
      if (isArabic) nextSlide();
      else prevSlide();
    }
  };

  return (
    <article
      onClick={() => onOpenLightbox(slides, slideIdx)}
      className="group relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden hover:border-[#C6A66B]/55 transition-all duration-300 shadow-[var(--card-shadow)] cursor-pointer flex flex-col"
    >
      {/* Interactive Visual Stage */}
      <div className="relative aspect-[16/11] bg-[var(--bg-surface-elevated)] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${item.slug}-${slideIdx}`}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.99 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            drag={images.length > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.15}
            onDragEnd={handleDragEnd}
            className="absolute inset-0"
          >
            <Image
              src={images[slideIdx]}
              alt={item.title[lang]}
              fill
              unoptimized
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </motion.div>
        </AnimatePresence>

        {/* Subtle Top/Bottom Contrast Scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/30 pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-3 start-3 end-3 flex items-center justify-between gap-2 z-10">
          <div className="flex items-center gap-1.5">
            <span className="px-2.5 py-0.5 rounded-full bg-[#111111]/85 backdrop-blur-md text-[10px] font-mono text-[#C6A66B] border border-[#C6A66B]/35 font-bold">
              {item.number}
            </span>
            {item.isConcept === true && (
              <span className="px-2.5 py-0.5 rounded-full bg-[#111111]/85 backdrop-blur-md text-[10px] font-bold text-[#D8BC84] border border-[#C6A66B]/40">
                {isArabic ? "عمل تجريبي (Concept)" : "Concept"}
              </span>
            )}
          </div>

          <span className="px-2.5 py-0.5 rounded-full bg-[#111111]/85 backdrop-blur-md text-[10px] font-mono text-white/90 border border-white/15 inline-flex items-center gap-1">
            <Images className="w-3 h-3 text-[#C6A66B]" />
            <span>{formatCounter(slideIdx, images.length)}</span>
          </span>
        </div>

        {/* Slide Arrows (when > 1 image) */}
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={isArabic ? nextSlide : prevSlide}
              aria-label={isArabic ? "الصورة السابقة" : "Previous image"}
              className="absolute start-2.5 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-black/65 backdrop-blur-md text-white hover:bg-[#C6A66B] hover:text-[#111111] border border-white/15 transition-all opacity-90 sm:opacity-0 sm:group-hover:opacity-100"
            >
              {isArabic ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <ChevronLeft className="w-4 h-4" />
              )}
            </button>
            <button
              type="button"
              onClick={isArabic ? prevSlide : nextSlide}
              aria-label={isArabic ? "الصورة التالية" : "Next image"}
              className="absolute end-2.5 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-black/65 backdrop-blur-md text-white hover:bg-[#C6A66B] hover:text-[#111111] border border-white/15 transition-all opacity-90 sm:opacity-0 sm:group-hover:opacity-100"
            >
              {isArabic ? (
                <ChevronLeft className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </button>
          </>
        )}

        {/* Minimal High-Contrast Bottom Caption Bar */}
        <div className="absolute bottom-0 inset-x-0 p-4 z-10 flex items-end justify-between gap-3">
          <div className="min-w-0">
            <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#D8BC84] mb-1">
              {item.categoryName[lang]}
            </span>
            <h2 className="text-sm sm:text-base font-bold text-white leading-snug line-clamp-2 drop-shadow-sm">
              {item.title[lang]}
            </h2>
          </div>

          <span
            className="p-2 rounded-xl bg-[#111111]/80 backdrop-blur-md text-[#C6A66B] border border-[#C6A66B]/35 shrink-0 group-hover:bg-[#C6A66B] group-hover:text-[#111111] transition-colors"
            title={isArabic ? "عرض بملء الشاشة" : "Inspect fullscreen"}
          >
            <Maximize2 className="w-4 h-4" />
          </span>
        </div>
      </div>
    </article>
  );
}

export interface VisualDeckCarouselProps {
  items: ExtendedPortfolioItem[];
  onOpenLightbox: (slides: LightboxItem[], startIndex: number) => void;
}

/**
 * Featured wide gallery carousel shown when browsing visual/print categories.
 */
export function VisualDeckCarousel({
  items,
  onOpenLightbox,
}: VisualDeckCarouselProps) {
  const { lang } = useLanguage();
  const isArabic = lang === "ar";
  const [activeIdx, setActiveIdx] = useState(0);

  const deckSlides: LightboxItem[] = items.flatMap((item) => {
    const imgs =
      item.gallery && item.gallery.length > 0 ? item.gallery : [item.coverImage];
    return imgs.map((img, i) => ({
      image: img,
      title: `${item.title[lang]}${imgs.length > 1 ? ` — ${i + 1}/${imgs.length}` : ""}`,
      desc: `${item.categoryName[lang]} • ${item.year}`,
      tag: item.number,
    }));
  });

  if (deckSlides.length === 0) return null;

  const safeIdx = activeIdx >= deckSlides.length ? 0 : activeIdx;
  const activeSlide = deckSlides[safeIdx];

  const handleNext = () => setActiveIdx((prev) => (prev + 1) % deckSlides.length);
  const handlePrev = () =>
    setActiveIdx((prev) => (prev - 1 + deckSlides.length) % deckSlides.length);

  const handleDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (deckSlides.length <= 1) return;
    if (info.offset.x < -50) {
      if (isArabic) handlePrev();
      else handleNext();
    } else if (info.offset.x > 50) {
      if (isArabic) handleNext();
      else handlePrev();
    }
  };

  return (
    <div className="mb-10 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-6 shadow-[var(--card-shadow)]">
      {/* Main Wide Stage */}
      <div
        onClick={() => onOpenLightbox(deckSlides, safeIdx)}
        className="relative aspect-[16/9] sm:aspect-[21/10] rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] cursor-pointer group"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeSlide.image}-${safeIdx}`}
            initial={{ opacity: 0, scale: 1.015 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            drag={deckSlides.length > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.15}
            onDragEnd={handleDragEnd}
            className="absolute inset-0"
          >
            <Image
              src={activeSlide.image}
              alt={activeSlide.title}
              fill
              unoptimized
              className="object-cover"
              sizes="(max-width: 1200px) 100vw, 1100px"
            />
          </motion.div>
        </AnimatePresence>

        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/25 pointer-events-none" />

        {/* Top Counter & Fullscreen Trigger */}
        <div className="absolute top-4 start-4 end-4 flex items-center justify-between z-10">
          <span className="px-3 py-1 rounded-full bg-[#111111]/85 backdrop-blur-md text-xs font-mono font-bold text-[#C6A66B] border border-[#C6A66B]/35">
            {formatCounter(safeIdx, deckSlides.length)}
          </span>
          <span className="px-3 py-1.5 rounded-full bg-[#111111]/85 backdrop-blur-md text-xs font-semibold text-white border border-white/15 inline-flex items-center gap-1.5 group-hover:bg-[#C6A66B] group-hover:text-[#111111] transition-colors">
            <Maximize2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">
              {isArabic ? "معاينة مكبرة" : "Inspect Fullscreen"}
            </span>
          </span>
        </div>

        {/* Navigation Arrows */}
        {deckSlides.length > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                if (isArabic) handleNext();
                else handlePrev();
              }}
              aria-label={isArabic ? "السابق" : "Previous"}
              className="absolute start-3 sm:start-4 top-1/2 -translate-y-1/2 z-10 p-2.5 sm:p-3 rounded-full bg-black/65 backdrop-blur-md text-white hover:bg-[#C6A66B] hover:text-[#111111] border border-white/20 transition-all"
            >
              {isArabic ? (
                <ChevronRight className="w-5 h-5" />
              ) : (
                <ChevronLeft className="w-5 h-5" />
              )}
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                if (isArabic) handlePrev();
                else handleNext();
              }}
              aria-label={isArabic ? "التالي" : "Next"}
              className="absolute end-3 sm:end-4 top-1/2 -translate-y-1/2 z-10 p-2.5 sm:p-3 rounded-full bg-black/65 backdrop-blur-md text-white hover:bg-[#C6A66B] hover:text-[#111111] border border-white/20 transition-all"
            >
              {isArabic ? (
                <ChevronLeft className="w-5 h-5" />
              ) : (
                <ChevronRight className="w-5 h-5" />
              )}
            </button>
          </>
        )}

        {/* Bottom Caption Overlay */}
        <div className="absolute bottom-4 start-4 end-4 z-10 text-white">
          {activeSlide.desc && (
            <p className="text-xs font-mono text-[#D8BC84] mb-1">
              {activeSlide.desc}
            </p>
          )}
          <h3 className="text-base sm:text-xl font-bold text-white line-clamp-1">
            {activeSlide.title}
          </h3>
        </div>
      </div>

      {/* Thumbnail Strip */}
      {deckSlides.length > 1 && (
        <div className="mt-4 flex items-center gap-2.5 overflow-x-auto pb-1 no-scrollbar">
          {deckSlides.map((slide, idx) => {
            const active = idx === safeIdx;
            return (
              <button
                key={`${slide.image}-${idx}`}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={cn(
                  "relative w-20 h-14 rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer",
                  active
                    ? "border-[#C6A66B] scale-[1.03] shadow-md shadow-[#C6A66B]/20"
                    : "border-transparent opacity-60 hover:opacity-100"
                )}
                aria-label={slide.title}
              >
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  unoptimized
                  className="object-cover"
                  sizes="80px"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
