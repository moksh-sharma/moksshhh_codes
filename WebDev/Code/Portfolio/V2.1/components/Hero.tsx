"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Typewriter from "./Typewriter";
import CharacterModel from "@/components/Character";

const SVG_PATH =
  "M -1.369 499.067 L -1.369 2.068 L 194.679 2.068 L 248.813 305.066 L 302.583 2.068 L 500.458 2.068 L 500.458 499.067 L 382.682 499.067 L 382.682 141.002 L 308.798 499.067 C 314.922 283.183 201.788 196.95 193.217 499.067 L 114.944 141.002 L 114.944 499.067 L -1.369 499.067 Z";

const TECH_STACK = [
  "Python",
  "C++",
  "Java",
  "Object oriented Programming",
  "HTML",
  "CSS",
  "JavaScript",
  "React Js",
  "SQL",
  "Flask",
  "FastAPI",
  "User experience design",
  "Data analysis",
  "MS Excel",
  "Agile methodology",
  "Communication and presentation skills",
];

const MOKSH_LETTERS = ["M", "O", "K", "S", "H"];

interface HeroProps {
  show: boolean;
  titleRef?: React.Ref<HTMLHeadingElement>;
  letterRefs?: React.MutableRefObject<(HTMLSpanElement | null)[]>;
  showMokshLetters?: boolean;
  /** Mount 3D character + rim after loader (desktop-focused). */
  characterReady?: boolean;
}

export default function Hero({
  show,
  titleRef,
  letterRefs,
  showMokshLetters = false,
  characterReady = false,
}: HeroProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const internalTitleRef = useRef<HTMLHeadingElement>(null);
  const h1Ref = titleRef ?? internalTitleRef;

  useEffect(() => {
    if (show && svgRef.current) {
      const t = setTimeout(() => svgRef.current?.classList.add("animate"), 300);
      return () => clearTimeout(t);
    }
  }, [show]);

  // Fallback: start stroke animation after mount so SVG is visible even if loader is skipped
  useEffect(() => {
    const t = setTimeout(() => {
      svgRef.current?.classList.add("animate");
    }, 1200);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      className={`landing-section relative flex flex-col justify-between min-h-screen overflow-hidden ${show ? "hero-reveal pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      id="landingDiv"
    >
      {characterReady ? (
        <div className="absolute inset-0 z-[0] min-h-0 pointer-events-none [&_.character-hover]:pointer-events-auto">
          <CharacterModel />
        </div>
      ) : null}
      {/* Header */}
      <header className="relative z-[12] flex items-center justify-between w-full px-4 sm:px-6 pt-6 sm:pt-8 max-w-screen-xl mx-auto gap-3">
        <div className="relative w-[80px] h-[80px] sm:w-[100px] sm:h-[100px] md:w-[116px] md:h-[116px] flex items-center justify-center shrink-0">
          {/* Rotating gradient ring */}
          <div
            className="absolute inset-0 rounded-full animate-spin"
            style={{
              background: "conic-gradient(from 0deg, #a855f7, #ec4899, #d946ef, #c084fc, #a855f7)",
            }}
            aria-hidden
          />
          <Image
            src="/assets/images/image.webp"
            alt="Moksh Sharma"
            width={100}
            height={100}
            className="relative z-10 rounded-full border-2 border-[#a855f7]/30 bg-[#111] w-[64px] h-[64px] sm:w-[88px] sm:h-[88px] md:w-[100px] md:h-[100px] object-cover ring-2 sm:ring-4 ring-[#0a0a0a]"
            unoptimized
          />
        </div>
        <div className="flex items-center gap-2 sm:gap-4 text-[#e9d5ff] [&_a:hover]:text-[#a855f7] transition-colors [&_a]:min-w-[44px] [&_a]:min-h-[44px] [&_a]:flex [&_a]:items-center [&_a]:justify-center">
          <a href="tel:9870306895" aria-label="Phone" className="p-2.5 rounded-lg hover:bg-white/5 active:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a855f7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a]">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" className="sm:w-7 sm:h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
          </a>
          <a href="https://wa.me/9870306895?text=Hi, How are you?" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="p-2.5 rounded-lg hover:bg-white/5 active:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a855f7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a]">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" className="sm:w-7 sm:h-7" viewBox="0 0 448 512" fill="currentColor">
              <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
            </svg>
          </a>
        </div>
      </header>

      {/* Main content: centered block with SVG + text */}
      <div className="landing-container relative z-[12] flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-8">
        <div className="w-full max-w-screen-xl mx-auto flex flex-col lg:flex-row items-center justify-center gap-8 sm:gap-12 md:gap-16 lg:gap-28">
          {/* Animated M logo */}
          <svg
            ref={svgRef}
            id="svg"
            viewBox="0 0 500 500"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="pointer-events-none shrink-0 w-[160px] sm:w-[220px] md:w-[280px] lg:w-[360px] xl:w-[420px]"
            style={{ stroke: "white", fillOpacity: 0 }}
          >
            <path
              d={SVG_PATH}
              fill="none"
              stroke="white"
              strokeWidth="20"
              strokeLinecap="square"
              strokeMiterlimit="1"
              style={{
                fillRule: "nonzero",
                paintOrder: "fill",
                fill: "rgb(255, 255, 255)",
                fillOpacity: 0,
                stroke: "url(#hero-gradient)",
              }}
            />
            <defs>
              <linearGradient id="hero-gradient" x1="0%" y1="0%" x2="100%" y2="100%" gradientUnits="objectBoundingBox">
                <animateTransform
                  attributeName="gradientTransform"
                  type="rotate"
                  from="0 0.5 0.5"
                  to="360 0.5 0.5"
                  dur="3s"
                  repeatCount="indefinite"
                />
                <stop offset="0%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>
            </defs>
          </svg>

          {/* Name + tagline + CTAs */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <h1
              ref={h1Ref}
              className="hero-title-text font-spartan text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white break-words"
            >
              {/* Slot for layout + measurement; invisible until flyout done, then MOKSH shows here and scrolls with page */}
              <span className={showMokshLetters ? "inline-block text-white" : "invisible inline-block"} aria-hidden={!showMokshLetters}>
                {MOKSH_LETTERS.map((letter, i) => (
                  <span
                    key={i}
                    ref={(el) => {
                      if (letterRefs?.current) letterRefs.current[i] = el;
                    }}
                  >
                    {letter}
                  </span>
                ))}
              </span>
              <span> SHARMA</span>
            </h1>
            <p className="font-merriweather italic text-[#e9d5ff] text-base sm:text-xl md:text-2xl mt-2 sm:mt-3 md:mt-4">
              <Typewriter />
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 mt-4 sm:mt-6 md:mt-8">
              <a
                href="/assets/Moksh Resume.pdf"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#a855f7] px-5 py-3 min-h-[44px] text-sm sm:text-base font-semibold text-white transition-all duration-200 hover:bg-[#9333ea] hover:shadow-[0_0_24px_-4px_rgba(168,85,247,0.5)] active:bg-[#7e22ce] focus:outline-none focus:ring-2 focus:ring-[#a855f7] focus:ring-offset-2 focus:ring-offset-[#0a0a0a]"
              >
                Download Resume
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Social links - right rail on desktop */}
        <ul className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-6 text-[#e9d5ff] [&_a:hover]:text-[#a855f7] transition-colors">
          <li>
            <a href="https://www.linkedin.com/in/msam1113/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a855f7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a] rounded">
              <svg className="w-8 h-8" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor">
                <path d="M100.3 448H7.4V148.9h92.9zM53.8 108.1C24.1 108.1 0 83.5 0 53.8a53.8 53.8 0 0 1 107.6 0c0 29.7-24.1 54.3-53.8 54.3zM447.9 448h-92.7V302.4c0-34.7-.7-79.2-48.3-79.2-48.3 0-55.7 37.7-55.7 76.7V448h-92.8V148.9h89.1v40.8h1.3c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.3 61.9 111.3 142.3V448z" />
              </svg>
            </a>
          </li>
          <li>
            <a href="https://github.com/moksh-sharma" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a855f7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a] rounded">
              <svg className="w-8 h-8" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 496 512" fill="currentColor">
                <path d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3 .3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5 .3-6.2 2.3zm44.2-1.7c-2.9 .7-4.9 2.6-4.6 4.9 .3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3 .7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3 .3 2.9 2.3 3.9 1.6 1 3.6 .7 4.3-.7 .7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3 .7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3 .7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z" />
              </svg>
            </a>
          </li>
          <li>
            <a href="#contactms" aria-label="Contact" className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a855f7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a] rounded">
              <svg className="w-8 h-8" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor">
                <path d="M64 112c-8.8 0-16 7.2-16 16v22.1L220.5 291.7c20.7 17 50.4 17 71.1 0L464 150.1V128c0-8.8-7.2-16-16-16H64zM48 212.2V384c0 8.8 7.2 16 16 16H448c8.8 0 16-7.2 16-16V212.2L322 328.8c-38.4 31.5-93.7 31.5-132 0L48 212.2zM0 128C0 92.7 28.7 64 64 64H448c35.3 0 64 28.7 64 64V384c0 35.3-28.7 64-64 64H64c-35.3 0-64-28.7-64-64V128z" />
              </svg>
            </a>
          </li>
        </ul>

        {/* Social links - inline on mobile/tablet */}
        <div className="flex lg:hidden gap-6 sm:gap-8 mt-6 sm:mt-8 text-[#e9d5ff] [&_a:hover]:text-[#a855f7] [&_a]:min-w-[44px] [&_a]:min-h-[44px] [&_a]:flex [&_a]:items-center [&_a]:justify-center [&_a]:rounded [&_a]:focus:outline-none [&_a]:focus-visible:ring-2 [&_a]:focus-visible:ring-[#a855f7] [&_a]:focus-visible:ring-offset-2 [&_a]:focus-visible:ring-offset-[#0a0a0a]">
          <a href="https://www.linkedin.com/in/msam1113/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <svg className="w-8 h-8" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor">
              <path d="M100.3 448H7.4V148.9h92.9zM53.8 108.1C24.1 108.1 0 83.5 0 53.8a53.8 53.8 0 0 1 107.6 0c0 29.7-24.1 54.3-53.8 54.3zM447.9 448h-92.7V302.4c0-34.7-.7-79.2-48.3-79.2-48.3 0-55.7 37.7-55.7 76.7V448h-92.8V148.9h89.1v40.8h1.3c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.3 61.9 111.3 142.3V448z" />
            </svg>
          </a>
          <a href="https://github.com/moksh-sharma" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <svg className="w-8 h-8" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 496 512" fill="currentColor">
              <path d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3 .3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5 .3-6.2 2.3zm44.2-1.7c-2.9 .7-4.9 2.6-4.6 4.9 .3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3 .7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3 .3 2.9 2.3 3.9 1.6 1 3.6 .7 4.3-.7 .7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3 .7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3 .7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z" />
            </svg>
          </a>
          <a href="#contactms" aria-label="Contact">
            <svg className="w-8 h-8" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor">
              <path d="M64 112c-8.8 0-16 7.2-16 16v22.1L220.5 291.7c20.7 17 50.4 17 71.1 0L464 150.1V128c0-8.8-7.2-16-16-16H64zM48 212.2V384c0 8.8 7.2 16 16 16H448c8.8 0 16-7.2 16-16V212.2L322 328.8c-38.4 31.5-93.7 31.5-132 0L48 212.2zM0 128C0 92.7 28.7 64 64 64H448c35.3 0 64 28.7 64 64V384c0 35.3-28.7 64-64 64H64c-35.3 0-64-28.7-64-64V128z" />
            </svg>
          </a>
        </div>
      </div>

      {/* Bottom: scroll cue */}
      <div className="relative z-[12] flex flex-col items-center pb-8 sm:pb-10">
        <a href="#works" className="flex flex-col items-center gap-2 text-[#e9d5ff] hover:text-[#a855f7] transition-colors group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a855f7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a] rounded-lg">
          <span className="text-sm font-medium">Scroll to explore</span>
          <svg
            className="w-10 h-10 sm:w-12 sm:h-12 animate-bounce shrink-0 text-[#a855f7]"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden
          >
            <path d="M14.293 13.293 13 14.586V7a1 1 0 0 0-2 0v7.586l-1.293-1.293a1 1 0 0 0-1.414 1.414l3 3a1 1 0 0 0 1.414 0l3-3a1 1 0 0 0-1.414-1.414z" />
          </svg>
        </a>
      </div>

      {/* Tech stack belt — below arrow, scrolls right to left */}
      <div className="w-full overflow-hidden border-y border-[#222] py-3 sm:py-4 pb-6 sm:pb-8">
        <div className="tech-belt-track flex items-center gap-6 sm:gap-10 w-max">
          {[...TECH_STACK, ...TECH_STACK].map((tech, i) => (
            <span key={i} className="shrink-0 flex items-center gap-6 sm:gap-10">
              <span className="text-sm sm:text-base font-medium text-[#e9d5ff]/80 whitespace-nowrap">
                {tech}
              </span>
              <span className="text-[#a855f7]/50" aria-hidden>•</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
