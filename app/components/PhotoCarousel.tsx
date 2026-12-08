'use client';

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { ConcertPhoto } from "../data/concertPhotos";

type PhotoCarouselProps = {
  photos: ConcertPhoto[];
  label: string;
  intervalMs?: number;
};

export function PhotoCarousel({ photos, label, intervalMs = 6000 }: PhotoCarouselProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const count = photos.length;

  const go = useCallback(
    (next: number) => setIndex(((next % count) + count) % count),
    [count],
  );

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(query.matches);
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion || count < 2) return;
    const timer = window.setTimeout(() => go(index + 1), intervalMs);
    return () => window.clearTimeout(timer);
  }, [index, paused, reducedMotion, count, intervalMs, go]);

  if (count === 0) return null;

  return (
    <div
      className="photo-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") go(index - 1);
        if (event.key === "ArrowRight") go(index + 1);
      }}
      onTouchStart={(event) => {
        touchStartX.current = event.touches[0].clientX;
        setPaused(true);
      }}
      onTouchEnd={(event) => {
        const start = touchStartX.current;
        touchStartX.current = null;
        if (start === null) return;
        const delta = event.changedTouches[0].clientX - start;
        if (Math.abs(delta) > 40) go(index + (delta < 0 ? 1 : -1));
      }}
    >
      <div className="photo-carousel-viewport">
        {photos.map((photo, i) => {
          const isPortrait = photo.height > photo.width;
          const isActive = i === index;
          return (
            <div
              key={photo.src}
              className={`photo-carousel-slide${isActive ? " is-active" : ""}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              aria-hidden={!isActive}
            >
              {isPortrait && (
                <Image
                  src={photo.src}
                  alt=""
                  fill
                  sizes="40vw"
                  className="photo-carousel-backdrop"
                  aria-hidden="true"
                />
              )}
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                priority={i === 0}
                sizes="(max-width: 1100px) 92vw, 1100px"
                className={isPortrait ? "photo-carousel-img is-contained" : "photo-carousel-img"}
              />
            </div>
          );
        })}
      </div>

      {count > 1 && (
        <>
          <button
            type="button"
            className="photo-carousel-arrow prev"
            aria-label="Previous photo"
            onClick={() => go(index - 1)}
          >
            ‹
          </button>
          <button
            type="button"
            className="photo-carousel-arrow next"
            aria-label="Next photo"
            onClick={() => go(index + 1)}
          >
            ›
          </button>
          <div className="photo-carousel-dots">
            {photos.map((photo, i) => (
              <button
                key={photo.src}
                type="button"
                className={`photo-carousel-dot${i === index ? " is-active" : ""}`}
                aria-label={`Show photo ${i + 1}`}
                aria-current={i === index}
                onClick={() => go(i)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
