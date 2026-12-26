"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Container, Badge, Reveal, SpotlightCard } from "@/components/ui";
import { getPublicProjects, ExtendedPortfolioItem } from "@/lib/data/projects";
import { useLanguage } from "@/hooks";
import { ArrowUpRight, ArrowRight, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

export function HomePortfolioSection() {
  const { lang } = useLanguage();
  const isArabic = lang === "ar";
  const [items, setItems] = useState<ExtendedPortfolioItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    async function load() {
      try {
        const live = await getPublicProjects();
        if (isMounted) {
          setItems(live.slice(0, 3));
        }
      } catch {
        if (isMounted) {
          setItems([]);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }
    load();
    return () => {
      isMounted = false;
    };
  }, []);

  if (!loading && items.length === 0) {
    return null;
  }

  return (
    <section className="py-20 md:py-28 border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/45">
      <Container>
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <Badge variant="gold" size="sm" className="mb-3">
                {isArabic ? "أعمال مختارة" : "Selected Works"}
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-black text-[var(--text-primary)] tracking-tight">
                {isArabic ? "نماذج من أعمالنا وتصاميمنا" : "Preview of Our Works"}
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C6A66B] hover:text-[#D8BC84] transition-colors group"
            >
              <span>
                {isArabic ? "استعراض كافة الأعمال" : "Explore All Works"}
              </span>
              {isArabic ? (
                <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
              ) : (
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              )}
            </Link>
          </div>
        </Reveal>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden animate-pulse"
              >
                <div className="aspect-[16/10] bg-[var(--bg-surface-elevated)]" />
                <div className="p-6 space-y-3">
                  <div className="h-3 w-20 rounded bg-[var(--bg-surface-elevated)]" />
                  <div className="h-5 w-3/4 rounded bg-[var(--bg-surface-elevated)]" />
                  <div className="h-3 w-full rounded bg-[var(--bg-surface-elevated)]" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {items.map((item, idx) => (
              <Reveal key={item.slug} delay={idx * 0.08}>
                <SpotlightCard className="h-full flex flex-col justify-between">
                  <div>
                    <div className="relative aspect-[16/10] bg-[var(--bg-surface-elevated)] overflow-hidden border-b border-[var(--border-subtle)]">
                      <Image
                        src={item.coverImage}
                        alt={item.title[lang]}
                        fill
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                      <div className="absolute top-3 start-3 flex items-center gap-1.5 z-10">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#111111]/90 text-[10px] font-mono text-[#C6A66B] border border-[#C6A66B]/35 font-bold shadow-sm">
                          {item.number}
                        </span>
                        {item.isConcept === true && (
                          <span className="px-2.5 py-0.5 rounded-full bg-[#111111]/90 text-[10px] font-bold text-[#D8BC84] border border-[#C6A66B]/40 shadow-sm">
                            {isArabic ? "عمل تجريبي (Concept)" : "Concept"}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="p-6">
                      <span className="text-[11px] font-semibold text-[#C6A66B] uppercase tracking-wider block mb-1">
                        {item.categoryName[lang]}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)] group-hover:text-[#C6A66B] transition-colors line-clamp-2 mb-3">
                        <Link href={`/portfolio/${item.slug}`}>
                          {item.title[lang]}
                        </Link>
                      </h3>
                      <p className="text-xs text-[var(--text-secondary)] line-clamp-2 mb-4 leading-relaxed">
                        {item.summary[lang]}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-4 border-t border-[var(--border-subtle)]/60 mt-auto flex items-center justify-between">
                    <span className="text-[11px] font-mono text-[var(--text-muted)]">
                      {item.year}
                    </span>
                    <Link
                      href={`/portfolio/${item.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[var(--text-primary)] group-hover:text-[#C6A66B] transition-colors"
                    >
                      <span>{isArabic ? "استكشف" : "Explore"}</span>
                      <ArrowUpRight
                        className={cn(
                          "w-3.5 h-3.5 text-[#C6A66B] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
                          isArabic && "rotate-[-90deg] group-hover:-translate-x-0.5"
                        )}
                      />
                    </Link>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
