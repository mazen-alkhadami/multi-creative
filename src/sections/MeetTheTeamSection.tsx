"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Container, SectionHeader } from "@/components/ui";
import { teamData } from "@/data/teamData";
import { useLanguage } from "@/hooks";
import { cn } from "@/lib/utils";

export function MeetTheTeamSection() {
  const { lang } = useLanguage();
  const isArabic = lang === "ar";

  return (
    <section
      id="team"
      className="py-20 md:py-28 border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] relative overflow-hidden transition-colors"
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
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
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
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {teamData.map((member, index) => (
            <motion.article
              key={member.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
              whileHover={{ y: -5 }}
              className="group relative flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7 sm:p-8 transition-colors duration-300 hover:border-[#C6A66B]/45 hover:shadow-xl hover:shadow-[#C6A66B]/5"
            >
              {/* Top subtle gold hairline on hover */}
              <div
                className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#C6A66B]/0 to-transparent group-hover:via-[#C6A66B]/60 transition-all duration-500"
                aria-hidden="true"
              />

              <div>
                {/* Monogram Avatar + Index */}
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div className="relative w-16 h-16 rounded-2xl border border-[#C6A66B]/35 bg-gradient-to-br from-[#C6A66B]/15 via-[var(--bg-surface-elevated)] to-[var(--bg-secondary)] flex items-center justify-center shadow-inner transition-transform duration-300 group-hover:scale-105 group-hover:border-[#C6A66B]/70">
                    <span className="text-lg font-extrabold tracking-wider text-[#C6A66B] font-mono">
                      {member.initials}
                    </span>
                  </div>

                  <span className="text-xs font-mono font-semibold text-[var(--text-tertiary)] group-hover:text-[#C6A66B] transition-colors">
                    0{index + 1}
                  </span>
                </div>

                {/* Name & Specialty */}
                <h3 className="text-xl font-bold text-[var(--text-primary)] tracking-tight mb-1.5">
                  {member.name[lang]}
                </h3>

                <p className="text-xs sm:text-sm font-semibold text-[#C6A66B] mb-4">
                  {member.role}
                </p>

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
                  <span>{isArabic ? "زيارة الملف الشخصي" : "Visit Profile"}</span>
                  <span className="w-8 h-8 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] flex items-center justify-center group-hover/link:border-[#C6A66B]/50 group-hover/link:bg-[#C6A66B]/10 transition-colors">
                    <ArrowUpRight
                      className={cn(
                        "w-4 h-4 text-[#C6A66B] transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5",
                        isArabic && "rotate-[-90deg] group-hover/link:-translate-x-0.5"
                      )}
                    />
                  </span>
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
