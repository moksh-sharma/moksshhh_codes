"use client";

import { useEffect, useRef, useState } from "react";

type HtmlTag = "div" | "li" | "section" | "article" | "span";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  variant?: "scale" | "slide-up" | "slide-left" | "slide-right" | "rotate" | "clip" | "blur";
  delay?: number;
  as?: HtmlTag;
}

export default function Reveal({
  children,
  className = "",
  variant = "scale",
  delay = 0,
  as: Tag = "div",
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as React.Ref<never>}
      className={`card-reveal card-reveal-${variant} ${inView ? "card-revealed" : ""} ${className}`.trim()}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
