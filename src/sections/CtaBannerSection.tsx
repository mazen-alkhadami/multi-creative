"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container, Badge, Button, Reveal, SpotlightCard } from "@/components/ui";
import { CONTACT_CONFIG } from "@/data/contactConfig";
import { useTranslation, useLanguage } from "@/hooks";
import {
  ArrowUpRight,
  MessageCircle,
  Sparkles,
  Zap,
  Compass,
  Handshake,
} from "lucide-react";
import { cn } from "@/lib/utils";

const PROJECT_TYPES = [
  { id: "website", ar: "موقع إلكتروني", en: "Website" },
  { id: "web-app", ar: "تطبيق ويب / نظام", en: "Web App / System" },
  { id: "brand", ar: "هوية بصرية", en: "Brand Identity" },
  { id: "print", ar: "طباعة وهدايا", en: "Print & Merch" },
  { id: "full-launch", ar: "إطلاق متكامل", en: "Full Launch" },
];

const PRIORITIES = [
  {
    id: "fast-launch",
    icon: Zap,
    ar: "إطلاق سريع",
    en: "Fast Launch",
    noteAr: "تركيز على السرعة وإخراج نسخة جاهزة للانطلاق بأقصر مسار عملي.",
    noteEn: "Focused on rapid execution to get a production-ready launch live fast.",
  },
  {
    id: "custom-build",
    icon: Compass,
    ar: "بناء مخصص",
    en: "Custom Build",
    noteAr: "تخطيط معماري وتصميم تفصيلي مصمم خصيصاً لمتطلبات علامتك.",
    noteEn: "Tailored architecture and bespoke design crafted around your brand.",
  },
  {
    id: "ongoing-partner",
    icon: Handshake,
    ar: "شراكة مستمرة",
    en: "Ongoing Partner",
    noteAr: "تطوير متدرج ودعم تقني وإبداعي مستمر لنمو أعمالك.",
    noteEn: "Iterative product engineering and continuous creative support.",
  },
];

export function CtaBannerSection() {
  const { t } = useTranslation();
  const { lang } = useLanguage();
  const isArabic = lang === "ar";

  const [selectedType, setSelectedType] = useState<string>(PROJECT_TYPES[0].id);
  const [selectedPriority, setSelectedPriority] = useState<string>(PRIORITIES[1].id);

  const activeType =
    PROJECT_TYPES.find((p) => p.id === selectedType) || PROJECT_TYPES[0];
  const activePriority =
    PRIORITIES.find((p) => p.id === selectedPriority) || PRIORITIES[1];

  const getWhatsAppHref = () => {
    const message = isArabic
      ? `مرحباً MULTI CREATIVES، أود البدء في مشروع:\n• النوع: ${activeType.ar}\n• المسار المفضل: ${activePriority.ar}`
      : `Hello MULTI CREATIVES, I would like to start a project:\n• Type: ${activeType.en}\n• Priority: ${activePriority.en}`;
    return `https://wa.me/${CONTACT_CONFIG.phone.rawWhatsApp}?text=${encodeURIComponent(message)}`;
  };

  return (
    <section className="py-20 md:py-32 border-t border-[var(--border-subtle)] relative overflow-x-clip">
      <div
        className="pointer-events-none absolute bottom-0 end-0 w-96 h-96 rounded-full blur-[120px] opacity-10"
        style={{
          background: "radial-gradient(circle, #C6A66B 0%, rgba(198,166,107,0) 70%)",
        }}
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-10 md:mb-14">
            <div className="mb-4">
              <Badge variant="gold">{t.ctaBanner.badge}</Badge>
            </div>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.2] mb-4">
              {t.ctaBanner.title}
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              {t.ctaBanner.description}
            </p>
          </div>
        </Reveal>

        {/* 2-Step Interactive Quick-Start Scoper */}
        <Reveal delay={0.1}>
          <SpotlightCard className="max-w-4xl mx-auto p-5 sm:p-8 md:p-10 rounded-3xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Steps Column */}
              <div className="lg:col-span-7 space-y-6 min-w-0">
                {/* Step 1: Project Type */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2 py-0.5 rounded bg-[#C6A66B]/15 border border-[#C6A66B]/30 text-[11px] font-mono font-bold text-[#C6A66B]">
                      01
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-[var(--text-primary)]">
                      {isArabic ? "اختر نوع المشروع" : "Choose Your Project Type"}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {PROJECT_TYPES.map((item) => {
                      const active = item.id === selectedType;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setSelectedType(item.id)}
                          className={cn(
                            "px-3.5 py-2 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer border",
                            active
                              ? "bg-[#C6A66B] text-[#111111] border-[#C6A66B] shadow-md shadow-[#C6A66B]/20"
                              : "bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)] hover:border-[#C6A66B]/40"
                          )}
                        >
                          {item[lang]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Timeline / Priority */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2 py-0.5 rounded bg-[#C6A66B]/15 border border-[#C6A66B]/30 text-[11px] font-mono font-bold text-[#C6A66B]">
                      02
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-[var(--text-primary)]">
                      {isArabic ? "حدد أولوية التنفيذ" : "Select Delivery Priority"}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {PRIORITIES.map((priority) => {
                      const Icon = priority.icon;
                      const active = priority.id === selectedPriority;
                      return (
                        <button
                          key={priority.id}
                          type="button"
                          onClick={() => setSelectedPriority(priority.id)}
                          className={cn(
                            "px-3.5 py-3 rounded-xl text-start transition-all duration-200 cursor-pointer border flex items-center gap-2.5",
                            active
                              ? "bg-[#C6A66B]/15 text-[var(--text-primary)] border-[#C6A66B]/60"
                              : "bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[#C6A66B]/35 hover:text-[var(--text-primary)]"
                          )}
                        >
                          <Icon
                            className={cn(
                              "w-4 h-4 shrink-0",
                              active ? "text-[#C6A66B]" : "text-[var(--text-tertiary)]"
                            )}
                          />
                          <span className="text-xs font-bold truncate">
                            {priority[lang]}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Dynamic Tailored Summary Output */}
              <div className="lg:col-span-5 min-w-0">
                <div className="rounded-2xl border border-[#C6A66B]/30 bg-[var(--bg-surface-elevated)] p-5 sm:p-6 flex flex-col justify-between h-full">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${activeType.id}-${activePriority.id}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.22, ease: "easeOut" }}
                      className="space-y-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-[#C6A66B]">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>{isArabic ? "ملخص البدء السريع" : "Quick-Start Brief"}</span>
                        </span>
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      </div>

                      <div>
                        <p className="text-sm sm:text-base font-bold text-[var(--text-primary)]">
                          {activeType[lang]} ·{" "}
                          <span className="text-[#C6A66B]">{activePriority[lang]}</span>
                        </p>
                        <p className="mt-2 text-xs text-[var(--text-secondary)] leading-relaxed">
                          {isArabic ? activePriority.noteAr : activePriority.noteEn}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-col gap-2.5">
                        <Button
                          href="/request-project"
                          size="md"
                          variant="primary"
                          className="w-full justify-center"
                          icon={
                            <ArrowUpRight
                              className={cn(
                                "w-4 h-4",
                                isArabic && "rotate-[-90deg]"
                              )}
                            />
                          }
                        >
                          {t.ctaBanner.primaryButton}
                        </Button>

                        <a
                          href={getWhatsAppHref()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-[var(--border-subtle)] hover:border-[#C6A66B]/50 text-xs font-semibold text-[var(--text-primary)] hover:text-[#C6A66B] transition-colors"
                        >
                          <MessageCircle className="w-4 h-4 text-[#C6A66B]" />
                          <span>
                            {isArabic ? "إرسال الاختيار عبر واتساب" : "Send Selection on WhatsApp"}
                          </span>
                        </a>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>
      </Container>
    </section>
  );
}
