"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { nearestSlideIndex } from "@/lib/carousel.mjs";

// Swipeable, manual carousel built on CSS scroll-snap. No autoplay, no library.
export function Carousel({ slides, label, children }) {
  const trackRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(1);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  function step() {
    const items = trackRef.current?.children;
    if (!items || items.length < 2) return items?.[0]?.offsetWidth ?? 0;
    return items[1].offsetLeft - items[0].offsetLeft;
  }

  function update() {
    const track = trackRef.current;
    if (!track) return;
    const size = step();
    const shown = size ? Math.max(1, Math.round(track.clientWidth / size)) : 1;
    setVisible(shown);
    setIndex(nearestSlideIndex(track.scrollLeft, size, Math.max(1, slides.length - shown + 1)));
    setAtStart(track.scrollLeft <= 2);
    setAtEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - 2);
  }

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function move(direction) {
    const track = trackRef.current;
    if (!track) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({ left: direction * step(), behavior: reduced ? "auto" : "smooth" });
  }

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <div className="carousel-head">
        {children}
        <div className="carousel-controls">
          <p className="carousel-status" aria-live="polite">
            {visible > 1
              ? `${index + 1}–${Math.min(index + visible, slides.length)} / ${slides.length}`
              : `${index + 1} / ${slides.length}`}
          </p>
          <button
            type="button"
            className="carousel-button"
            onClick={() => move(-1)}
            disabled={atStart}
            aria-label="Previous slide"
          >
            ←
          </button>
          <button
            type="button"
            className="carousel-button"
            onClick={() => move(1)}
            disabled={atEnd}
            aria-label="Next slide"
          >
            →
          </button>
        </div>
      </div>
      <ul className="carousel-track" ref={trackRef} onScroll={update} tabIndex={0}>
        {slides.map((slide, i) => (
          <li
            className="carousel-slide"
            key={slide.src}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
          >
            <figure>
              <Image
                src={slide.src}
                alt={slide.alt}
                width={800}
                height={560}
                sizes="(min-width: 70rem) 33vw, (min-width: 48rem) 50vw, 85vw"
                loading={i === 0 ? "eager" : "lazy"}
              />
              <figcaption>
                <strong>{slide.title}</strong>
                <span>{slide.caption}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}
