"use client";

import { roles } from "@/data/roles";
import Reveal from "@/components/Reveal";

function RoleCard({
  role,
  index,
  align,
}: {
  role: { title: string; description: string };
  index: number;
  align: "left" | "right";
}) {
  const num = String(index + 1).padStart(2, "0");
  return (
    <Reveal variant="rotate" delay={index * 45}>
      <article
        className={`group relative w-full max-w-lg min-w-0 rounded-2xl border border-[#222] bg-[#111]/90 backdrop-blur-sm overflow-hidden transition-all duration-300 hover:border-[#a855f7]/50 hover:shadow-[0_0_40px_-8px_rgba(168,85,247,0.35)] ${align === "left" ? "ml-0 mr-auto" : "ml-auto mr-0"
          }`}
        style={{
          boxShadow: "0 0 0 1px rgba(255,255,255,0.03), 0 16px 40px -12px rgba(0,0,0,0.5)",
        }}
      >
        {/* Gradient accent corner */}
        <div
          className="absolute top-0 right-0 w-32 h-32 opacity-30 group-hover:opacity-50 transition-opacity"
          style={{
            background: "radial-gradient(circle at 100% 0%, #a855f7 0%, transparent 70%)",
          }}
          aria-hidden
        />
        <div className="relative p-6 sm:p-8">
          <span className="text-[11rem] sm:text-[14rem] font-black leading-none text-[#a855f7]/[0.07] absolute -top-4 -right-2 select-none pointer-events-none">
            {num}
          </span>
          <div className="relative">
            <h3 className="text-[#b47aff] text-xl sm:text-2xl font-bold mb-3 pr-20">
              {role.title}
            </h3>
            <p className="text-base sm:text-lg text-[#e9d5ff]/90 leading-relaxed">
              {role.description}
            </p>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function Roles() {
  return (
    <section className="whatIDO max-w-screen-xl mx-auto px-4 sm:px-6 py-16 sm:py-24" id="roles">
      <h2 className="section-title font-spartan text-4xl sm:text-5xl md:text-6xl text-center mb-4">
        Roles
      </h2>
      <p className="text-center text-[#e9d5ff]/90 text-sm sm:text-base max-w-xl mx-auto mb-12 sm:mb-16 leading-relaxed">
        Leadership positions and contributions to events and societies.
      </p>

      <div className="what-box-in flex flex-col gap-0">
      {/* Desktop: alternating timeline with central line */}
      <div className="relative hidden md:block max-w-5xl mx-auto">
        {/* Central gradient line */}
        <div
          className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
          style={{
            background: "linear-gradient(to bottom, transparent, #a855f7 10%, #ec4899 50%, #a855f7 90%, transparent)",
            opacity: 0.6,
          }}
          aria-hidden
        />

        <ul className="space-y-12 sm:space-y-16">
          {roles.map((role, index) => {
            const align = index % 2 === 0 ? "left" : "right";
            return (
              <li key={index} className="relative flex items-center gap-0">
                {/* Left half */}
                <div className="w-[calc(50%-36px)] flex justify-end pr-6">
                  {align === "left" && <RoleCard role={role} index={index} align="left" />}
                </div>
                {/* Center node */}
                <div
                  className="relative z-10 shrink-0 w-16 h-16 rounded-full border-2 border-[#a855f7] bg-[#0a0a0a] flex items-center justify-center text-base font-bold text-[#a855f7] shadow-[0_0_20px_rgba(168,85,247,0.3)]"
                  aria-hidden
                >
                  {index + 1}
                </div>
                {/* Right half */}
                <div className="w-[calc(50%-36px)] flex justify-start pl-6">
                  {align === "right" && <RoleCard role={role} index={index} align="right" />}
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Mobile: single column with left timeline */}
      <div className="relative md:hidden max-w-2xl mx-auto px-0">
        <div
          className="absolute left-[19px] top-0 bottom-0 w-px bg-gradient-to-b from-[#a855f7] via-[#ec4899] to-transparent opacity-50"
          aria-hidden
        />
        <ul className="space-y-10">
          {roles.map((role, index) => (
            <li key={index} className="relative flex gap-4 sm:gap-5 pl-12 sm:pl-14">
              <div
                className="absolute left-0 top-6 w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-[#a855f7] bg-[#0a0a0a] flex items-center justify-center text-sm sm:text-base font-bold text-[#a855f7] z-10"
                aria-hidden
              >
                {index + 1}
              </div>
              <RoleCard role={role} index={index} align="left" />
            </li>
          ))}
        </ul>
      </div>
      </div>
    </section>
  );
}
