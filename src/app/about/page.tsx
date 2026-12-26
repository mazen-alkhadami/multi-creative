"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Container, Badge, Button, Reveal, SpotlightCard } from "@/components/ui";
import { servicesData } from "@/data/servicesData";
import { CONTACT_CONFIG } from "@/data/contactConfig";
import { useLanguage } from "@/hooks";
import {
  Sparkles,
  Target,
  Compass,
  Layers,
  ArrowUpRight,
  ShieldCheck,
  FileCode,
  Clock,
  MessageCircle,
  CheckCircle2,
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function AboutPage() {
  const { lang } = useLanguage();
  const isArabic = lang === "ar";
  const [activePrincipleIdx, setActivePrincipleIdx] = useState(0);

  const methodologySteps = [
    {
      step: "01",
      title: isArabic ? "الاستيعاب والتدقيق" : "Scoping & Understanding",
      desc: isArabic
        ? "الاستماع الدقيق لمتطلبات مشروعك، وتحليل الأهداف الفنية والتسويقية وتحديد نطاق العمل بوضوح."
        : "Active listening to understand your project vision, target audience, and precise technical scope.",
    },
    {
      step: "02",
      title: isArabic ? "التخطيط والتصميم" : "Architecture & Design",
      desc: isArabic
        ? "رسم مخططات تجربة المستخدم، واختيار الأنماط البصرية والخطوط والألوان المتناسقة مع هوية العمل."
        : "Crafting structural wireframes, UX flows, and bespoke aesthetic palettes aligned with your brand.",
    },
    {
      step: "03",
      title: isArabic ? "التنفيذ الهندسي والإنتاجي" : "Engineering & Production",
      desc: isArabic
        ? "برمجة الواجهات بأحدث التقنيات السريعة، أو تجهيز ملفات الطباعة والإنتاج وفق أعلى المعايير الفنية."
        : "Developing clean, performant codebases or preparing press-ready vector assets with precision.",
    },
    {
      step: "04",
      title: isArabic ? "المراجعة والتسليم" : "Review & Full Handover",
      desc: isArabic
        ? "فحص شامل للمخرجات على مختلف الشاشات، وتسليم الأصول والملفات المصدرية الكاملة للعميل."
        : "Rigorous testing across viewports, final refinement, and 100% transfer of all source files.",
    },
  ];

  const principles = [
    {
      id: "clarity",
      number: "01",
      icon: ShieldCheck,
      title: isArabic ? "الوضوح والشفافية" : "Clarity & Transparency",
      desc: isArabic
        ? "تحديد مسبق ودقيق لنطاق العمل والمتطلبات دون بنود مبهمة أو مفاجآت غير متوقعة."
        : "Pre-defined project milestones and requirements with zero ambiguity or hidden clauses.",
      highlights: isArabic
        ? ["نطاق عمل موثق", "تحديثات دورية واضحة", "تقدير واقعي للوقت"]
        : ["Documented Scope", "Clear Progress Updates", "Realistic Timelines"],
    },
    {
      id: "ownership",
      number: "02",
      icon: FileCode,
      title: isArabic ? "ملكية الأصول 100%" : "Full Asset Ownership",
      desc: isArabic
        ? "جميع الأكواد المصدرية، ملفات التصميم المفتوحة، والأصول الإنتاجية تُسلم بالكامل وتكون ملكاً للمشروع."
        : "You receive complete ownership of all repository code, open vector design files, and production assets.",
      highlights: isArabic
        ? ["مستودع الكود الكامل", "ملفات التصميم المفتوحة", "صلاحيات إدارة كاملة"]
        : ["Full Code Repository", "Open Vector Assets", "Full Admin Control"],
    },
    {
      id: "schedule",
      number: "03",
      icon: Clock,
      title: isArabic ? "احترام الجداول الزمنية" : "Realistic Schedules",
      desc: isArabic
        ? "وضع خطط تنفيذ منطقية ومدروسة والالتزام بمواعيد الإنجاز المتفق عليها دون وعود غير واقعية."
        : "Constructing realistic schedules and honoring delivery commitments without speculative promises.",
      highlights: isArabic
        ? ["مراحل تسليم محددة", "اختبار قبل الإطلاق", "التزام بالمواعيد"]
        : ["Phased Deliverables", "Pre-Launch QA", "Deadline Reliability"],
    },
    {
      id: "unified",
      number: "04",
      icon: Layers,
      title: isArabic ? "تكامل التخصصات" : "Unified Capabilities",
      desc: isArabic
        ? "الجمع بين تصميم وتطوير المواقع والبرمجيات، والإنتاج الملموس للمطبوعات والهدايا في مسار متناسق واحد."
        : "Bridging modern digital software engineering and tactile print/merchandise in one coherent workflow.",
      highlights: isArabic
        ? ["اتساق الهوية الرقمية", "جاهزية الطباعة الفاخرة", "نقطة تواصل واحدة"]
        : ["Digital Consistency", "Print-Ready Standards", "Single Creative Partner"],
    },
  ];

  const activePrinciple = principles[activePrincipleIdx] || principles[0];
  const ActivePrincipleIcon = activePrinciple.icon;

  return (
    <div className="py-12 md:py-20 overflow-x-clip">
      <Container className="space-y-24 md:space-y-32">
        {/* 1. Editorial Hero & Manifesto */}
        <section className="relative pt-4">
          <Reveal>
            <div className="max-w-4xl">
              <Badge variant="gold" size="md" className="mb-6">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#C6A66B]" />
                  <span>{isArabic ? "عن MULTI CREATIVES" : "About MULTI CREATIVES"}</span>
                </span>
              </Badge>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[var(--text-primary)] tracking-tight leading-[1.18] mb-6">
                {isArabic ? (
                  <>
                    الإبداع والحلول الرقمية{" "}
                    <span className="text-[#C6A66B]">بمعايير الجودة والإتقان</span>
                  </>
                ) : (
                  <>
                    Creative & Digital Solutions with{" "}
                    <span className="text-[#C6A66B]">Uncompromising Craft</span>
                  </>
                )}
              </h1>

              <div className="h-px w-24 bg-gradient-to-r from-[#C6A66B] to-transparent mb-6" />

              <p className="text-base sm:text-xl text-[var(--text-secondary)] leading-relaxed max-w-3xl mb-8">
                {isArabic
                  ? "MULTI CREATIVES مبادرة عمل مهنية متخصصة في تقديم الحلول الرقمية والإبداعية المتكاملة. نجمع بين جماليات التصميم العصري، وكفاءة الهندسة البرمجية، ودقة الإنتاج الملموس للمطبوعات والهدايا، لتمكين أصحاب المشاريع من إبراز أعمالهم بمظهر احترافي ومميز."
                  : "MULTI CREATIVES is a dedicated professional practice providing integrated creative and digital solutions. We unite modern aesthetic design, robust software engineering, and artisanal print and merchandise production to empower forward-thinking ventures."}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Button
                  href="/request-project"
                  size="md"
                  variant="primary"
                  icon={
                    <ArrowUpRight
                      className={cn("w-4 h-4", isArabic && "rotate-[-90deg]")}
                    />
                  }
                >
                  {isArabic ? "طلب خدمة مباشرة" : "Request a Service"}
                </Button>
                <Button href="/services" size="md" variant="secondary">
                  {isArabic ? "استكشف خدماتنا السبع" : "Explore All 7 Services"}
                </Button>
              </div>
            </div>
          </Reveal>

          {/* Editorial Stat Strip (Non-Boxy Hairline Bar) */}
          <Reveal delay={0.1}>
            <div className="mt-14 pt-8 border-t border-b border-[var(--border-subtle)] py-8 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              <div>
                <span className="text-2xl sm:text-3xl font-black font-mono text-[#C6A66B] block">
                  07
                </span>
                <span className="text-xs sm:text-sm text-[var(--text-secondary)] font-medium">
                  {isArabic ? "تخصصات تقنية وإبداعية" : "Core Disciplines"}
                </span>
              </div>
              <div>
                <span className="text-2xl sm:text-3xl font-black font-mono text-[var(--text-primary)] block">
                  RTL / LTR
                </span>
                <span className="text-xs sm:text-sm text-[var(--text-secondary)] font-medium">
                  {isArabic ? "توافق لغوي ثنائي كامل" : "Native Bilingual Architecture"}
                </span>
              </div>
              <div>
                <span className="text-2xl sm:text-3xl font-black font-mono text-[#C6A66B] block">
                  100%
                </span>
                <span className="text-xs sm:text-sm text-[var(--text-secondary)] font-medium">
                  {isArabic ? "ملكية كاملة للمخرجات" : "Client Asset Ownership"}
                </span>
              </div>
              <div>
                <span className="text-2xl sm:text-3xl font-black font-mono text-[var(--text-primary)] block">
                  KSA · YE
                </span>
                <span className="text-xs sm:text-sm text-[var(--text-secondary)] font-medium">
                  {isArabic ? "تغطية السعودية واليمن" : "Saudi Arabia & Yemen"}
                </span>
              </div>
            </div>
          </Reveal>
        </section>

        {/* 2. Asymmetric Vision & Mission Bento */}
        <section>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Vision: Elevated Dark-Accent Editorial Surface */}
            <Reveal className="lg:col-span-7">
              <div className="h-full rounded-3xl border border-[#C6A66B]/35 bg-gradient-to-br from-[#1A1814] via-[#151515] to-[#111111] text-[#F5F1E8] p-8 sm:p-11 flex flex-col justify-between relative overflow-hidden shadow-2xl">
                <div
                  className="pointer-events-none absolute -top-20 end-0 w-72 h-72 rounded-full blur-[110px] opacity-20"
                  style={{
                    background:
                      "radial-gradient(circle, #C6A66B 0%, rgba(198,166,107,0) 70%)",
                  }}
                  aria-hidden="true"
                />
                <div className="relative z-10 space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-[#C6A66B]/15 border border-[#C6A66B]/40 flex items-center justify-center text-[#C6A66B]">
                      <Compass className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono tracking-widest text-[#C6A66B] uppercase">
                      {isArabic ? "الرؤية" : "VISION"}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#F5F1E8]">
                    {isArabic ? "رؤيتنا" : "Our Vision"}
                  </h2>
                  <p className="text-sm sm:text-base text-[#D6D1C7] leading-relaxed">
                    {isArabic
                      ? "أن نكون الوجهة الموثوقة لأصحاب المشاريع والأعمال الراغبين في الارتقاء بمظهرهم الرقمي والواقعي، من خلال بناء منصات وهويات بصرية تجمع بين البساطة الفاخرة، السرعة الفائقة، والاستقرار المستمر، وخدمة العملاء في السعودية واليمن باحترافية تامة."
                      : "To be the premier trusted partner for entrepreneurs seeking to elevate their digital and physical presence, creating enduring platforms and identities defined by quiet luxury, high performance, and reliable delivery across Saudi Arabia and Yemen."}
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Mission: Crisp Surface SpotlightCard */}
            <Reveal delay={0.1} className="lg:col-span-5">
              <SpotlightCard className="h-full rounded-3xl p-8 sm:p-10 flex flex-col justify-between">
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-[#C6A66B]/15 border border-[#C6A66B]/30 flex items-center justify-center text-[#C6A66B]">
                      <Target className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono tracking-widest text-[var(--text-tertiary)] uppercase">
                      {isArabic ? "الرسالة" : "MISSION"}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                    {isArabic ? "رسالتنا" : "Our Mission"}
                  </h2>
                  <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                    {isArabic
                      ? "تقديم خدمات إبداعية وبرمجية متقنة تترجم أفكار العميل إلى حلول عملية جاهزة للتشغيل، بالاعتماد على أحدث التقنيات وأفضل ممارسات التصميم والطباعة، مع الالتزام التام بالشفافية وجودة التنفيذ دون تعقيد غير ضروري."
                      : "To engineer purposeful creative and digital deliverables that transform client concepts into operational solutions, utilizing modern web frameworks and pre-press standards while maintaining absolute clarity and uncompromising craft."}
                  </p>
                </div>
              </SpotlightCard>
            </Reveal>
          </div>
        </section>

        {/* 3. Story & Methodology Split Section */}
        <section>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Sticky Editorial Summary */}
            <Reveal className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
              <Badge variant="gold" size="sm">
                {isArabic ? "خطوات واضحة" : "Structured Process"}
              </Badge>
              <h2 className="text-2xl sm:text-4xl font-bold text-[var(--text-primary)] leading-tight">
                {isArabic
                  ? "منهجية عملنا في تنفيذ المشاريع"
                  : "Our Working Methodology"}
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {isArabic
                  ? "نتبع مساراً عملياً من أربع مراحل مترابطة يضمن لك وضوح الرؤية قبل التنفيذ، وجودة المخرجات عند التسليم دون هدر للوقت."
                  : "A pragmatic, four-step path ensuring clarity before build and high-fidelity delivery without unnecessary delays."}
              </p>
              <div className="pt-2">
                <Button
                  href="/quote-builder"
                  variant="outline"
                  size="sm"
                  icon={
                    <ArrowUpRight
                      className={cn("w-3.5 h-3.5", isArabic && "rotate-[-90deg]")}
                    />
                  }
                >
                  {isArabic ? "جرّب مقدّر نطاق العمل" : "Try Scope Estimator"}
                </Button>
              </div>
            </Reveal>

            {/* Vertical Milestone List (Non-Uniform Cards) */}
            <div className="lg:col-span-7 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
              {methodologySteps.map((step, idx) => (
                <Reveal key={step.step} delay={idx * 0.07}>
                  <div className="py-7 sm:py-8 flex items-start gap-5 sm:gap-7 group">
                    <span className="font-mono text-xl sm:text-2xl font-black text-[#C6A66B] shrink-0 pt-0.5">
                      {step.step}
                    </span>
                    <div className="space-y-1.5">
                      <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] group-hover:text-[#C6A66B] transition-colors">
                        {step.title}
                      </h3>
                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Interactive Principles Tabbed Strip */}
        <section>
          <Reveal>
            <div className="max-w-2xl mb-10">
              <Badge variant="gold" size="sm" className="mb-3">
                {isArabic ? "معايير الجودة" : "Quality Standards"}
              </Badge>
              <h2 className="text-2xl sm:text-4xl font-bold text-[var(--text-primary)]">
                {isArabic
                  ? "ما الذي يميز طريقة تنفيذ خدماتنا"
                  : "What Distinguishes Our Delivery"}
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Principle Tabs */}
              <div className="lg:col-span-5 flex flex-col gap-2.5">
                {principles.map((p, idx) => {
                  const Icon = p.icon;
                  const active = idx === activePrincipleIdx;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setActivePrincipleIdx(idx)}
                      className={cn(
                        "w-full text-start px-5 py-4 rounded-2xl border transition-all duration-200 flex items-center justify-between gap-3 cursor-pointer",
                        active
                          ? "bg-[var(--bg-surface)] border-[#C6A66B]/60 shadow-[0_0_20px_rgba(198,166,107,0.1)]"
                          : "bg-[var(--bg-surface)]/50 border-[var(--border-subtle)] hover:bg-[var(--bg-surface)] hover:border-[#C6A66B]/35"
                      )}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div
                          className={cn(
                            "w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border",
                            active
                              ? "bg-[#C6A66B] text-[#111111] border-[#C6A66B]"
                              : "bg-[var(--bg-surface-elevated)] text-[#C6A66B] border-[var(--border-subtle)]"
                          )}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <span
                          className={cn(
                            "text-sm font-bold truncate",
                            active ? "text-[#C6A66B]" : "text-[var(--text-primary)]"
                          )}
                        >
                          {p.title}
                        </span>
                      </div>
                      <span className="text-xs font-mono text-[var(--text-tertiary)] shrink-0">
                        {p.number}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Principle Detail Panel */}
              <div className="lg:col-span-7">
                <SpotlightCard className="h-full rounded-3xl p-7 sm:p-10 flex flex-col justify-between">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activePrinciple.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.24, ease: "easeOut" }}
                      className="space-y-6"
                    >
                      <div className="flex items-center justify-between">
                        <div className="w-12 h-12 rounded-2xl bg-[#C6A66B]/15 border border-[#C6A66B]/35 flex items-center justify-center text-[#C6A66B]">
                          <ActivePrincipleIcon className="w-6 h-6" />
                        </div>
                        <span className="text-xs font-mono font-bold text-[#C6A66B]">
                          {activePrinciple.number} / 04
                        </span>
                      </div>

                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] mb-3">
                          {activePrinciple.title}
                        </h3>
                        <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                          {activePrinciple.desc}
                        </p>
                      </div>

                      <div className="pt-5 border-t border-[var(--border-subtle)] flex flex-wrap gap-2.5">
                        {activePrinciple.highlights.map((h) => (
                          <span
                            key={h}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)]"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#C6A66B]" />
                            <span>{h}</span>
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </SpotlightCard>
              </div>
            </div>
          </Reveal>
        </section>

        {/* 5. Compact 7 Disciplines Directory Strip */}
        <section>
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <Badge variant="gold" size="sm" className="mb-3">
                  {isArabic ? "التخصصات المعتمدة" : "Core Capabilities"}
                </Badge>
                <h2 className="text-2xl sm:text-4xl font-bold text-[var(--text-primary)]">
                  {isArabic
                    ? "المجالات السبعة التي نقدمها"
                    : "Our Seven Core Disciplines"}
                </h2>
              </div>
              <Link
                href="/services"
                className="text-xs font-bold text-[#C6A66B] hover:text-[#D8BC84] inline-flex items-center gap-1.5"
              >
                <span>{isArabic ? "استعراض الدليل الكامل" : "View Full Directory"}</span>
                <ArrowUpRight
                  className={cn("w-4 h-4", isArabic && "rotate-[-90deg]")}
                />
              </Link>
            </div>
          </Reveal>

          <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
            {servicesData.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="py-5 px-2 sm:px-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[var(--bg-surface)]/70 transition-colors group"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span className="font-mono text-xs font-bold text-[#C6A66B] shrink-0">
                    {service.number}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)] group-hover:text-[#C6A66B] transition-colors truncate">
                    {service.title[lang]}
                  </h3>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4 min-w-0">
                  <p className="text-xs text-[var(--text-secondary)] truncate max-w-md">
                    {service.shortDescription[lang]}
                  </p>
                  <ArrowUpRight
                    className={cn(
                      "w-4 h-4 text-[var(--text-muted)] group-hover:text-[#C6A66B] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
                      isArabic && "rotate-[-90deg] group-hover:-translate-x-0.5"
                    )}
                  />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 6. Direct Call to Action Banner */}
        <section>
          <Reveal>
            <SpotlightCard className="rounded-3xl border-[#C6A66B]/40 bg-[var(--bg-surface-elevated)] p-8 sm:p-14 text-center">
              <div className="max-w-2xl mx-auto space-y-5">
                <Badge variant="gold" size="sm">
                  {isArabic ? "ابدأ مشروعك معنا" : "Start Your Project"}
                </Badge>
                <h2 className="text-2xl sm:text-4xl font-bold text-[var(--text-primary)]">
                  {isArabic
                    ? "جاهز لمناقشة فكرة مشروعك وتحويلها إلى واقع؟"
                    : "Ready to Discuss and Bring Your Project to Life?"}
                </h2>
                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  {isArabic
                    ? "تواصل معنا مباشرة عبر واتساب أو أرسل تفاصيل طلبك من خلال النموذج المخصص وسنزودك بخطة عمل واضحة وتفاصيل دقيقة."
                    : "Connect with us on WhatsApp or submit your project brief for a clear, actionable proposal."}
                </p>
                <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
                  <Button
                    href="/request-project"
                    size="md"
                    variant="primary"
                    icon={
                      <ArrowUpRight
                        className={cn("w-4 h-4", isArabic && "rotate-[-90deg]")}
                      />
                    }
                  >
                    {isArabic ? "طلب خدمة مباشرة" : "Request a Service"}
                  </Button>
                  <a
                    href={CONTACT_CONFIG.phone.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 py-3 px-6 rounded-full bg-[#C6A66B]/15 hover:bg-[#C6A66B]/25 text-[#C6A66B] border border-[#C6A66B]/40 text-sm font-bold transition-all"
                  >
                    <MessageCircle className="w-4 h-4 text-[#C6A66B]" />
                    <span>
                      {isArabic ? "محادثة عبر واتساب" : "WhatsApp Chat"}
                    </span>
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        </section>
      </Container>
    </div>
  );
}
