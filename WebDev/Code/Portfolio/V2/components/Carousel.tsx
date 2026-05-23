"use client";

import { useState, useEffect, useCallback } from "react";

interface CarouselProps {
  id: string;
  children: React.ReactNode[];
  autoPlayInterval?: number;
  wrapperClassName?: string;
}

export default function Carousel({
  id,
  children,
  autoPlayInterval = 5000,
  wrapperClassName,
}: CarouselProps) {
  const [current, setCurrent] = useState(0);
  const total = children.length;

  const goTo = useCallback(
    (index: number) => {
      setCurrent((index + total) % total);
    },
    [total]
  );

  const next = useCallback(() => {
    goTo(current + 1);
  }, [current, goTo]);

  const prev = useCallback(() => {
    goTo(current - 1);
  }, [current, goTo]);

  useEffect(() => {
    const t = setInterval(next, autoPlayInterval);
    return () => clearInterval(t);
  }, [current, autoPlayInterval, next]);

  return (
    <div className={`custom-carousel ${wrapperClassName ?? ""}`.trim()}>
      <div
        className="carousel-wrapper"
        id={`carousel-wrapper-${id}`}
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {children.map((child, i) => (
          <div key={i} className="carousel-slide px-4">
            {child}
          </div>
        ))}
      </div>
      <button
        type="button"
        className="carousel-button-next"
        onClick={next}
        aria-label="Next slide"
      />
      <button
        type="button"
        className="carousel-button-prev"
        onClick={prev}
        aria-label="Previous slide"
      />
      <div className="carousel-pagination" id={`carousel-pagination-${id}`}>
        {Array.from({ length: total }).map((_, i) => (
          <button
            key={i}
            type="button"
            className={`carousel-pagination-bullet ${i === current ? "active" : ""}`}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
