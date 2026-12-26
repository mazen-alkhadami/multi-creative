"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  Menu,
  X,
  ArrowUpRight,
  Search,
  ChevronDown,
  Calculator,
  Printer,
  FileEdit,
  BookOpen,
  HelpCircle,
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { ThemeSwitcher } from "@/components/ui/ThemeSwitcher";
import { useTranslation, useLanguage, useSearch } from "@/hooks";
import { cn } from "@/lib/utils";

export function Header() {
  const { t } = useTranslation();
  const { lang } = useLanguage();
  const { openSearch } = useSearch();
  const pathname = usePathname();
  const isArabic = lang === "ar";

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreDropdownOpen, setMoreDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setMoreDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const primaryNavLinks = [
    { href: "/", label: t.nav.home },
    { href: "/about", label: t.nav.about },
    { href: "/services", label: t.nav.services },
    { href: "/portfolio", label: t.nav.portfolio },
  ];

  const moreLinks = [
    {
      href: "/request-project",
      title: isArabic ? "طلب خدمة مباشرة" : "Request a Service",
      desc: isArabic ? "تحديد متطلبات مشروعك وإرسالها مباشرة" : "Submit project requirements directly",
      icon: FileEdit,
    },
    {
      href: "/quote-builder",
      title: isArabic ? "تقدير نطاق العمل" : "Scope Estimator",
      desc: isArabic ? "تحديد الخدمات وحساب نطاق المتطلبات" : "Select deliverables and scope",
      icon: Calculator,
    },
    {
      href: "/print-configurator",
      title: isArabic ? "خيارات الطباعة" : "Print Configurator",
      desc: isArabic ? "تخصيص الخامات والمقاسات والتشطيبات" : "Configure paper, finishes & specs",
      icon: Printer,
    },
    {
      href: "/blog",
      title: t.nav.blog,
      desc: isArabic ? "مقالات ورؤى في التقنية والتصميم" : "Essays on engineering & design",
      icon: BookOpen,
    },
    {
      href: "/faq",
      title: t.nav.faq,
      desc: isArabic ? "إجابات سريعة حول آلية العمل" : "Answers on workflow & delivery",
      icon: HelpCircle,
    },
  ];

  const isMoreActive = moreLinks.some((item) => pathname === item.href || pathname.startsWith(`${item.href}/`));

  const isLinkActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300 border-b",
        scrolled
          ? "bg-[var(--header-bg)] backdrop-blur-md border-[var(--border-subtle)] shadow-md"
          : "bg-[var(--header-bg)] backdrop-blur-sm border-[var(--border-subtle)]/70"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-3">
        {/* Brand Logo */}
        <div className="flex items-center shrink-0">
          <Logo size="md" />
        </div>

        {/* Desktop Navigation Links (No Wrapping) */}
        <nav
          className="hidden lg:flex items-center gap-1 xl:gap-1.5 min-w-0"
          aria-label={isArabic ? "التنقل الرئيسي" : "Main Navigation"}
        >
          {primaryNavLinks.map((link) => {
            const active = isLinkActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0",
                  active
                    ? "text-[#C6A66B] font-bold"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#C6A66B]/12 border border-[#C6A66B]/30 -z-10"
                  />
                )}
                <span>{link.label}</span>
              </Link>
            );
          })}

          {/* More / Tools Dropdown */}
          <div className="relative shrink-0" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setMoreDropdownOpen(!moreDropdownOpen)}
              onMouseEnter={() => setMoreDropdownOpen(true)}
              className={cn(
                "relative px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-colors duration-200 flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer",
                isMoreActive || moreDropdownOpen
                  ? "text-[#C6A66B] font-bold"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              )}
              aria-expanded={moreDropdownOpen}
              aria-haspopup="true"
            >
              {isMoreActive && (
                <motion.span
                  layoutId="nav-active-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-[#C6A66B]/12 border border-[#C6A66B]/30 -z-10"
                />
              )}
              <span>{isArabic ? "أدوات والمزيد" : "More & Tools"}</span>
              <ChevronDown
                className={cn(
                  "w-3.5 h-3.5 transition-transform duration-200 text-[#C6A66B]",
                  moreDropdownOpen && "rotate-180"
                )}
              />
            </button>

            {moreDropdownOpen && (
              <div
                onMouseLeave={() => setMoreDropdownOpen(false)}
                className="absolute top-full start-0 mt-2 w-72 p-2 rounded-2xl bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] shadow-2xl backdrop-blur-xl z-50 space-y-1"
              >
                <div className="px-3 py-1.5 border-b border-[var(--border-subtle)] mb-1">
                  <span className="text-[10px] font-bold text-[#C6A66B] uppercase tracking-wider">
                    {isArabic ? "الأدوات والموارد" : "Tools & Resources"}
                  </span>
                </div>
                {moreLinks.map((item) => {
                  const Icon = item.icon;
                  const active = isLinkActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMoreDropdownOpen(false)}
                      className={cn(
                        "p-2.5 rounded-xl transition-all flex items-start gap-3 group",
                        active
                          ? "bg-[#C6A66B]/15 text-[#C6A66B]"
                          : "hover:bg-[var(--bg-surface)] text-[var(--text-primary)]"
                      )}
                    >
                      <div className="w-8 h-8 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center justify-center shrink-0 group-hover:border-[#C6A66B]/40 text-[#C6A66B] transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-bold leading-snug group-hover:text-[#C6A66B] transition-colors">
                          {item.title}
                        </div>
                        <div className="text-[11px] text-[var(--text-muted)] line-clamp-1 mt-0.5">
                          {item.desc}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* Contact Link */}
          <Link
            href="/contact"
            className={cn(
              "relative px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0",
              isLinkActive("/contact")
                ? "text-[#C6A66B] font-bold"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            )}
          >
            {isLinkActive("/contact") && (
              <motion.span
                layoutId="nav-active-pill"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                className="absolute inset-0 rounded-full bg-[#C6A66B]/12 border border-[#C6A66B]/30 -z-10"
              />
            )}
            <span>{t.nav.contact}</span>
          </Link>
        </nav>

        {/* Desktop Controls & CTA (Compact Cluster) */}
        <div className="hidden lg:flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={openSearch}
            title={isArabic ? "بحث سريع (⌘K)" : "Quick Search (⌘K)"}
            aria-label={isArabic ? "بحث في الموقع (Cmd+K)" : "Search site (Cmd+K)"}
            className="group w-9 h-9 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)] hover:text-[#C6A66B] hover:border-[#C6A66B]/50 hover:bg-[var(--accent-gold-subtle)] hover:scale-105 active:scale-95 transition-[transform,color,border-color,background-color] duration-200 ease-out flex items-center justify-center shrink-0 cursor-pointer"
          >
            <Search className="w-4 h-4 text-[#C6A66B] transition-transform duration-200 group-hover:scale-110" />
          </button>

          <LanguageSwitcher />
          <ThemeSwitcher />

          <Button
            href="/request-project"
            size="sm"
            variant="primary"
            magnetic
            className="whitespace-nowrap shrink-0"
            icon={
              <ArrowUpRight
                className={cn("w-3.5 h-3.5", isArabic && "rotate-[-90deg]")}
              />
            }
          >
            {t.nav.requestProject}
          </Button>
        </div>

        {/* Mobile / Tablet Controls & Hamburger */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={openSearch}
            className="p-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)] hover:text-[#C6A66B]"
            aria-label={isArabic ? "فتح البحث" : "Open search"}
          >
            <Search className="w-4 h-4 text-[#C6A66B]" />
          </button>

          <ThemeSwitcher />

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--text-primary)] hover:text-[#C6A66B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A66B]"
            aria-label={isArabic ? "قائمة التنقل" : "Toggle navigation menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 pt-4 pb-8 space-y-5 max-h-[85vh] overflow-y-auto">
          <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)]">
            <span className="text-xs font-semibold text-[var(--text-secondary)]">
              {isArabic ? "اللغة والتفضيلات" : "Preferences"}
            </span>
            <LanguageSwitcher />
          </div>

          <nav className="flex flex-col space-y-1">
            {[...primaryNavLinks, { href: "/contact", label: t.nav.contact }].map((link) => {
              const active = isLinkActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors flex items-center justify-between",
                    active
                      ? "text-[#C6A66B] bg-[#C6A66B]/10 font-bold"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-elevated)]"
                  )}
                >
                  <span>{link.label}</span>
                  {active && <span className="w-1.5 h-1.5 rounded-full bg-[#C6A66B]" />}
                </Link>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2.5">
            <span className="text-xs font-bold text-[#C6A66B] uppercase tracking-wider block px-1">
              {isArabic ? "الأدوات والموارد" : "Tools & Resources"}
            </span>
            <div className="grid grid-cols-1 gap-2">
              {moreLinks.map((item) => {
                const Icon = item.icon;
                const active = isLinkActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "p-3 rounded-xl border transition-all flex items-center gap-3",
                      active
                        ? "border-[#C6A66B] bg-[#C6A66B]/10 text-[#C6A66B]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--text-primary)] hover:border-[#C6A66B]/40"
                    )}
                  >
                    <div className="w-8 h-8 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center justify-center shrink-0 text-[#C6A66B]">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-bold">{item.title}</div>
                      <div className="text-[11px] text-[var(--text-muted)] line-clamp-1">
                        {item.desc}
                      </div>
                    </div>
                    <ArrowUpRight
                      className={cn(
                        "w-3.5 h-3.5 text-[var(--text-muted)]",
                        isArabic && "rotate-[-90deg]"
                      )}
                    />
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="pt-3">
            <Button
              href="/request-project"
              size="md"
              variant="primary"
              className="w-full justify-center"
              icon={
                <ArrowUpRight
                  className={cn("w-4 h-4", isArabic && "rotate-[-90deg]")}
                />
              }
            >
              {t.nav.requestProject}
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
