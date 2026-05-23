"use client";

import { use, useState, useEffect, useRef } from "react";
import Loader from "@/components/Loader";
import CustomCursor from "@/components/CustomCursor";
import Hero from "@/components/Hero";
import Works from "@/components/Works";
import Experience from "@/components/Experience";
import Roles from "@/components/Roles";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingDots from "@/components/FloatingDots";

type PageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
  params?: Promise<Record<string, string>>;
};

export default function Home(props: PageProps) {
  use(props.searchParams ?? Promise.resolve({}));
  use(props.params ?? Promise.resolve({}));
  const [loading, setLoading] = useState(true);
  const [showHero, setShowHero] = useState(false);
  const [progress, setProgress] = useState(0);
  const [loaderExiting, setLoaderExiting] = useState(false);
  type Rect = { left: number; top: number; width: number; height: number };
  const [targetRects, setTargetRects] = useState<Rect[] | null>(null);
  const [letterRects, setLetterRects] = useState<Rect[] | null>(null);
  const heroLetterRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    let currentStep = 0;
    const totalDuration = 5000;
    const updateInterval = 50;
    const totalSteps = totalDuration / updateInterval;

    document.body.style.overflow = "hidden";

    const easeInOutQuad = (t: number) =>
      t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;

    const progressInterval = setInterval(() => {
      currentStep++;
      const progressRatio = easeInOutQuad(currentStep / totalSteps);
      const p = Math.min(progressRatio * 100, 100);
      setProgress(p);

      if (currentStep >= totalSteps || p >= 100) {
        clearInterval(progressInterval);
        setShowHero(true);
      }
    }, updateInterval);

    const failsafe = setTimeout(() => {
      setShowHero(true);
    }, 5500);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(failsafe);
    };
  }, []);

  // After hero section is shown (SHARMA visible), measure and start flyout so loader MOKSH moves beside it
  useEffect(() => {
    if (!showHero || loaderExiting) return;
    let rafId = 0;
    const delayId = setTimeout(() => {
      rafId = requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const rects: Rect[] = [];
          for (let i = 0; i < 5; i++) {
            const el = heroLetterRefs.current[i];
            if (el) rects.push(el.getBoundingClientRect());
          }
          if (rects.length === 5) {
            setTargetRects(rects);
            setLoaderExiting(true);
          }
        });
      });
    }, 400);
    return () => {
      clearTimeout(delayId);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [showHero, loaderExiting]);

  const handleLoaderExitComplete = () => {
    if (targetRects?.length === 5) setLetterRects([...targetRects]);
    setLoading(false);
    setLoaderExiting(false);
    setTargetRects(null);
    document.body.style.overflow = "auto";
  };

  // Letters are handed off to Hero after flyout (no scroll/resize sync)

  return (
    <>
      <FloatingDots />
      <Loader
        visible={loading}
        progress={progress}
        isExiting={loaderExiting}
        targetRects={targetRects}
        letterRects={letterRects}
        lettersInHero={!loading}
        onExitComplete={handleLoaderExitComplete}
      />
      <CustomCursor visible={!loading} />
      <main className="min-h-screen overflow-x-hidden">
        <Hero
          show={showHero}
          letterRefs={heroLetterRefs}
          showMokshLetters={!loading}
          characterReady={!loading}
        />
        <Works />
        <Experience />
        <Roles />
        <Achievements />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
