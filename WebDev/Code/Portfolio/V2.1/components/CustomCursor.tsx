"use client";

import { useEffect, useRef, useState } from "react";

const CIRCLE_COUNT = 100;
const SMOOTHING = 0.6; // lower = longer, smoother tail (0.1–0.3)
const SIZE_RATIO = 0.85; // each circle slightly smaller than the previous

interface CustomCursorProps {
  visible?: boolean;
}

export default function CustomCursor({ visible = true }: CustomCursorProps) {
  const [hasHover, setHasHover] = useState(false);
  const coords = useRef({ x: 0, y: 0 });
  const circlesRef = useRef<(HTMLDivElement & { x?: number; y?: number })[]>([]);
  const cursorRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover)");
    setHasHover(mq.matches);
    const handler = () => setHasHover(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (!hasHover) return;
    const circles = circlesRef.current;

    const handleMouseMove = (e: MouseEvent) => {
      coords.current.x = e.clientX;
      coords.current.y = e.clientY;
    };

    const animate = () => {
      const mouseX = coords.current.x;
      const mouseY = coords.current.y;

      // First circle follows mouse; each next circle follows the previous → creates tail
      let targetX = mouseX;
      let targetY = mouseY;

      circles.forEach((circle, index) => {
        if (!circle) return;

        const prevX = circle.x ?? targetX;
        const prevY = circle.y ?? targetY;

        const newX = prevX + (targetX - prevX) * SMOOTHING;
        const newY = prevY + (targetY - prevY) * SMOOTHING;

        circle.style.left = `${newX - 10}px`;
        circle.style.top = `${newY - 10}px`;
        circle.style.transform = `scale(${Math.pow(SIZE_RATIO, index)})`;

        circle.x = newX;
        circle.y = newY;

        targetX = newX;
        targetY = newY;
      });

      rafRef.current = requestAnimationFrame(animate);
    };

    // Start at mouse position so tail doesn't jump on first frame
    if (typeof window !== "undefined") {
      coords.current.x = window.innerWidth / 2;
      coords.current.y = window.innerHeight / 2;
    }

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, [hasHover]);

  if (!hasHover || !visible) return null;

  return (
    <div
      className="cursor"
      ref={cursorRef}
      aria-hidden="true"
      style={{ left: 0, top: 0, width: 0, height: 0, overflow: "visible" }}
    >
      {Array.from({ length: CIRCLE_COUNT }, (_, i) => (
        <div
          key={i}
          className="circle"
          ref={(el) => {
            if (el) circlesRef.current[i] = el;
          }}
          style={{ backgroundColor: "white" }}
        />
      ))}
    </div>
  );
}
