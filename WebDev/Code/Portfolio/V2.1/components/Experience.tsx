"use client";

import { useMemo } from "react";
import { experience } from "@/data/experience";
import Reveal from "@/components/Reveal";

export default function Experience() {
  const sortedExperience = useMemo(
    () =>
      [...experience].sort((a, b) => {
        const endCompare = a.endDate.localeCompare(b.endDate);
        if (endCompare !== 0) return endCompare;
        return a.startDate.localeCompare(b.startDate);
      }),
    []
  );

  return (
    <section
      className="about-section career-section max-w-screen-xl mx-auto px-4 sm:px-6 py-16 sm:py-24"
      id="experience"
    >
      <h2 className="about-me section-title font-spartan text-4xl sm:text-5xl md:text-6xl text-center mb-4">
        Experience
      </h2>
      <p className="text-center text-[#e9d5ff]/90 text-sm sm:text-base max-w-xl mx-auto mb-12 sm:mb-16 leading-relaxed">
        Internships and roles where I&apos;ve built products and grown as a developer.
      </p>

      <div className="career-timeline relative max-w-3xl mx-auto overflow-hidden">
        {/* Vertical line (timeline) */}
        <div
          className="absolute left-[19px] sm:left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[#a855f7] via-[#a855f7] to-transparent opacity-40"
          aria-hidden
        />

        <ul className="space-y-8 sm:space-y-10">
          {sortedExperience.map((exp, index) => (
            <Reveal key={index} as="li" variant={index % 2 === 0 ? "slide-left" : "slide-right"} delay={index * 30} className="relative flex gap-4 sm:gap-6">
              {/* Timeline dot */}
              <div
                className="career-dot relative z-10 shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-[#a855f7] bg-[#0a0a0a] flex items-center justify-center text-sm font-bold text-[#a855f7]"
                aria-hidden
              >
                {index + 1}
              </div>

              {/* Card */}
              <article className="career-info-box flex-1 min-w-0 rounded-xl border border-[#222] bg-[#111] p-5 sm:p-6 hover:border-[#333] hover:shadow-[0_0_0_1px_rgba(255,255,255,0.03),0_12px_24px_-8px_rgba(0,0,0,0.4)] transition-all duration-300">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                  <h3 className="text-[#b47aff] text-xl sm:text-2xl font-bold">
                    {exp.company}
                  </h3>
                  <span className="text-sm text-[#a855f7] font-medium shrink-0">
                    {exp.period}
                  </span>
                </div>
                <ul className="space-y-2">
                  {exp.points.map((point, j) => (
                    <li
                      key={j}
                      className="flex gap-3 text-sm sm:text-base text-[#e9d5ff] leading-relaxed"
                    >
                      <span
                        className="shrink-0 w-1.5 h-1.5 rounded-full mt-2 bg-[#a855f7]"
                        aria-hidden
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
