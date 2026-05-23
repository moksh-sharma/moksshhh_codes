"use client";

import Image from "next/image";
import Link from "next/link";
import { achievementsSlides } from "@/data/achievementsSlides";
import Reveal from "@/components/Reveal";

export default function Achievements() {
  return (
    <section className="max-w-screen-xl mx-auto px-4 sm:px-6 py-16 sm:py-24" id="achievements">
      <h2 className="heading-effect font-spartan text-4xl sm:text-5xl md:text-6xl text-center mb-4">
        Achievements
      </h2>
      <p className="text-center text-[#e9d5ff]/90 text-sm sm:text-base max-w-xl mx-auto mb-12 sm:mb-16 leading-relaxed">
        Certifications, skills, and credentials I&apos;ve earned along the way.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-10 items-stretch">
        {achievementsSlides.map((slide, i) => (
          <Reveal key={i} variant="blur" delay={i * 50} className="h-full min-h-0">
            <article
              className="group h-full rounded-2xl border border-[#222] bg-[#111] overflow-hidden hover:border-[#333] hover:shadow-[0_0_0_1px_rgba(255,255,255,0.03),0_20px_40px_-12px_rgba(0,0,0,0.45)] transition-all duration-300 flex flex-col"
              style={{
                boxShadow: "0 0 0 1px rgba(255,255,255,0.02), 0 16px 32px -12px rgba(0,0,0,0.4)",
              }}
            >
              {/* Top accent bar */}
              <div
                className="h-1 w-full"
                style={{
                  background: "linear-gradient(90deg, #a855f7, #ec4899)",
                }}
                aria-hidden
              />

              <div className="p-6 sm:p-7 flex flex-col flex-1">
                {/* Header: image + title */}
                <div className="flex items-center gap-4 sm:gap-5 mb-5">
                  {slide.image && (
                    <div className="relative shrink-0">
                      <Image
                        src={slide.image}
                        alt={slide.title}
                        width={96}
                        height={96}
                        className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover ring-2 ring-[#a855f7]/40"
                        unoptimized
                      />
                    </div>
                  )}
                  <div className="min-w-0">
                    <h3 className="text-[#b47aff] text-xl sm:text-2xl font-bold">
                      {slide.title}
                    </h3>
                    <p className="text-sm text-[#a855f7] mt-1">
                      {slide.subtitle}
                    </p>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col gap-4">
                  {slide.points && (
                    <ul className="space-y-3">
                      {slide.points.map((point, j) => (
                        <li
                          key={j}
                          className="flex gap-3 text-sm sm:text-base text-[#e9d5ff] leading-relaxed"
                        >
                          <span className="shrink-0 w-2 h-2 rounded-full mt-2 bg-[#a855f7]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {slide.certLink && (
                    <Link
                      href={slide.certLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 mt-auto w-full sm:w-auto px-5 py-3 rounded-xl text-sm font-semibold bg-[#a855f7] text-white hover:bg-[#9333ea] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a855f7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111]"
                    >
                      View certificate
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                        <polyline points="15 3 21 3 21 9" />
                        <line x1="10" y1="14" x2="21" y2="3" />
                      </svg>
                    </Link>
                  )}

                  {slide.certLinks && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-auto">
                      {slide.certLinks.map((link, j) => (
                        <Link
                          key={j}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center px-3 py-2.5 rounded-lg text-xs font-medium border border-[#333] text-[#e9d5ff] hover:border-[#a855f7] hover:text-[#a855f7] hover:bg-[#a855f7]/5 transition-colors text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a855f7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111]"
                        >
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  )}

                  {slide.techText && (
                    <div className="flex flex-wrap gap-2 mt-auto">
                      {slide.techText.split(",").map((skill, j) => (
                        <span
                          key={j}
                          className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#1a1a1a] text-[#e9d5ff] border border-[#222] group-hover:border-[#333] transition-colors"
                        >
                          {skill.trim()}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
