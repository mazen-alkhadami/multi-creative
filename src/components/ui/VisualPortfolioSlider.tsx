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
      {/* Studio Showcase Stage (Zero-Cropping Aspect-Ratio-Aware Framing) */}
      <div
        className="relative h-[280px] sm:h-[320px] bg-[var(--bg-surface-elevated)] overflow-hidden flex items-center justify-center p-4 sm:p-5"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 45%, rgba(198, 166, 107, 0.12), transparent 72%)",
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={`${item.slug}-${slideIdx}`}
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.985 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            drag={images.length > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.15}
            onDragEnd={handleDragEnd}
            className="w-full h-full flex items-center justify-center"
          >
            <Image
              src={images[slideIdx]}
              alt={item.title[lang]}
              width={1200}
              height={1200}
              unoptimized
              className="max-w-full max-h-full w-auto h-auto object-contain rounded-lg shadow-[0_12px_32px_rgba(0,0,0,0.18)] transition-transform duration-500 group-hover:scale-[1.02]"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </motion.div>
        </AnimatePresence>

        {/* Top Badges */}
        <div className="absolute top-3 start-3 end-3 flex items-center justify-between gap-2 z-10 pointer-events-none">
          <div className="flex items-center gap-1.5">
            <span className="px-2.5 py-0.5 rounded-full bg-[#111111]/90 text-[10px] font-mono text-[#C6A66B] border border-[#C6A66B]/35 font-bold">
              {item.number}
            </span>
            {item.isConcept === true && (
              <span className="px-2.5 py-0.5 rounded-full bg-[#111111]/90 text-[10px] font-bold text-[#D8BC84] border border-[#C6A66B]/40">
                {isArabic ? "عمل تجريبي (Concept)" : "Concept"}
              </span>
            )}
          </div>

          <span className="px-2.5 py-0.5 rounded-full bg-[#111111]/90 text-[10px] font-mono text-white/90 border border-white/15 inline-flex items-center gap-1">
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
              className="absolute start-2.5 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-black/75 text-white hover:bg-[#C6A66B] hover:text-[#111111] border border-white/15 transition-colors opacity-90 sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer"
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
              className="absolute end-2.5 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-black/75 text-white hover:bg-[#C6A66B] hover:text-[#111111] border border-white/15 transition-colors opacity-90 sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer"
            >
              {isArabic ? (
                <ChevronLeft className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </button>
          </>
        )}
      </div>

      {/* Dedicated Caption Footer (Never Overlaps Artwork) */}
      <div className="p-4 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] flex items-center justify-between gap-3">
        <div className="min-w-0">
          <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#C6A66B] mb-1">
            {item.categoryName[lang]}
          </span>
          <h2 className="text-sm sm:text-base font-bold text-[var(--text-primary)] leading-snug line-clamp-2 group-hover:text-[#C6A66B] transition-colors">
            {item.title[lang]}
          </h2>
        </div>

        <span
          className="p-2 rounded-xl bg-[var(--bg-surface-elevated)] text-[#C6A66B] border border-[#C6A66B]/35 shrink-0 group-hover:bg-[#C6A66B] group-hover:text-[#111111] transition-colors"
          title={isArabic ? "عرض بملء الشاشة" : "Inspect fullscreen"}
        >
          <Maximize2 className="w-4 h-4" />
        </span>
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
      {/* Main Studio Showcase Stage (Zero-Cropping Aspect-Ratio-Aware) */}
      <div
        onClick={() => onOpenLightbox(deckSlides, safeIdx)}
        className="relative h-[340px] sm:h-[440px] lg:h-[520px] rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] cursor-pointer group flex items-center justify-center p-4 sm:p-6"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 45%, rgba(198, 166, 107, 0.12), transparent 72%)",
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeSlide.image}-${safeIdx}`}
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            drag={deckSlides.length > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.15}
            onDragEnd={handleDragEnd}
            className="w-full h-full flex items-center justify-center"
          >
            <Image
              src={activeSlide.image}
              alt={activeSlide.title}
              width={1400}
              height={1400}
              unoptimized
              className="max-w-full max-h-full w-auto h-auto object-contain rounded-lg shadow-[0_12px_32px_rgba(0,0,0,0.18)]"
              sizes="(max-width: 1200px) 100vw, 1100px"
            />
          </motion.div>
        </AnimatePresence>

        {/* Top Counter & Fullscreen Trigger */}
        <div className="absolute top-4 start-4 end-4 flex items-center justify-between z-10 pointer-events-none">
          <span className="px-3 py-1 rounded-full bg-[#111111]/90 text-xs font-mono font-bold text-[#C6A66B] border border-[#C6A66B]/35">
            {formatCounter(safeIdx, deckSlides.length)}
          </span>
          <span className="px-3 py-1.5 rounded-full bg-[#111111]/90 text-xs font-semibold text-white border border-white/15 inline-flex items-center gap-1.5 group-hover:bg-[#C6A66B] group-hover:text-[#111111] transition-colors">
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
              className="absolute start-3 sm:start-4 top-1/2 -translate-y-1/2 z-10 p-2.5 sm:p-3 rounded-full bg-black/75 text-white hover:bg-[#C6A66B] hover:text-[#111111] border border-white/20 transition-colors cursor-pointer"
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
              className="absolute end-3 sm:end-4 top-1/2 -translate-y-1/2 z-10 p-2.5 sm:p-3 rounded-full bg-black/75 text-white hover:bg-[#C6A66B] hover:text-[#111111] border border-white/20 transition-colors cursor-pointer"
            >
              {isArabic ? (
                <ChevronLeft className="w-5 h-5" />
              ) : (
                <ChevronRight className="w-5 h-5" />
              )}
            </button>
          </>
        )}
      </div>

      {/* Dedicated Caption Bar Below Stage (Never Covers Vertical Roll-ups or Logos) */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1">
        <div className="min-w-0">
          {activeSlide.desc && (
            <p className="text-xs font-mono text-[#C6A66B] mb-0.5">
              {activeSlide.desc}
            </p>
          )}
          <h3 className="text-base sm:text-xl font-bold text-[var(--text-primary)] line-clamp-1">
            {activeSlide.title}
          </h3>
        </div>
        <button
          type="button"
          onClick={() => onOpenLightbox(deckSlides, safeIdx)}
          className="px-3.5 py-1.5 rounded-full text-xs font-semibold border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--text-primary)] hover:border-[#C6A66B]/60 hover:text-[#C6A66B] transition-colors inline-flex items-center gap-1.5 cursor-pointer shrink-0"
        >
          <Maximize2 className="w-3.5 h-3.5" />
          <span>{isArabic ? "عرض كامل" : "Fullscreen"}</span>
        </button>
      </div>

      {/* Thumbnail Strip (object-contain so true aspect ratios stay clear) */}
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
                  "relative w-20 h-14 rounded-xl overflow-hidden shrink-0 border-2 bg-[var(--bg-surface-elevated)] p-1 transition-[transform,opacity,border-color] cursor-pointer",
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
                  className="object-contain p-0.5"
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
