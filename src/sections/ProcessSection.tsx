"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Container, SectionHeader, Reveal, SpotlightCard } from "@/components/ui";
import { useLanguage } from "@/hooks";
import { cn } from "@/lib/utils";

export function ProcessSection() {
  const { lang } = useLanguage();
  const isArabic = lang === "ar";
  const shouldReduceMotion = useReducedMotion();

  const steps = [
    {
      number: "01",
      title: { ar: "فهم المتطلبات وتحديد الهدف", en: "Understanding Requirements" },
      desc: {
        ar: "نستمع إليك بدقة لفهم طبيعة نشاطك ومتطلبات الخدمة والنتائج التي تود تحقيقها.",
        en: "We listen attentively to understand your goals, target audience, and exact service needs.",
      },
    },
    {
      number: "02",
      title: { ar: "التصميم والتخطيط الأولي", en: "Planning & Design Mockup" },
      desc: {
        ar: "نحدد خطة العمل ونقدم لك نماذج وتصاميم مبدئية قبل بدء البرمجة أو الإنتاج الفعلي.",
        en: "We draft a clear execution roadmap and initial design mockups before development or production.",
      },
    },
    {
      number: "03",
      title: { ar: "التطوير والتنفيذ المتقن", en: "Development & Build" },
      desc: {
        ar: "ننفذ العمل باحترافية عالية مع الاهتمام بأدق التفاصيل والسرعة والتوافق مع الجوال.",
        en: "We build and execute the service with high attention to performance, speed, and responsiveness.",
      },
    },
    {
      number: "04",
      title: { ar: "المراجعة والتسليم النهائي", en: "Review & Launch" },
      desc: {
        ar: "نراجع معك النتائج بدقة، ونجري أي تعديلات مطلوبة، ونسلمك المشروع جاهزاً للاستخدام.",
        en: "We review the deliverables with you, make necessary adjustments, and hand over a ready-to-use result.",
      },
    },
  ];

  return (
    <section className="py-20 md:py-32 border-t border-[var(--border-subtle)] relative transition-colors overflow-hidden">
      <Container>
        <Reveal>
          <SectionHeader
            badge={isArabic ? "طريقة العمل" : "OUR PROCESS"}
            title={
              isArabic
                ? "خطوات واضحة ومباشرة لتنفيذ طلبك"
                : "Clear & Direct Steps to Bring Your Project to Life"
            }
            subtitle={
              isArabic
                ? "نحرص على الوضوح في كل مرحلة، من أول تواصل وحتى تسليم العمل النهائي بجودة ترضيك."
                : "We prioritize clarity and precision at every stage, from first consultation to final delivery."
            }
          />
        </Reveal>

        <div className="relative">
          {/* Animated Desktop Connecting Gold Progress Line */}
          <div
            className="hidden lg:block absolute top-11 inset-x-12 h-px bg-[var(--border-subtle)]"
            aria-hidden="true"
          >
            <motion.div
              initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className={cn(
                "h-full w-full bg-gradient-to-r from-[#C6A66B]/40 via-[#C6A66B] to-[#C6A66B]/40",
                isArabic ? "origin-right" : "origin-left"
              )}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7 relative z-10">
            {steps.map((step, idx) => (
              <Reveal key={step.number} delay={idx * 0.1}>
                <div className="flex flex-col h-full">
                  {/* Timeline Step Node */}
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-11 h-11 rounded-full border border-[#C6A66B]/50 bg-[var(--bg-surface)] flex items-center justify-center shadow-[0_0_20px_rgba(198,166,107,0.14)] shrink-0">
                      <span className="font-mono text-sm font-black text-[#C6A66B]">
                        {step.number}
                      </span>
                    </div>
                    <div className="h-px flex-1 bg-[var(--border-subtle)] lg:hidden" />
                  </div>

                  {/* Step Card */}
                  <SpotlightCard className="flex-1 p-6 sm:p-7 flex flex-col justify-between">
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)] mb-2.5 group-hover:text-[#C6A66B] transition-colors">
                        {step.title[lang]}
                      </h3>
                      <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                        {step.desc[lang]}
                      </p>
                    </div>
                  </SpotlightCard>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
