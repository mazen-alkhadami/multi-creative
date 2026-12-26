"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Container, Badge, Reveal, SpotlightCard } from "@/components/ui";
import { blogPosts } from "@/data/blogData";
import { useLanguage } from "@/hooks";
import { ArrowUpRight, ArrowRight, ArrowLeft, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

export function HomeBlogSection() {
  const { lang } = useLanguage();
  const isArabic = lang === "ar";
  const featuredArticles = blogPosts.slice(0, 3);

  return (
    <section className="py-20 md:py-28 border-t border-[var(--border-subtle)] bg-transparent overflow-hidden">
      <Container>
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <Badge variant="gold" size="sm" className="mb-3">
                {isArabic ? "رؤى وأبحاث هندسية" : "Architectural Perspectives"}
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-black text-[var(--text-primary)] tracking-tight">
                {isArabic
                  ? "أحدث المقالات في التقنية والفخامة"
                  : "Latest Essays on Speed & Design"}
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C6A66B] hover:text-[#D8BC84] transition-colors group"
            >
              <span>
                {isArabic ? "استعراض كافة المقالات" : "Explore All Articles"}
              </span>
              {isArabic ? (
                <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
              ) : (
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              )}
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {featuredArticles.map((post, idx) => (
            <Reveal key={post.slug} delay={idx * 0.08}>
              <SpotlightCard className="h-full flex flex-col justify-between">
                <div>
                  <div className="relative aspect-[16/10] bg-[var(--bg-surface-elevated)] overflow-hidden border-b border-[var(--border-subtle)]">
                    <Image
                      src={post.coverImage}
                      alt={post.title[lang]}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute top-3 start-3 z-10">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#111111]/90 text-[10px] text-[#D8BC84] border border-[#C6A66B]/40 font-semibold shadow-sm">
                        {post.category[lang]}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-2 text-[11px] text-[var(--text-muted)] mb-2">
                      <Clock className="w-3 h-3" />
                      <span>{post.readTime[lang]}</span>
                      <span>•</span>
                      <span>{post.date}</span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)] group-hover:text-[#C6A66B] transition-colors line-clamp-2 mb-3 leading-snug">
                      <Link href={`/blog/${post.slug}`}>
                        {post.title[lang]}
                      </Link>
                    </h3>

                    <p className="text-xs text-[var(--text-secondary)] line-clamp-2 mb-4 leading-relaxed">
                      {post.summary[lang]}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-4 border-t border-[var(--border-subtle)]/60 mt-auto flex items-center justify-between">
                  <span className="text-[11px] text-[var(--text-muted)] line-clamp-1">
                    {post.author[lang]}
                  </span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#C6A66B] hover:text-[#D8BC84] transition-colors"
                  >
                    <span>{isArabic ? "قراءة" : "Read"}</span>
                    <ArrowUpRight
                      className={cn(
                        "w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
                        isArabic && "rotate-[-90deg] group-hover:-translate-x-0.5"
                      )}
                    />
                  </Link>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
