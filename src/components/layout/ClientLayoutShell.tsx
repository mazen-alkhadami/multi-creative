"use client";

import React, { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { AppProvider, useSearch } from "@/context/AppContext";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { SearchModal } from "@/components/ui/SearchModal";
import { McAiAssistant } from "@/components/ui/McAiAssistant";
import { FloatingWhatsAppButton } from "@/components/ui/FloatingWhatsAppButton";
import { PwaRegister } from "@/components/pwa/PwaRegister";

function ShellInner({ children }: { children: React.ReactNode }) {
  const { isSearchOpen, closeSearch } = useSearch();
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith("/admin");
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isAdminRoute || typeof window === "undefined") return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    let rafId: number | null = null;
    let visible = false;

    const handlePointerMove = (e: PointerEvent) => {
      const x = e.clientX;
      const y = e.clientY;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (!glowRef.current) return;
        glowRef.current.style.transform = `translate3d(${x - 260}px, ${y - 260}px, 0)`;
        if (!visible) {
          glowRef.current.style.opacity = "1";
          visible = true;
        }
      });
    };

    const handlePointerLeave = () => {
      if (glowRef.current) {
        glowRef.current.style.opacity = "0";
        visible = false;
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, [isAdminRoute]);

  if (isAdminRoute) {
    return (
      <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-300">
        <main id="main-content" className="flex-1 flex flex-col">{children}</main>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen flex flex-col text-[var(--text-primary)] transition-colors duration-300">
      {/* GPU-Composited Living Editorial Background (Zero Blur Filters) */}
      <div
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -top-[18%] -start-[12%] h-[680px] w-[680px] rounded-full will-change-transform mc-ambient-orb-1" />
        <div className="absolute top-[25%] -end-[10%] h-[620px] w-[620px] rounded-full will-change-transform mc-ambient-orb-2" />
        <div className="absolute -bottom-[18%] start-[26%] h-[580px] w-[580px] rounded-full will-change-transform mc-ambient-orb-3" />
        <div className="absolute inset-0 mc-editorial-bg" />
        <div
          ref={glowRef}
          className="fixed top-0 left-0 w-[520px] h-[520px] rounded-full pointer-events-none mc-cursor-orb will-change-transform opacity-0 transition-opacity duration-300"
        />
      </div>

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[var(--accent-gold)] focus:text-black focus:font-bold focus:rounded-md focus:shadow-xl focus:outline-none"
      >
        Skip to main content / الانتقال إلى المحتوى الرئيسي
      </a>
      <Header />
      <main id="main-content" className="relative z-10 flex-1 flex flex-col">
        {children}
      </main>
      <Footer />
      <SearchModal isOpen={isSearchOpen} onClose={closeSearch} />

      {/* Unified Floating Action Dock */}
      <div className="fixed bottom-5 end-5 z-40 flex flex-col items-center gap-3 pointer-events-none">
        <McAiAssistant />
        <FloatingWhatsAppButton />
      </div>

      <PwaRegister />
    </div>
  );
}

export function ClientLayoutShell({ children }: { children: React.ReactNode }) {
  return (
    <AppProvider>
      <ShellInner>{children}</ShellInner>
    </AppProvider>
  );
}
