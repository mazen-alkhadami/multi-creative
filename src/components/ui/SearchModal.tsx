"use client";

import React, { useState, useEffect, useMemo, useRef, useCallback, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  X,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  FileText,
  HelpCircle,
  Layers,
  Calculator,
  Printer,
  FileEdit,
  Compass,
} from "lucide-react";
import { servicesData } from "@/data/servicesData";
import { getPublicProjects, ExtendedPortfolioItem } from "@/lib/data/projects";
import { blogPosts } from "@/data/blogData";
import { faqData } from "@/data/faqData";
import { useLanguage } from "@/hooks";
import { cn } from "@/lib/utils";

export interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type SearchCategory = "page" | "tool" | "service" | "portfolio" | "blog" | "faq";

interface SearchResultItem {
  id: string;
  title: string;
  subtitle: string;
  category: SearchCategory;
  url: string;
}

function HighlightMatch({ text, query }: { text: string; query: string }) {
  const q = query.trim();
  if (!q) return <>{text}</>;
  const idx = text.toLowerCase().indexOf(q.toLowerCase());
  if (idx === -1) return <>{text}</>;

  const before = text.slice(0, idx);
  const match = text.slice(idx, idx + q.length);
  const after = text.slice(idx + q.length);

  return (
    <>
      {before}
      <mark className="bg-[#C6A66B]/25 text-[#C6A66B] rounded px-0.5 font-bold">
        {match}
      </mark>
      {after}
    </>
  );
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const router = useRouter();
  const { lang } = useLanguage();
  const isArabic = lang === "ar";

  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [publishedProjects, setPublishedProjects] = useState<ExtendedPortfolioItem[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    getPublicProjects()
      .then((list) => {
        if (active) setPublishedProjects(list);
      })
      .catch(() => {
        if (active) setPublishedProjects([]);
      });
    return () => {
      active = false;
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 60);
      document.body.style.overflow = "hidden";
      return () => {
        clearTimeout(timer);
        document.body.style.overflow = "unset";
      };
    }
  }, [isOpen]);

  const staticPages: SearchResultItem[] = useMemo(
    () => [
      {
        id: "page-about",
        title: isArabic ? "من نحن — MULTI CREATIVES" : "About MULTI CREATIVES",
        subtitle: isArabic ? "فلسفة العمل والرؤية والرسالة" : "Practice philosophy, vision & craft",
        category: "page",
        url: "/about",
      },
      {
        id: "page-services",
        title: isArabic ? "جميع الخدمات السبع" : "All 7 Core Services",
        subtitle: isArabic ? "استعراض التخصصات التقنية والإبداعية" : "Explore all creative & engineering disciplines",
        category: "page",
        url: "/services",
      },
      {
        id: "page-portfolio",
        title: isArabic ? "معرض الأعمال ودراسات الحالة" : "Portfolio & Case Studies",
        subtitle: isArabic ? "استعراض المشاريع المنجزة" : "Browse published projects",
        category: "page",
        url: "/portfolio",
      },
      {
        id: "page-contact",
        title: isArabic ? "تواصل معنا" : "Contact Us",
        subtitle: isArabic ? "واتساب والبريد الإلكتروني ونموذج التواصل" : "WhatsApp, email & inquiry form",
        category: "page",
        url: "/contact",
      },
    ],
    [isArabic]
  );

  const interactiveTools: SearchResultItem[] = useMemo(
    () => [
      {
        id: "tool-request",
        title: isArabic ? "طلب خدمة مباشرة" : "Request a Service",
        subtitle: isArabic ? "نموذج موجز المشروع وإرسال عبر واتساب" : "Guided project brief & WhatsApp dispatch",
        category: "tool",
        url: "/request-project",
      },
      {
        id: "tool-quote",
        title: isArabic ? "مقدّر نطاق العمل" : "Scope Estimator",
        subtitle: isArabic ? "حساب نطاق المشروع والجدول الزمني" : "Estimate timeline and deliverables",
        category: "tool",
        url: "/quote-builder",
      },
      {
        id: "tool-print",
        title: isArabic ? "حاسبة مواصفات الطباعة" : "Print Configurator",
        subtitle: isArabic ? "اختيار الخامات والمقاسات والتشطيبات" : "Configure paper, finishes & quantities",
        category: "tool",
        url: "/print-configurator",
      },
    ],
    [isArabic]
  );

  const searchResults = useMemo<SearchResultItem[]>(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      return [...interactiveTools, ...staticPages.slice(0, 2)];
    }

    const results: SearchResultItem[] = [];

    staticPages.forEach((p) => {
      if (
        p.title.toLowerCase().includes(trimmed) ||
        p.subtitle.toLowerCase().includes(trimmed)
      ) {
        results.push(p);
      }
    });

    interactiveTools.forEach((t) => {
      if (
        t.title.toLowerCase().includes(trimmed) ||
        t.subtitle.toLowerCase().includes(trimmed)
      ) {
        results.push(t);
      }
    });

    servicesData.forEach((s) => {
      if (
        s.title.ar.toLowerCase().includes(trimmed) ||
        s.title.en.toLowerCase().includes(trimmed) ||
        s.shortDescription.ar.toLowerCase().includes(trimmed) ||
        s.shortDescription.en.toLowerCase().includes(trimmed)
      ) {
        results.push({
          id: `service-${s.slug}`,
          title: s.title[lang],
          subtitle: s.shortDescription[lang],
          category: "service",
          url: `/services/${s.slug}`,
        });
      }
    });

    publishedProjects.forEach((p) => {
      if (
        p.title.ar.toLowerCase().includes(trimmed) ||
        p.title.en.toLowerCase().includes(trimmed) ||
        p.summary.ar.toLowerCase().includes(trimmed) ||
        p.summary.en.toLowerCase().includes(trimmed) ||
        p.categoryName.ar.toLowerCase().includes(trimmed) ||
        p.categoryName.en.toLowerCase().includes(trimmed) ||
        p.tools.some((t) => t.toLowerCase().includes(trimmed))
      ) {
        results.push({
          id: `portfolio-${p.slug}`,
          title: p.title[lang],
          subtitle: `${p.categoryName[lang]} • ${p.tools.slice(0, 2).join(", ")}`,
          category: "portfolio",
          url: `/portfolio/${p.slug}`,
        });
      }
    });

    blogPosts.forEach((b) => {
      if (
        b.title.ar.toLowerCase().includes(trimmed) ||
        b.title.en.toLowerCase().includes(trimmed) ||
        b.summary.ar.toLowerCase().includes(trimmed) ||
        b.summary.en.toLowerCase().includes(trimmed)
      ) {
        results.push({
          id: `blog-${b.slug}`,
          title: b.title[lang],
          subtitle: b.category[lang],
          category: "blog",
          url: `/blog/${b.slug}`,
        });
      }
    });

    faqData.forEach((f) => {
      if (
        f.question.ar.toLowerCase().includes(trimmed) ||
        f.question.en.toLowerCase().includes(trimmed) ||
        f.answer.ar.toLowerCase().includes(trimmed) ||
        f.answer.en.toLowerCase().includes(trimmed)
      ) {
        results.push({
          id: `faq-${f.id}`,
          title: f.question[lang],
          subtitle: f.answer[lang].slice(0, 80) + "...",
          category: "faq",
          url: `/faq`,
        });
      }
    });

    return results.slice(0, 12);
  }, [query, lang, publishedProjects, staticPages, interactiveTools]);

  const handleClose = useCallback(() => {
    setQuery("");
    setActiveIndex(0);
    onClose();
  }, [onClose]);

  const handleSelect = useCallback(
    (url: string) => {
      setQuery("");
      setActiveIndex(0);
      onClose();
      router.push(url);
    },
    [onClose, router]
  );

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
      } else if (e.key === "ArrowDown" && searchResults.length > 0) {
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % searchResults.length);
      } else if (e.key === "ArrowUp" && searchResults.length > 0) {
        e.preventDefault();
        setActiveIndex((prev) => (prev - 1 + searchResults.length) % searchResults.length);
      } else if (e.key === "Enter" && searchResults[activeIndex]) {
        e.preventDefault();
        handleSelect(searchResults[activeIndex].url);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, searchResults, activeIndex, handleClose, handleSelect]);

  const getCategoryIcon = (cat: SearchCategory, id?: string) => {
    if (cat === "tool") {
      if (id === "tool-quote") return <Calculator className="w-4 h-4 text-[#C6A66B]" />;
      if (id === "tool-print") return <Printer className="w-4 h-4 text-[#C6A66B]" />;
      return <FileEdit className="w-4 h-4 text-[#C6A66B]" />;
    }
    switch (cat) {
      case "page":
        return <Compass className="w-4 h-4 text-[#C6A66B]" />;
      case "service":
        return <Layers className="w-4 h-4 text-[#C6A66B]" />;
      case "portfolio":
        return <Briefcase className="w-4 h-4 text-[#C6A66B]" />;
      case "blog":
        return <BookOpen className="w-4 h-4 text-[#C6A66B]" />;
      case "faq":
        return <HelpCircle className="w-4 h-4 text-[#C6A66B]" />;
      default:
        return <FileText className="w-4 h-4 text-[#C6A66B]" />;
    }
  };

  const getCategoryLabel = (cat: SearchCategory) => {
    switch (cat) {
      case "page":
        return isArabic ? "صفحة" : "Page";
      case "tool":
        return isArabic ? "أداة تفاعلية" : "Tool";
      case "service":
        return isArabic ? "خدمة" : "Service";
      case "portfolio":
        return isArabic ? "مشروع" : "Project";
      case "blog":
        return isArabic ? "مقال" : "Article";
      case "faq":
        return isArabic ? "سؤال شائع" : "FAQ";
    }
  };

  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  if (!isClient) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette Search"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[9999] flex items-start justify-center pt-16 sm:pt-20 px-4 bg-black/80 backdrop-blur-md"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-2xl rounded-2xl border border-[#C6A66B]/30 bg-[var(--bg-surface)] shadow-2xl overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Input Bar */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)]">
              <Search className="w-5 h-5 text-[#C6A66B] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder={
                  isArabic
                    ? "ابحث في الصفحات، الخدمات، المشاريع، والأدوات..."
                    : "Search pages, services, portfolio, and tools..."
                }
                className="flex-1 bg-transparent border-none text-[var(--text-primary)] placeholder-[var(--text-muted)] text-sm focus:outline-none min-w-0"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setActiveIndex(0);
                  }}
                  className="text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] shrink-0"
                >
                  {isArabic ? "مسح" : "Clear"}
                </button>
              )}
              <button
                type="button"
                onClick={handleClose}
                className="p-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--text-primary)] shrink-0"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[60vh] overflow-y-auto p-3 space-y-1">
              {query.trim() === "" && (
                <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#C6A66B]">
                  {isArabic ? "اختصارات سريعة" : "Quick Actions"}
                </div>
              )}

              {searchResults.length > 0 ? (
                searchResults.map((result, idx) => {
                  const isSelected = idx === activeIndex;
                  return (
                    <button
                      key={result.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => handleSelect(result.url)}
                      className={cn(
                        "w-full p-3 rounded-xl border text-start flex items-center justify-between gap-4 transition-all cursor-pointer",
                        isSelected
                          ? "border-[#C6A66B]/45 bg-[var(--bg-surface-elevated)]"
                          : "border-transparent hover:bg-[var(--bg-surface-elevated)]/60"
                      )}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={cn(
                            "p-2 rounded-lg border shrink-0 transition-colors",
                            isSelected
                              ? "bg-[#C6A66B]/15 border-[#C6A66B]/40"
                              : "bg-[var(--bg-surface-elevated)] border-[var(--border-subtle)]"
                          )}
                        >
                          {getCategoryIcon(result.category, result.id)}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 mb-0.5">
                            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#C6A66B]">
                              {getCategoryLabel(result.category)}
                            </span>
                          </div>
                          <div className="text-sm font-bold text-[var(--text-primary)] truncate">
                            <HighlightMatch text={result.title} query={query} />
                          </div>
                          <div className="text-xs text-[var(--text-muted)] truncate">
                            <HighlightMatch text={result.subtitle} query={query} />
                          </div>
                        </div>
                      </div>

                      <ArrowUpRight
                        className={cn(
                          "w-4 h-4 shrink-0 transition-colors",
                          isSelected ? "text-[#C6A66B]" : "text-[var(--text-muted)]",
                          isArabic && "rotate-[-90deg]"
                        )}
                      />
                    </button>
                  );
                })
              ) : (
                <div className="p-8 text-center text-xs text-[var(--text-muted)]">
                  {isArabic
                    ? `لم يتم العثور على أي نتائج مطابقة لـ "${query}"`
                    : `No results found matching "${query}"`}
                </div>
              )}
            </div>

            {/* Footer Keyboard Hints */}
            <div className="px-5 py-3 border-t border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--text-muted)]">
              <div className="flex items-center gap-3">
                <span>
                  <kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-subtle)] font-mono text-[10px]">
                    ↑↓
                  </kbd>{" "}
                  {isArabic ? "للتنقل" : "Navigate"}
                </span>
                <span>
                  <kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-subtle)] font-mono text-[10px]">
                    ↵
                  </kbd>{" "}
                  {isArabic ? "للفتح" : "Open"}
                </span>
                <span>
                  <kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-subtle)] font-mono text-[10px]">
                    ESC
                  </kbd>{" "}
                  {isArabic ? "للإغلاق" : "Close"}
                </span>
              </div>
              <span className="font-mono text-[10px] text-[#C6A66B]">
                MULTI CREATIVES
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
