"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Container, Badge, Button, Lightbox, Reveal } from "@/components/ui";
import { servicesData, ServiceItem } from "@/data/servicesData";
import { getPublicServices } from "@/lib/data/services";
import { useTranslation, useLanguage } from "@/hooks";
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Maximize2,
} from "lucide-react";
import { cn } from "@/lib/utils";

export function ServicesShowcaseSection() {
  const { t } = useTranslation();
  const { lang } = useLanguage();
  const isArabic = lang === "ar";
  const [services, setServices] = useState<ServiceItem[]>(servicesData);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    let isMounted = true;
    async function load() {
      try {
        const live = await getPublicServices();
        if (isMounted && live && live.length > 0) {
          setServices(live);
        }
      } catch (err) {
        console.warn("[ServicesShowcaseSection] Error loading live services:", err);
      }
    }
    load();
    return () => {
      isMounted = false;
    };
  }, []);

  const activeService = services[selectedIndex] || services[0] || servicesData[0];

  const allPreviewSlides = services.map((s) => ({
    title: s.title[lang],
    desc: s.tagline[lang],
    image: s.gallery?.[0]?.image || `/images/services/${s.slug}.svg`,
    tag: s.gallery?.[0]?.tag?.[lang] || (isArabic ? "خدمة رئيسية" : "Core Service"),
  }));

  const handleNext = () => {
    setSelectedIndex((prev) => (prev + 1) % services.length);
  };

  const handlePrev = () => {
    setSelectedIndex((prev) => (prev - 1 + services.length) % services.length);
  };

  return (
    <section className="py-20 md:py-32 border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50 relative overflow-hidden transition-colors">
      <Container>
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 lg:mb-12">
            <div>
              <Badge variant="gold" className="mb-4">
                {isArabic ? "خدماتنا السبع" : "OUR 7 SERVICES"}
              </Badge>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.2]">
                {isArabic
                  ? "خدماتنا الإبداعية والتقنية"
                  : "Our Creative & Digital Services"}
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/services"
                className="text-xs sm:text-sm font-semibold text-[#C6A66B] hover:text-[#D8BC84] inline-flex items-center gap-1.5 transition-colors group"
              >
                <span>
                  {isArabic ? "استعراض كافة الخدمات (7)" : "View All 7 Services"}
                </span>
                <ArrowUpRight
                  className={cn(
                    "w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
                    isArabic && "rotate-[-90deg] group-hover:-translate-x-0.5"
                  )}
                />
              </Link>
            </div>
          </div>
        </Reveal>

        {/* Mobile Horizontal Pill Selector (< lg) */}
        <div className="lg:hidden w-full max-w-full min-w-0 flex items-center gap-2 overflow-x-auto pb-4 mb-6 no-scrollbar">
          {services.map((service, idx) => {
            const isActive = idx === selectedIndex;
            return (
              <button
                key={service.slug}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={cn(
                  "px-4 py-2.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer flex items-center gap-2 shrink-0 border",
                  isActive
                    ? "bg-[#C6A66B] text-[#111111] border-[#C6A66B] shadow-md shadow-[#C6A66B]/20"
                    : "bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)] hover:border-[#C6A66B]/30"
                )}
              >
                <span className="font-mono text-[10px] opacity-75">
                  {service.number}
                </span>
                <span>{service.title[lang]}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Split Showcase (Desktop: Service List + Animated Stage) */}
        <Reveal delay={0.1}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Desktop Selectable Service List (Start Column) */}
            <div className="hidden lg:flex lg:col-span-5 flex-col justify-between gap-2.5">
              {services.map((service, idx) => {
                const isActive = idx === selectedIndex;
                return (
                  <button
                    key={service.slug}
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    className={cn(
                      "w-full text-start px-5 py-4 rounded-2xl border transition-all duration-250 cursor-pointer flex items-center justify-between gap-4 group",
                      isActive
                        ? "bg-[var(--bg-surface)] border-[#C6A66B]/60 shadow-[0_0_25px_rgba(198,166,107,0.1)]"
                        : "bg-[var(--bg-surface)]/55 border-[var(--border-subtle)] hover:bg-[var(--bg-surface)] hover:border-[#C6A66B]/35"
                    )}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={cn(
                          "w-9 h-9 rounded-xl font-mono text-xs font-bold flex items-center justify-center shrink-0 border transition-colors",
                          isActive
                            ? "bg-[#C6A66B] text-[#111111] border-[#C6A66B]"
                            : "bg-[var(--bg-surface-elevated)] text-[#C6A66B] border-[var(--border-subtle)] group-hover:border-[#C6A66B]/40"
                        )}
                      >
                        {service.number}
                      </span>
                      <div className="min-w-0">
                        <h3
                          className={cn(
                            "text-sm font-bold truncate transition-colors",
                            isActive
                              ? "text-[#C6A66B]"
                              : "text-[var(--text-primary)] group-hover:text-[#C6A66B]"
                          )}
                        >
                          {service.title[lang]}
                        </h3>
                        <p className="text-xs text-[var(--text-tertiary)] truncate mt-0.5">
                          {service.tagline[lang]}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      className={cn(
                        "w-4 h-4 shrink-0 transition-all",
                        isActive
                          ? "text-[#C6A66B] opacity-100"
                          : "text-[var(--text-tertiary)] opacity-40 group-hover:opacity-100 group-hover:text-[#C6A66B]",
                        isArabic && "rotate-[-90deg]"
                      )}
                    />
                  </button>
                );
              })}
            </div>

            {/* Live Animated Preview & Details Stage (End Column) */}
            <div className="lg:col-span-7">
              <div className="h-full rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-8 shadow-xl flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeService.slug}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: "easeOut" }}
                    className="flex flex-col justify-between h-full"
                  >
                    <div>
                      {/* Visual Preview Frame with Lightbox Trigger */}
                      <div
                        className="relative rounded-2xl overflow-hidden border border-[var(--border-subtle)] aspect-[16/9] bg-[var(--bg-surface-elevated)] group cursor-pointer mb-6"
                        onClick={() => setLightboxOpen(true)}
                      >
                        <Image
                          src={
                            activeService.gallery?.[0]?.image ||
                            `/images/services/${activeService.slug}.svg`
                          }
                          alt={activeService.title[lang]}
                          fill
                          unoptimized
                          sizes="(max-width: 1024px) 100vw, 680px"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

                        <div className="absolute top-4 start-4 z-10">
                          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#111111]/90 text-[#D8BC84] border border-[#C6A66B]/40">
                            {activeService.gallery[0].tag[lang]}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setLightboxOpen(true);
                          }}
                          className="absolute top-4 end-4 p-2 rounded-full bg-black/75 text-white hover:bg-[#C6A66B] hover:text-[#111111] border border-white/20 transition-colors cursor-pointer"
                          aria-label="Inspect Lightbox"
                          title={isArabic ? "معاينة مكبرة" : "Inspect Lightbox"}
                        >
                          <Maximize2 className="w-4 h-4" />
                        </button>

                        <div className="absolute bottom-4 start-4 end-4 z-10 text-white">
                          <p className="text-xs font-mono text-[#C6A66B] mb-1">
                            {isArabic
                              ? "انقر للمعاينة بملء الشاشة"
                              : "Click to inspect in fullscreen lightbox"}
                          </p>
                          <h3 className="text-base sm:text-lg font-bold text-white drop-shadow-sm">
                            {activeService.gallery[0].title[lang]}
                          </h3>
                        </div>
                      </div>

                      {/* Service Metadata & Copy */}
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <span className="text-xs font-mono font-bold text-[#C6A66B] px-2.5 py-0.5 rounded-md bg-[#C6A66B]/15 border border-[#C6A66B]/30">
                          {activeService.number} / 07
                        </span>
                        <span className="text-xs text-[var(--text-tertiary)] uppercase tracking-wider font-semibold">
                          {activeService.techStack.slice(0, 3).join(" • ")}
                        </span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mb-2">
                        {activeService.title[lang]}
                      </h3>

                      <p className="text-sm font-semibold text-[#C6A66B] mb-3">
                        {activeService.tagline[lang]}
                      </p>

                      <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed mb-5 line-clamp-3">
                        {activeService.overview[lang]}
                      </p>

                      {/* Key Deliverables Matrix */}
                      <div className="space-y-2 mb-6">
                        {activeService.deliverables
                          .slice(0, 3)
                          .map((item, dIdx) => (
                            <div
                              key={dIdx}
                              className="flex items-center gap-2 text-xs text-[var(--text-secondary)] min-w-0"
                            >
                              <div className="w-4 h-4 rounded-full bg-[#C6A66B]/20 text-[#C6A66B] flex items-center justify-center shrink-0">
                                <Check className="w-2.5 h-2.5" />
                              </div>
                              <span className="font-medium text-[var(--text-primary)] shrink-0">
                                {item.title[lang]}:
                              </span>
                              <span className="text-[var(--text-tertiary)] truncate">
                                {item.desc[lang]}
                              </span>
                            </div>
                          ))}
                      </div>
                    </div>

                    {/* Actions & Next/Prev Controls */}
                    <div className="pt-5 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap items-center gap-3">
                        <Button
                          href={`/services/${activeService.slug}`}
                          variant="primary"
                          size="sm"
                          className="whitespace-nowrap"
                          icon={
                            <ArrowUpRight
                              className={cn(
                                "w-3.5 h-3.5",
                                isArabic && "rotate-[-90deg]"
                              )}
                            />
                          }
                        >
                          {isArabic ? "تفاصيل الخدمة" : "Service Details"}
                        </Button>

                        <Button
                          href="/request-project"
                          variant="outline"
                          size="sm"
                          className="whitespace-nowrap"
                        >
                          {t.nav.requestProject}
                        </Button>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={isArabic ? handleNext : handlePrev}
                          className="p-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)] hover:text-[#C6A66B] hover:border-[#C6A66B]/50 transition-colors"
                          aria-label="Previous discipline"
                        >
                          {isArabic ? (
                            <ChevronRight className="w-4 h-4" />
                          ) : (
                            <ChevronLeft className="w-4 h-4" />
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={isArabic ? handlePrev : handleNext}
                          className="p-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)] hover:text-[#C6A66B] hover:border-[#C6A66B]/50 transition-colors"
                          aria-label="Next discipline"
                        >
                          {isArabic ? (
                            <ChevronLeft className="w-4 h-4" />
                          ) : (
                            <ChevronRight className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Lightbox for Homepage Showcase */}
        <Lightbox
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
          items={allPreviewSlides}
          currentIndex={selectedIndex}
          onIndexChange={setSelectedIndex}
        />
      </Container>
    </section>
  );
}
