"use client";

import React, { useRef, useState } from "react";

const MEMORIES = [
  {
    src: "/cards/kundan-card2/memories/client1.jpg",
    caption: "Where it all began",
  },
  {
    src: "/cards/kundan-card2/memories/client2.jpg",
    caption: "Golden hour smiles",
  },
  {
    src: "/cards/kundan-card2/memories/client3.jpg",
    caption: "Starlit evenings",
  },
  {
    src: "/cards/kundan-card2/memories/client4.jpg",
    caption: "Adventures together",
  },
  {
    src: "/cards/kundan-card2/memories/client5.jpg",
    caption: "Under blue skies",
  },
  {
    src: "/cards/kundan-card2/memories/client6.jpg",
    caption: "Always us",
  },
  {
    src: "/cards/kundan-card2/memories/client7.jpg",
    caption: "Celebrating love",
  },
  {
    src: "/cards/kundan-card2/memories/client8.jpg",
    caption: "Hand in hand",
  },
  {
    src: "/cards/kundan-card2/memories/client9.jpg",
    caption: "Forever starts in Kurukshetra",
  },
];

export default function OurMemoriesCard2() {
  const [activeIdx, setActiveIdx] = useState(0);
  const touchStartXRef = useRef<number | null>(null);

  const prev = () =>
    setActiveIdx((i) => (i - 1 + MEMORIES.length) % MEMORIES.length);
  const next = () => setActiveIdx((i) => (i + 1) % MEMORIES.length);

  return (
    <section className="c2-bg-section" aria-label="Our Memories">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/cards/kundan-card2/memories-bg.jpg"
        alt="Our Memories"
        className="c2-bg-img"
      />

      <div className="c2-memories-overlay">
        {/* Main Scalloped Kundan Frame Slider (Swipe + Thumbnails) */}
        <div
          className="c2-slider-stage"
          onTouchStart={(e) => {
            touchStartXRef.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartXRef.current === null) return;
            const dx = e.changedTouches[0].clientX - touchStartXRef.current;
            touchStartXRef.current = null;
            if (dx < -36) next();
            else if (dx > 36) prev();
          }}
        >
          <div className="c2-slider-frame-wrap">
            <div className="c2-slider-viewport">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                key={MEMORIES[activeIdx].src}
                src={MEMORIES[activeIdx].src}
                alt={MEMORIES[activeIdx].caption}
                className="c2-slider-photo"
              />
            </div>

            <svg
              viewBox="0 0 400 500"
              className="c2-slider-frame-overlay"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="c2GoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f3dfb8" />
                  <stop offset="45%" stopColor="#cfa462" />
                  <stop offset="100%" stopColor="#996b30" />
                </linearGradient>
                <radialGradient id="c2PearlGrad" cx="35%" cy="35%" r="65%">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="65%" stopColor="#f5e9d6" />
                  <stop offset="100%" stopColor="#cbb28a" />
                </radialGradient>
              </defs>

              <path
                d="M 200 18 C 222 36, 250 38, 275 30 C 304 22, 336 38, 344 68 C 372 78, 384 108, 376 138 C 388 175, 388 325, 376 362 C 384 392, 372 422, 344 432 C 336 462, 304 478, 275 470 C 250 462, 222 464, 200 482 C 178 464, 150 462, 125 470 C 96 478, 64 462, 56 432 C 28 422, 16 392, 24 362 C 12 325, 12 175, 24 138 C 16 108, 28 78, 56 68 C 64 38, 96 22, 125 30 C 150 38, 178 36, 200 18 Z"
                fill="none"
                stroke="url(#c2GoldGrad)"
                strokeWidth="12"
                strokeLinejoin="round"
              />
              <path
                d="M 200 28 C 220 44, 246 46, 271 39 C 296 32, 324 46, 332 72 C 358 82, 370 108, 362 135 C 374 172, 374 328, 362 365 C 370 392, 358 418, 332 428 C 324 454, 296 468, 271 461 C 246 454, 220 456, 200 472 C 180 456, 154 454, 129 461 C 104 468, 76 454, 68 428 C 42 418, 30 392, 38 365 C 26 328, 26 172, 38 135 C 30 108, 42 82, 68 72 C 76 46, 104 32, 129 39 C 154 46, 180 44, 200 28 Z"
                fill="none"
                stroke="#78352d"
                strokeWidth="2"
                opacity="0.7"
              />

              {[32, 468].map((cy) => (
                <g key={cy} transform={`translate(200, ${cy})`}>
                  <ellipse cx="-18" cy="0" rx="14" ry="7" fill="#c76e75" stroke="url(#c2GoldGrad)" strokeWidth="1.5" transform="rotate(-18 -18 0)" />
                  <ellipse cx="18" cy="0" rx="14" ry="7" fill="#c76e75" stroke="url(#c2GoldGrad)" strokeWidth="1.5" transform="rotate(18 18 0)" />
                  <ellipse cx="0" cy="-12" rx="7" ry="13" fill="#b44f5a" stroke="url(#c2GoldGrad)" strokeWidth="1.5" />
                  <ellipse cx="0" cy="12" rx="7" ry="13" fill="#b44f5a" stroke="url(#c2GoldGrad)" strokeWidth="1.5" />
                  <circle cx="0" cy="0" r="8.5" fill="url(#c2GoldGrad)" />
                  <circle cx="0" cy="0" r="5" fill="url(#c2PearlGrad)" />
                </g>
              ))}
            </svg>
          </div>
        </div>

        {/* Caption */}
        <p className="c2-slider-caption">{MEMORIES[activeIdx].caption}</p>

        {/* Dot Indicators */}
        <div className="c2-slider-dots" role="tablist" aria-label="Slide indicators">
          {MEMORIES.map((m, idx) => (
            <button
              key={m.src}
              type="button"
              role="tab"
              aria-selected={idx === activeIdx}
              aria-label={`View memory ${idx + 1}`}
              className={`c2-slider-dot ${idx === activeIdx ? "is-active" : ""}`}
              onClick={() => setActiveIdx(idx)}
            />
          ))}
        </div>

        {/* Thumbnail Strip */}
        <div className="c2-slider-thumbs">
          {MEMORIES.map((m, idx) => (
            <button
              key={m.src}
              type="button"
              className={`c2-slider-thumb ${idx === activeIdx ? "is-active" : ""}`}
              onClick={() => setActiveIdx(idx)}
              aria-label={`Select ${m.caption}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={m.src} alt="" className="c2-slider-thumb-img" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
