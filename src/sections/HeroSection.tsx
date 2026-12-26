"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useTranslation, useLanguage } from "@/hooks";
import {
  ArrowUpRight,
  Sparkles,
  Code2,
  Palette,
  Layers,
  Printer,
  CheckCircle2,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface HeroPillar {
  id: string;
  number: string;
  icon: React.ComponentType<{ className?: string }>;
  title: { ar: string; en: string };
  subtitle: { ar: string; en: string };
  previewTitle: { ar: string; en: string };
  previewDesc: { ar: string; en: string };
  metricLabel: { ar: string; en: string };
  metricValue: string;
  tags: { ar: string[]; en: string[] };
  image: string;
  href: string;
}

const HERO_PILLARS: HeroPillar[] = [
  {
    id: "web-engineering",
    number: "01",
    icon: Code2,
    title: {
      ar: "هندسة المواقع وتطبيقات الويب",
      en: "Web Engineering & Apps",
    },
    subtitle: {
      ar: "منصات Next.js سريعة ومتجاوبة",
      en: "High-speed Next.js & cloud platforms",
    },
    previewTitle: {
      ar: "بنية برمجية فائقة السرعة والأمان",
      en: "Sub-Second Full-Stack Architecture",
    },
    previewDesc: {
      ar: "تطوير مواقع مؤسسية وتطبيقات ويب تفاعلية بدعم ثنائي اللغة (RTL/LTR) وتكامل سحابي متكامل.",
      en: "Bespoke corporate portals and interactive web applications engineered with RTL/LTR parity and cloud APIs.",
    },
    metricLabel: { ar: "جاهزية التجاوب", en: "Viewport Parity" },
    metricValue: "100% RTL/LTR",
    tags: {
      ar: ["Next.js", "TypeScript", "تطبيقات سحابية"],
      en: ["Next.js", "TypeScript", "Cloud Apps"],
    },
    image: "/images/services/website-design-development.svg",
    href: "/services/website-design-development",
  },
  {
    id: "brand-identity",
    number: "02",
    icon: Palette,
    title: {
      ar: "الهوية البصرية والشعارات",
      en: "Brand Identity & Visuals",
    },
    subtitle: {
      ar: "شعارات وأنظمة بصرية راقية",
      en: "Luxury marks & visual guidelines",
    },
    previewTitle: {
      ar: "حضور بصري متفرد يعكس قيمة علامتك",
      en: "Distinctive Identity Systems",
    },
    previewDesc: {
      ar: "تصميم الشعارات الهندسية، وأدلة الهوية البصرية، والتصاميم الإعلانية المتسقة عبر كل نقطة تواصل.",
      en: "Geometric logomarks, brand manuals, and executive visual assets crafted for lasting market recall.",
    },
    metricLabel: { ar: "النسق البصري", en: "Brand Craft" },
    metricValue: "Vector Precision",
    tags: {
      ar: ["شعارات", "دليل الهوية", "تصميم إعلاني"],
      en: ["Logo Suite", "Brand Guide", "Campaigns"],
    },
    image: "/images/services/graphic-design.svg",
    href: "/services/graphic-design",
  },
  {
    id: "ui-ux-systems",
    number: "03",
    icon: Layers,
    title: {
      ar: "نظم الواجهات وتجربة المستخدم",
      en: "UI/UX & Design Systems",
    },
    subtitle: {
      ar: "مكونات قابلة للتوسع ولوحات تحكم",
      en: "Scalable tokens & dashboards",
    },
    previewTitle: {
      ar: "تجربة مستخدم مدروسة وخالية من التعقيد",
      en: "Frictionless Product Interfaces",
    },
    previewDesc: {
      ar: "هندسة تدفقات المستخدم، وبناء نظم التصميم (Design Tokens)، ولوحات التحكم التفاعلية.",
      en: "User-journey architecture, tokenized component libraries, and executive operational cockpits.",
    },
    metricLabel: { ar: "دقة المكونات", en: "Design Tokens" },
    metricValue: "Dark & Light",
    tags: {
      ar: ["UI/UX", "لوحات تحكم", "نماذج تفاعلية"],
      en: ["UI/UX", "Dashboards", "Prototyping"],
    },
    image: "/images/services/web-applications-development.svg",
    href: "/services/web-applications-development",
  },
  {
    id: "print-production",
    number: "04",
    icon: Printer,
    title: {
      ar: "الطباعة والإنتاج الإبداعي",
      en: "Print & Creative Production",
    },
    subtitle: {
      ar: "مطبوعات فاخرة وهدايا دعائية",
      en: "Tactile print & executive gifts",
    },
    previewTitle: {
      ar: "من الشاشة إلى الملمس الواقعي الفاخر",
      en: "Tactile Print & Packaging Craft",
    },
    previewDesc: {
      ar: "تجهيز ملفات الطباعة الاحترافية، الكروت المذهبة، التغليف الفاخر، وحقائب الهدايا الدعائية للشركات.",
      en: "Print-ready pre-press engineering, foil-stamped stationery, custom packaging, and corporate gift sets.",
    },
    metricLabel: { ar: "معايير الإخراج", en: "Pre-Press" },
    metricValue: "CMYK / Foil",
    tags: {
      ar: ["طباعة فاخرة", "تغليف", "هدايا دعائية"],
      en: ["Luxury Print", "Packaging", "Corp Gifts"],
    },
    image: "/images/services/printing-services.svg",
    href: "/services/printing-services",
  },
];

export function HeroSection() {
  const { t } = useTranslation();
  const { lang } = useLanguage();
  const isArabic = lang === "ar";

  const [activeId, setActiveId] = useState<string>(HERO_PILLARS[0].id);

  const activePillar =
    HERO_PILLARS.find((p) => p.id === activeId) || HERO_PILLARS[0];

  return (
    <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28">
      {/* Subtle Static Champagne Gold Ambient Accent */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(620px circle at 50% 25%, rgba(198, 166, 107, 0.16), transparent 65%)",
        }}
        aria-hidden="true"
      />

      <Container className="relative z-10 flex flex-col items-center text-center">
        {/* Top Highlight Badge */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mb-6"
        >
          <Badge variant="gold">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#C6A66B]" />
              <span>{t.hero.badge}</span>
            </span>
          </Badge>
        </motion.div>

        {/* Hero Display Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
          className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[var(--text-primary)] max-w-5xl leading-[1.15] sm:leading-[1.12]"
        >
          <span>{t.hero.headlinePart1} </span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D8BC84] via-[#C6A66B] to-[#A8884C] underline decoration-[#C6A66B]/30 decoration-2 underline-offset-8">
            {t.hero.headlineHighlight}
          </span>
          <br className="hidden sm:inline" />
          <span> {t.hero.headlinePart2}</span>
        </motion.h1>

        {/* Supporting Narrative */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16, ease: "easeOut" }}
          className="mt-6 sm:mt-8 text-base sm:text-lg md:text-xl text-[var(--text-secondary)] max-w-2xl leading-relaxed font-normal"
        >
          {t.hero.subheading}
        </motion.p>

        {/* Call-to-Action Group */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24, ease: "easeOut" }}
          className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
        >
          <Button
            href="/request-project"
            size="lg"
            variant="primary"
            magnetic
            className="w-full sm:w-auto"
            icon={
              <ArrowUpRight
                className={cn("w-4 h-4", isArabic && "rotate-[-90deg]")}
              />
            }
          >
            {t.hero.primaryCta}
          </Button>

          <Button
            href="/services"
            size="lg"
            variant="secondary"
            className="w-full sm:w-auto"
          >
            {t.hero.secondaryCta}
          </Button>
        </motion.div>

        {/* Interactive Split Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.32, ease: "easeOut" }}
          className="mt-14 md:mt-20 w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch text-start"
        >
          {/* Interactive Pillar Selector (Left/Start Column) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-3">
            {HERO_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              const isSelected = pillar.id === activePillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActiveId(pillar.id)}
                  className={cn(
                    "w-full text-start p-4 sm:p-5 rounded-2xl border transition-colors duration-200 flex items-center justify-between gap-4 cursor-pointer group",
                    isSelected
                      ? "bg-[var(--bg-surface)] border-[#C6A66B]/60 shadow-[0_0_25px_rgba(198,166,107,0.12)]"
                      : "bg-[var(--bg-surface)]/60 border-[var(--border-subtle)] hover:border-[#C6A66B]/35 hover:bg-[var(--bg-surface)]"
                  )}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={cn(
                        "w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border transition-colors",
                        isSelected
                          ? "bg-[#C6A66B]/15 border-[#C6A66B]/50 text-[#C6A66B]"
                          : "bg-[var(--bg-surface-elevated)] border-[var(--border-subtle)] text-[var(--text-secondary)] group-hover:text-[#C6A66B]"
                      )}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-[11px] font-mono font-bold text-[#C6A66B]">
                          {pillar.number}
                        </span>
                        <h3 className="text-sm sm:text-base font-bold text-[var(--text-primary)] truncate">
                          {pillar.title[lang]}
                        </h3>
                      </div>
                      <p className="text-xs text-[var(--text-secondary)] truncate">
                        {pillar.subtitle[lang]}
                      </p>
                    </div>
                  </div>

                  <span
                    className={cn(
                      "w-2 h-2 rounded-full shrink-0 transition-all",
                      isSelected
                        ? "bg-[#C6A66B] scale-110 shadow-[0_0_10px_#C6A66B]"
                        : "bg-[var(--border-medium)] group-hover:bg-[#C6A66B]/50"
                    )}
                  />
                </button>
              );
            })}
          </div>

          {/* Live Animated Visual Preview Card (Right/End Column) */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePillar.id}
                initial={{ opacity: 0, y: 10, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.99 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="h-full rounded-3xl border border-[var(--border-subtle)] hover:border-[#C6A66B]/50 hover:-translate-y-0.5 bg-[var(--bg-surface)] p-6 sm:p-8 flex flex-col justify-between shadow-xl transition-[transform,border-color] duration-200 relative overflow-hidden"
              >
                {/* Top Status Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[var(--border-subtle)]">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs font-mono font-bold text-[#C6A66B]">
                      {activePillar.number} / {activePillar.title[lang]}
                    </span>
                  </div>
                  <div className="px-3 py-1 rounded-full bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] text-[11px] font-mono text-[var(--text-secondary)]">
                    <span className="text-[var(--text-tertiary)] me-1.5">
                      {activePillar.metricLabel[lang]}:
                    </span>
                    <span className="font-bold text-[#C6A66B]">
                      {activePillar.metricValue}
                    </span>
                  </div>
                </div>

                {/* Visual Mockup Frame */}
                <div className="my-6 relative aspect-[16/9] rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] overflow-hidden flex items-center justify-center p-4">
                  <Image
                    src={activePillar.image}
                    alt={activePillar.title[lang]}
                    fill
                    unoptimized
                    className="object-contain p-3 sm:p-5"
                    sizes="(max-width: 1024px) 100vw, 55vw"
                  />
                </div>

                {/* Preview Narrative & Action */}
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] mb-1.5">
                      {activePillar.previewTitle[lang]}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      {activePillar.previewDesc[lang]}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[var(--border-subtle)]">
                    <div className="flex flex-wrap items-center gap-2">
                      {activePillar.tags[lang].map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] text-[var(--text-secondary)]"
                        >
                          <CheckCircle2 className="w-3 h-3 text-[#C6A66B]" />
                          <span>{tag}</span>
                        </span>
                      ))}
                    </div>

                    <Link
                      href={activePillar.href}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C6A66B] hover:text-[#D8BC84] transition-colors shrink-0"
                    >
                      <span>
                        {isArabic ? "استكشف التخصص" : "Explore Discipline"}
                      </span>
                      <ArrowUpRight
                        className={cn(
                          "w-4 h-4",
                          isArabic && "rotate-[-90deg]"
                        )}
                      />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
