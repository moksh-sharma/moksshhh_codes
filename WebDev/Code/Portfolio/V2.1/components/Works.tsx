"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
import Link from "next/link";
import { works } from "@/data/works";
import Reveal from "@/components/Reveal";

const ExternalLinkIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

const ChevronDown = ({ open }: { open: boolean }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    className={`shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
  >
    <path d="M6 9l6 6 6-6" />
  </svg>
);

export default function Works() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    const st = ScrollTrigger.create({
      id: "work",
      trigger: "#works",
      start: "top bottom",
      end: "bottom top",
    });
    return () => st.kill();
  }, []);

  return (
    <section className="max-w-screen-xl mx-auto px-4 sm:px-6 py-16 sm:py-24" id="works">
      <h2 className="section-title font-spartan text-4xl sm:text-5xl md:text-6xl text-center mb-4">
        Latest Works
      </h2>
      <p className="text-center text-[#e9d5ff]/90 text-sm sm:text-base max-w-xl mx-auto mb-12 sm:mb-16 leading-relaxed">
        A selection of projects spanning data tools, web apps, and full-stack development. Click a project to see details.
      </p>

      <div className="space-y-4 sm:space-y-6">
        {works.map((work, i) => {
          const isExpanded = expandedId === work.id;
          return (
            <Reveal key={work.id} variant="scale" delay={i * 40}>
              <article
                className="rounded-2xl border overflow-hidden bg-[#111] border-[#222] hover:border-[#333] hover:shadow-[0_0_0_1px_rgba(255,255,255,0.05),0_24px_48px_-12px_rgba(0,0,0,0.55)] transition-all duration-300"
                style={{
                  boxShadow: "0 0 0 1px rgba(255,255,255,0.03), 0 20px 40px -15px rgba(0,0,0,0.5)",
                }}
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : work.id)}
                  className="w-full min-h-[44px] flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 p-4 sm:p-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a855f7] focus-visible:ring-inset active:bg-white/[0.02]"
                >
                  <div
                    className="relative w-full sm:w-56 md:w-64 aspect-video sm:aspect-square sm:max-h-[200px] rounded-xl overflow-hidden shrink-0"
                    style={{
                      filter: `drop-shadow(0 8px 24px ${work.color}40)`,
                    }}
                  >
                    <Image
                      src={work.image}
                      alt={work.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 256px"
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                  <div className="flex-1 min-w-0 flex items-center justify-between gap-4">
                    <div>
                      <h3
                        className={`font-bold transition-all duration-300 ease-out ${isExpanded
                            ? "font-spartan text-white text-3xl sm:text-4xl uppercase"
                            : "text-[#b47aff] text-xl sm:text-2xl"
                          }`}
                      >
                        {work.title}
                      </h3>
                      {!isExpanded && (
                        <p className="text-[#888] text-sm mt-0.5">Click to view details</p>
                      )}
                    </div>
                    <ChevronDown open={isExpanded} />
                  </div>
                </button>

                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  aria-hidden={!isExpanded}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="flex flex-col sm:flex-row border-t border-[#222] bg-[#0d0d0d]/50">
                      <div className="hidden sm:block w-56 md:w-64 shrink-0" aria-hidden />
                      <div className="p-4 sm:p-5 sm:pl-0 flex-1 space-y-4 min-w-0">
                        <div
                          className="w-10 h-0.5 rounded-full"
                          style={{ backgroundColor: work.color }}
                        />
                        <p className="text-[#e9d5ff]/90 text-sm sm:text-base leading-relaxed">
                          {work.description}
                        </p>
                        <ul className="flex flex-wrap gap-2">
                          {work.tags.map((tag) => (
                            <li
                              key={tag}
                              className="text-xs sm:text-sm text-[#999] border border-[#333] rounded-full px-3 py-1"
                            >
                              {tag}
                            </li>
                          ))}
                        </ul>
                        <Link
                          href={work.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center justify-center gap-2 text-sm font-medium transition-colors hover:opacity-90 px-4 py-2.5 min-h-[44px] rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a855f7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111]"
                          style={{ backgroundColor: work.color, color: work.tooltipTextBlack ? "#000" : "#fff" }}
                        >
                          {work.linkLabel}
                          <ExternalLinkIcon />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
