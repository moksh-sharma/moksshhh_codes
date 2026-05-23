"use client";

import { useEffect, useState, useRef } from "react";

interface TargetRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

interface LoaderProps {
  visible: boolean;
  progress: number;
  isExiting?: boolean;
  targetRects?: TargetRect[] | null;
  letterRects?: TargetRect[] | null;
  lettersInHero?: boolean;
  onExitComplete?: () => void;
}

const LOADER_WORD = "MOKSH";
const FLYOUT_DURATION_MS = 900;
const LETTERS = LOADER_WORD.split("");

export default function Loader({ visible, progress, isExiting, targetRects, letterRects, lettersInHero, onExitComplete }: LoaderProps) {
  const [startRects, setStartRects] = useState<TargetRect[]>([]);
  const [flyoutStarted, setFlyoutStarted] = useState(false);
  const [lettersAnimating, setLettersAnimating] = useState(false);
  const loaderLetterRefs = useRef<(HTMLSpanElement | null)[]>([]);

  // Read loader letter positions (while still visible), then enable flyout
  useEffect(() => {
    if (!isExiting || !targetRects || targetRects.length !== 5) return;
    const id = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const rects: TargetRect[] = [];
        for (let i = 0; i < 5; i++) {
          const el = loaderLetterRefs.current[i];
          if (el) rects.push(el.getBoundingClientRect());
        }
        if (rects.length === 5) {
          setStartRects(rects);
          setFlyoutStarted(true);
        }
      });
    });
    return () => cancelAnimationFrame(id);
  }, [isExiting, targetRects]);

  // Start transition to target position after first paint (when flyout is active)
  useEffect(() => {
    if (!flyoutStarted || startRects.length !== 5) return;
    const t = requestAnimationFrame(() => {
      requestAnimationFrame(() => setLettersAnimating(true));
    });
    return () => cancelAnimationFrame(t);
  }, [flyoutStarted, startRects.length]);

  useEffect(() => {
    if (!flyoutStarted || !isExiting || !targetRects?.length) return;
    const done = setTimeout(() => onExitComplete?.(), FLYOUT_DURATION_MS);
    return () => clearTimeout(done);
  }, [flyoutStarted, isExiting, targetRects, onExitComplete]);

  const lettersOnly = !visible && letterRects != null && letterRects.length === 5 && !lettersInHero;
  if (!visible && !lettersOnly) return null;

  const showFlyout = isExiting && targetRects?.length === 5 && startRects.length === 5 && flyoutStarted;

  // After flyout: keep only the 5 letters on screen (no overlay), positioned by letterRects (scroll-synced)
  if (lettersOnly) {
    return (
      <>
        {LETTERS.map((char, i) => {
          const r = letterRects[i];
          return (
            <div
              key={i}
              className="loader-letter-flyout loader-letter-flyout-persist"
              style={{ left: r.left, top: r.top, width: r.width, height: r.height }}
            >
              <span className="loader-letter-flyout-inner" style={{ fontSize: `${r.height}px` }}>
                {char}
              </span>
            </div>
          );
        })}
      </>
    );
  }

  return (
    <div className="loader-container" id="loader" aria-hidden="true">
      {/* Per-letter flyout: M, O, K, S, H move from loader positions to Hero */}
      {showFlyout &&
        LETTERS.map((char, i) => {
          const start = startRects[i];
          const target = targetRects[i];
          const dx = start.left - target.left;
          const dy = start.top - target.top;
          const scale = start.width / target.width;
          return (
            <div
              key={i}
              className="loader-letter-flyout"
              style={{
                left: target.left,
                top: target.top,
                width: target.width,
                height: target.height,
              }}
            >
              <span
                className="loader-letter-flyout-inner"
                style={{
                  fontSize: `${target.height}px`,
                  transform: lettersAnimating
                    ? "translate(0,0) scale(1)"
                    : `translate(${dx}px, ${dy}px) scale(${scale})`,
                }}
              >
                {char}
              </span>
            </div>
          );
        })}

      {/* Rest of loader: visible until flyout; hidden during flyout */}
      <div className={showFlyout ? "loader-rest hidden" : "loader-rest"}>
        <div className="loader-lenis-block">
          <h1 className="loader-lenis-word" aria-hidden>
            {LETTERS.map((char, i) => (
              <span
                key={i}
                ref={(el) => {
                  loaderLetterRefs.current[i] = el;
                }}
                className="loader-lenis-char"
                style={{ animationDelay: `${0.08 * i}s` }}
              >
                {char}
              </span>
            ))}
          </h1>
          <p className="loader-lenis-hint">scroll to explore</p>
        </div>
        <div className="loader-progress-wrap">
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <div className="progress-text" id="progressText">
            {Math.floor(progress)}%
          </div>
        </div>
        <div className="loading-dots">
          <div className="dot" />
          <div className="dot" />
          <div className="dot" />
        </div>
      </div>
    </div>
  );
}
