"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { Container, SectionHeader, SpotlightCard, Reveal } from "@/components/ui";
import { useLanguage } from "@/hooks";
import {
  ArrowUpRight,
  Layers,
  Globe2,
  Sparkles,
  Gauge,
  Gem,
  Languages,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";

function AnimatedCounter({
  target,
  suffix = "",
  padZero = false,
}: {
  target: number;
  suffix?: string;
  padZero?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const shouldReduceMotion = useReducedMotion();
  const [display, setDisplay] = useState<number>(target);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (!isInView || hasAnimated || shouldReduceMotion) return;
    const controls = animate(0, target, {
      duration: 1.1,
      ease: "easeOut",
      onUpdate: (latest) => setDisplay(Math.round(latest)),
      onComplete: () => {
        setDisplay(target);
        setHasAnimated(true);
      },
    });
    return () => controls.stop();
  }, [isInView, target, hasAnimated, shouldReduceMotion]);

  const formatted = padZero && display < 10 ? `0${display}` : `${display}`;

  return (
    <span ref={ref} className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  );
}

export function CoreCapabilitiesSection() {
  const { lang } = useLanguage();
  const isArabic = lang === "ar";

  const edgeItems = [
    {
      span: "md:col-span-7",
      icon: Gauge,
      title: {
        ar: "سرعة الهندسة والأداء الفائق",
        en: "Engineering Speed & Sub-Second Delivery",
      },
      description: {
        ar: "نبني منصات رقمية بهيكلة نظيفة وتحميل فوري، خالية من التضخم البرمجي، ومهيأة للعمل بثبات على مختلف الأجهزة والشبكات.",
        en: "We engineer lean, sub-second digital platforms free of template bloat, optimized for stability across every device and viewport.",
      },
      tags: isArabic
        ? ["Next.js App Router", "أداء فائق", "بنية معيارية"]
        : ["Next.js App Router", "Sub-Second Load", "Modular Code"],
    },
    {
      span: "md:col-span-5",
      icon: Gem,
      title: {
        ar: "فخامة هادئة وتفاصيل متقنة",
        en: "Quiet Luxury & Bespoke Craft",
      },
      description: {
        ar: "تصميم بصري مدروس يوازن بين الفراغ، والتباين اللوني المريح، والخطوط الراقية دون ضجيج بصري.",
        en: "Deliberate visual hierarchy balancing negative space, refined contrast, and bespoke typography without visual clutter.",
      },
      tags: isArabic
        ? ["هوية راقية", "توازن بصري", "تفاصيل دقيقة"]
        : ["Editorial UI", "Custom Tokens", "Visual Restraint"],
    },
    {
      span: "md:col-span-5",
      icon: Languages,
      title: {
        ar: "دقة التوافق الثنائي (RTL / LTR)",
        en: "True Bilingual RTL / LTR Precision",
      },
      description: {
        ar: "تخطيط ثنائي الاتجاه مصمم من الجذور للعربية والإنجليزية مع توازن الارتفاعات السطرية ومنع أي تداخل أو قص.",
        en: "Bidirectional layouts engineered natively for Arabic and English with balanced line heights and zero clipping.",
      },
      tags: isArabic
        ? ["عربي RTL أصيل", "إنجليزي LTR", "خطوط متوازنة"]
        : ["Native Arabic RTL", "English LTR", "Fluid Parity"],
    },
    {
      span: "md:col-span-7",
      icon: ShieldCheck,
      title: {
        ar: "ملكية كاملة ووضوح تام في التنفيذ",
        en: "100% Ownership & Transparent Milestones",
      },
      description: {
        ar: "تستلم الشيفرات المصدرية وملفات التصميم المفتوحة بالكامل عند التسليم، وفق جدول زمني واقعي ونطاق عمل واضح.",
        en: "Receive full repository and open design-file ownership upon handover, backed by realistic timelines and clear milestones.",
      },
      tags: isArabic
        ? ["ملكية 100%", "مراحل واضحة", "دعم موثوق"]
        : ["Full Source Ownership", "Clear Milestones", "Direct Handover"],
    },
  ];

  return (
    <section className="py-20 md:py-32 border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/40 transition-colors">
      <Container>
        <Reveal>
          <SectionHeader
            badge={isArabic ? "لماذا MULTI CREATIVES" : "WHY MULTI CREATIVES"}
            title={
              isArabic
                ? "ميزة الوكالة: دقة هندسية وفخامة تنفيذية"
                : "The Agency Edge: Engineering Precision Meets Quiet Luxury"
            }
            subtitle={
              isArabic
                ? "ما يميز طريقة عملنا في كل مشروع رقمي وإبداعي من الفكرة الأولى وحتى الإطلاق."
                : "What sets our execution apart across every digital, brand, and production engagement."
            }
          />
        </Reveal>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-7">
          {edgeItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal
                key={idx}
                delay={idx * 0.07}
                className={cn("col-span-1", item.span)}
              >
                <SpotlightCard className="h-full p-7 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#C6A66B]/15 border border-[#C6A66B]/30 flex items-center justify-center text-[#C6A66B]">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-mono font-semibold tracking-wider text-[#C6A66B]">
                          0{idx + 1}
                        </span>
                      </div>
                      <Link
                        href="/about"
                        className="p-2 rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)] group-hover:text-[#C6A66B] group-hover:border-[#C6A66B]/40 transition-colors"
                        aria-label={item.title[lang]}
                      >
                        <ArrowUpRight
                          className={cn(
                            "w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
                            isArabic &&
                              "rotate-[-90deg] group-hover:-translate-x-0.5"
                          )}
                        />
                      </Link>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] mb-3 group-hover:text-[#C6A66B] transition-colors">
                      {item.title[lang]}
                    </h3>

                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-6">
                      {item.description[lang]}
                    </p>
                  </div>

                  {/* Capability Tags */}
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-[var(--border-subtle)]/60">
                    {item.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded-md text-xs font-medium bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] text-[var(--text-secondary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}

          {/* Animated Agency Metrics Bento Tile */}
          <Reveal delay={0.25} className="col-span-1 md:col-span-12">
            <SpotlightCard className="p-6 sm:p-8 bg-gradient-to-br from-[var(--bg-surface)] via-[var(--bg-surface)] to-[#C6A66B]/5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 divide-y sm:divide-y-0 sm:divide-x sm:divide-x-reverse divide-[var(--border-subtle)]">
                <div className="flex items-center gap-4 pt-2 sm:pt-0">
                  <div className="w-12 h-12 rounded-2xl bg-[#C6A66B]/15 border border-[#C6A66B]/35 flex items-center justify-center shrink-0">
                    <Layers className="w-5 h-5 text-[#C6A66B]" />
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-black text-[#C6A66B] font-mono">
                      <AnimatedCounter target={7} padZero />
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-[var(--text-secondary)]">
                      {isArabic
                        ? "تخصصات إبداعية وتقنية متكاملة"
                        : "Integrated Creative & Tech Disciplines"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 pt-5 sm:pt-0 sm:ps-8">
                  <div className="w-12 h-12 rounded-2xl bg-[#C6A66B]/15 border border-[#C6A66B]/35 flex items-center justify-center shrink-0">
                    <Globe2 className="w-5 h-5 text-[#C6A66B]" />
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-black text-[var(--text-primary)] font-mono">
                      <AnimatedCounter target={2} padZero />{" "}
                      <span className="text-sm font-bold text-[#C6A66B]">
                        RTL / LTR
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-[var(--text-secondary)]">
                      {isArabic
                        ? "توافق لغوي وبصري كامل بالعربية والإنجليزية"
                        : "Full Bilingual Arabic & English Parity"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 pt-5 sm:pt-0 sm:ps-8">
                  <div className="w-12 h-12 rounded-2xl bg-[#C6A66B]/15 border border-[#C6A66B]/35 flex items-center justify-center shrink-0">
                    <Sparkles className="w-5 h-5 text-[#C6A66B]" />
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-black text-[#C6A66B] font-mono">
                      <AnimatedCounter target={100} suffix="%" />
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-[var(--text-secondary)]">
                      {isArabic
                        ? "ملكية كاملة للأكواد وملفات التصميم"
                        : "Full Source & Asset Ownership"}
                    </p>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
