"use client";

import React from "react";
import { Sparkles } from "lucide-react";
import { useLanguage } from "@/hooks";

const MARQUEE_ITEMS = [
  { ar: "تطوير المواقع الإلكترونية", en: "Website Design & Development" },
  { ar: "تطوير تطبيقات الويب", en: "Web Applications Development" },
  { ar: "تطوير البرمجيات والأنظمة", en: "Software & Systems Engineering" },
  { ar: "الذكاء الاصطناعي والأتمتة", en: "AI & Automation Solutions" },
  { ar: "التصميم الجرافيكي والهويات", en: "Graphic Design & Brand Identity" },
  { ar: "خدمات الطباعة الفاخرة", en: "Luxury Printing Services" },
  { ar: "الهدايا الدعائية والتنفيذية", en: "Executive Promotional Gifts" },
];

export function MarqueeStrip() {
  const { lang, dir } = useLanguage();

  const renderTrackItems = (prefix: string) =>
    MARQUEE_ITEMS.map((item, idx) => (
      <div
        key={`${prefix}-${idx}`}
        dir={dir}
        className="flex items-center gap-6 px-5 shrink-0"
      >
        <span className="text-xs sm:text-sm font-bold tracking-wide text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap">
          {item[lang]}
        </span>
        <Sparkles
          className="w-3.5 h-3.5 text-[#C6A66B] shrink-0 opacity-85"
          aria-hidden="true"
        />
      </div>
    ));

  return (
    <section
      aria-label={lang === "ar" ? "التخصصات الأساسية" : "Core Disciplines"}
      className="w-full border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 py-4 overflow-hidden select-none"
    >
      <div
        dir="ltr"
        className="mc-marquee-container relative w-full overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%)",
        }}
      >
        <div className="mc-marquee-track">
          <div className="flex items-center shrink-0">
            {renderTrackItems("track-a")}
          </div>
          <div className="flex items-center shrink-0" aria-hidden="true">
            {renderTrackItems("track-b")}
          </div>
        </div>
      </div>
    </section>
  );
}
