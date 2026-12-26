"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Container, SectionHeader, Reveal, SpotlightCard } from "@/components/ui";
import { teamData } from "@/data/teamData";
import { useLanguage } from "@/hooks";
import { cn } from "@/lib/utils";

export function MeetTheTeamSection() {
  const { lang } = useLanguage();
  const isArabic = lang === "ar";

  return (
    <section
      id="team"
      className="py-20 md:py-28 border-t border-[var(--border-subtle)] bg-transparent relative overflow-hidden transition-colors"
    >
      {/* Subtle Ambient Gold Accent */}
      <div
        className="pointer-events-none absolute top-0 start-1/2 -translate-x-1/2 w-[560px] h-[280px] rounded-full blur-[130px] opacity-10"
        style={{
          background: "radial-gradient(circle, #C6A66B 0%, rgba(198,166,107,0) 70%)",
        }}
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <Reveal>
          <SectionHeader
            badge={isArabic ? "فريق العمل" : "MEET THE TEAM"}
            title={
              isArabic
                ? "العقول الإبداعية والتقنية خلف MULTI CREATIVES"
                : "The Creative & Engineering Minds Behind MULTI CREATIVES"
            }
            subtitle={
              isArabic
                ? "نخبة متخصصة تجمع بين هندسة البرمجيات وتطوير الويب وصناعة الهويات البصرية والإنتاج الطباعي المتكامل."
                : "A specialized collective uniting software engineering, full-stack web architecture, visual identity, and print craftsmanship."
            }
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {teamData.map((member, index) => (
            <Reveal key={member.id} delay={index * 0.08}>
              <SpotlightCard className="h-full p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  {/* Editorial Monogram Badge + Index */}
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div className="relative p-[1.5px] rounded-2xl bg-gradient-to-br from-[#D8BC84] via-[#C6A66B]/60 to-[#A8884C]/25 shadow-lg shadow-[#C6A66B]/10 transition-transform duration-300 group-hover:scale-105">
                      <div className="relative w-16 h-16 rounded-[14px] bg-gradient-to-br from-[var(--bg-surface-elevated)] to-[var(--bg-secondary)] border border-white/5 flex items-center justify-center">
                        <span className="text-lg font-extrabold tracking-widest text-[#C6A66B] font-mono">
                          {member.initials}
                        </span>
                        {/* Subtle Active Status Dot */}
                        <span
                          className="absolute -bottom-1 -end-1 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[var(--bg-surface)]"
                          aria-hidden="true"
                        />
                      </div>
                    </div>

                    <span className="text-xs font-mono font-semibold text-[var(--text-tertiary)] group-hover:text-[#C6A66B] transition-colors">
                      0{index + 1}
                    </span>
                  </div>

                  {/* Name & Crisp Role Pill */}
                  <h3 className="text-xl font-bold text-[var(--text-primary)] tracking-tight mb-2.5 group-hover:text-[#C6A66B] transition-colors">
                    {member.name[lang]}
                  </h3>

                  <div className="mb-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-semibold bg-[#C6A66B]/10 border border-[#C6A66B]/30 text-[#C6A66B]">
                      {member.role}
                    </span>
                  </div>

                  {/* Bio */}
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-8">
                    {member.bio[lang]}
                  </p>
                </div>

                {/* External Profile Link */}
                <div className="pt-5 border-t border-[var(--border-subtle)]">
                  <a
                    href={member.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between w-full text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:text-[#C6A66B] transition-colors group/link"
                  >
                    <span>
                      {isArabic ? "زيارة الملف الشخصي" : "Visit Profile"}
                    </span>
                    <span className="w-8 h-8 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] flex items-center justify-center group-hover/link:border-[#C6A66B]/50 group-hover/link:bg-[#C6A66B]/10 transition-colors">
                      <ArrowUpRight
                        className={cn(
                          "w-4 h-4 text-[#C6A66B] transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5",
                          isArabic &&
                            "rotate-[-90deg] group-hover/link:-translate-x-0.5"
                        )}
                      />
                    </span>
                  </a>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
