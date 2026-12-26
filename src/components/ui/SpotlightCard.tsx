"use client";

import React, { useRef } from "react";
import { cn } from "@/lib/utils";

export interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

/**
 * GPU-composited cursor-tracking SpotlightCard.
 * Moves an isolated 360px radial-gradient orb inside the card via rAF + translate3d,
 * avoiding parent CSS-variable recalculations and blur filters.
 */
export function SpotlightCard({
  children,
  className,
  onMouseMove,
  ...props
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (cardRef.current && orbRef.current) {
      const clientX = e.clientX;
      const clientY = e.clientY;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        if (!cardRef.current || !orbRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = clientX - rect.left - 180;
        const y = clientY - rect.top - 180;
        orbRef.current.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      });
    }
    onMouseMove?.(e);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={cn(
        "group relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden mc-card-hover shadow-[var(--card-shadow)]",
        className
      )}
      {...props}
    >
      <div
        ref={orbRef}
        className="pointer-events-none absolute top-0 left-0 w-[360px] h-[360px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 mc-spotlight-orb will-change-transform"
        aria-hidden="true"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
