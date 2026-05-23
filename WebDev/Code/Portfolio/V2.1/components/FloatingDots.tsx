"use client";

import { useEffect, useRef } from "react";

const CURSOR_FACTOR = 0.03; // how much the dots follow the cursor (0 = none, 0.1 = strong)
const SMOOTHING = 0.08; // lerp for smooth follow

export default function FloatingDots() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const dotCount = Math.floor(Math.random() * 20) + 30;
    for (let i = 0; i < dotCount; i++) {
      const dot = document.createElement("div");
      dot.className = "dot";
      const size = Math.random() * 4 + 2;
      dot.style.cssText = `
        left: ${Math.random() * 100}%;
        width: ${size}px;
        height: ${size}px;
        animation-duration: ${Math.random() * 15 + 15}s;
        animation-delay: -${Math.random() * 30}s;
      `;
      container.appendChild(dot);
    }
    return () => {
      container.innerHTML = "";
    };
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      mouseRef.current = {
        x: (e.clientX - w / 2) * CURSOR_FACTOR,
        y: (e.clientY - h / 2) * CURSOR_FACTOR,
      };
    };

    const animate = () => {
      const mouse = mouseRef.current;
      const current = currentRef.current;
      current.x += (mouse.x - current.x) * SMOOTHING;
      current.y += (mouse.y - current.y) * SMOOTHING;

      const container = containerRef.current;
      if (container) {
        container.style.transform = `translate(${current.x}px, ${current.y}px)`;
      }
      rafRef.current = requestAnimationFrame(animate);
    };

    if (typeof window !== "undefined") {
      currentRef.current.x = 0;
      currentRef.current.y = 0;
    }
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return <div className="floating-dots" id="floating-dots" ref={containerRef} />;
}
