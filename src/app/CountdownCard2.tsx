"use client";

import React, { useEffect, useState } from "react";

const TARGET_DATE = new Date("2027-03-06T19:00:00+05:30").getTime();

function computeTimeLeft() {
  const diff = Math.max(0, TARGET_DATE - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function CountdownCard2() {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setTime(computeTimeLeft());
    const id = window.setInterval(() => {
      setTime(computeTimeLeft());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const cells = [
    { label: "DAYS", value: mounted ? String(time.days).padStart(2, "0") : "--" },
    { label: "HOURS", value: mounted ? String(time.hours).padStart(2, "0") : "--" },
    { label: "MINUTES", value: mounted ? String(time.minutes).padStart(2, "0") : "--" },
    { label: "SECONDS", value: mounted ? String(time.seconds).padStart(2, "0") : "--" },
  ];

  return (
    <section className="c2-bg-section" aria-label="Wedding Countdown">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/cards/kundan-card2/countdown-bg.jpg"
        alt="Counting Down To Our Forever"
        className="c2-bg-img"
      />

      <div className="c2-countdown-overlay">
        <div className="c2-cd-plaque">
          {/* Ornate scalloped champagne-gold & dusty-rose cartouche */}
          <svg
            viewBox="0 0 420 210"
            className="c2-cd-plaque-svg"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="cdGold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f3dfb8" />
                <stop offset="45%" stopColor="#cfa462" />
                <stop offset="100%" stopColor="#996b30" />
              </linearGradient>
              <radialGradient id="cdInnerBg" cx="50%" cy="50%" r="65%">
                <stop offset="0%" stopColor="#fffaf2" />
                <stop offset="100%" stopColor="#f7e7d4" />
              </radialGradient>
            </defs>

            {/* Outer dusty-rose & gold scalloped cartouche */}
            <path
              d="M 210 10 C 236 30, 266 36, 304 34 C 338 32, 368 48, 376 74 C 388 86, 400 96, 412 105 C 400 114, 388 124, 376 136 C 368 162, 338 178, 304 176 C 266 174, 236 180, 210 200 C 184 180, 154 174, 116 176 C 82 178, 52 162, 44 136 C 32 124, 20 114, 8 105 C 20 96, 32 86, 44 74 C 52 48, 82 32, 116 34 C 154 36, 184 30, 210 10 Z"
              fill="#e4c2b5"
              stroke="url(#cdGold)"
              strokeWidth="4"
              strokeLinejoin="round"
            />

            {/* Inner cream parchment cartouche */}
            <path
              d="M 210 24 C 234 42, 264 47, 300 45 C 330 43, 354 57, 362 80 C 372 90, 382 98, 392 105 C 382 112, 372 120, 362 130 C 354 153, 330 167, 300 165 C 264 163, 234 168, 210 186 C 186 168, 156 163, 120 165 C 90 167, 66 153, 58 130 C 48 120, 38 112, 28 105 C 38 98, 48 90, 58 80 C 66 57, 90 43, 120 45 C 156 47, 186 42, 210 24 Z"
              fill="url(#cdInnerBg)"
              stroke="url(#cdGold)"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />

            {/* Left & Right Lotus Florals */}
            {[46, 374].map((cx, i) => (
              <g
                key={cx}
                transform={`translate(${cx}, 105) scale(${i === 0 ? 1 : -1}, 1)`}
              >
                <ellipse cx="-10" cy="-16" rx="6" ry="12" fill="#8fa278" stroke="url(#cdGold)" strokeWidth="1" transform="rotate(-28 -10 -16)" />
                <ellipse cx="-10" cy="16" rx="6" ry="12" fill="#8fa278" stroke="url(#cdGold)" strokeWidth="1" transform="rotate(28 -10 16)" />
                <ellipse cx="0" cy="-11" rx="7" ry="13" fill="#d98c92" stroke="url(#cdGold)" strokeWidth="1.2" transform="rotate(-12 0 -11)" />
                <ellipse cx="0" cy="11" rx="7" ry="13" fill="#d98c92" stroke="url(#cdGold)" strokeWidth="1.2" transform="rotate(12 0 11)" />
                <ellipse cx="6" cy="0" rx="12" ry="7" fill="#c76e75" stroke="url(#cdGold)" strokeWidth="1.2" />
                <circle cx="0" cy="0" r="5" fill="url(#cdGold)" />
              </g>
            ))}
          </svg>

          <div className="c2-cd-plaque-inner">
            <p className="c2-cd-script">Countdown</p>
            <div className="c2-countdown-grid">
              {cells.map((c) => (
                <div key={c.label} className="c2-countdown-cell">
                  <span className="c2-countdown-val">{c.value}</span>
                  <span className="c2-countdown-lbl">{c.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>


      </div>
    </section>
  );
}
