"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface ThankYouCard2Props {
  scrollRoot?: HTMLElement | null;
}

export default function ThankYouCard2({ scrollRoot }: ThankYouCard2Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const img = imgRef.current;
    if (!section || !img) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    gsap.set(img, { opacity: 0.72, scale: 1.04 });

    const st = ScrollTrigger.create({
      trigger: section,
      scroller: scrollRoot || undefined,
      start: "top 80%",
      once: true,
      onEnter: () => {
        gsap.to(img, {
          opacity: 1,
          scale: 1,
          duration: 0.9,
          ease: "power2.out",
        });
      },
    });

    const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(rafId);
      st.kill();
    };
  }, [scrollRoot]);

  return (
    <section
      ref={sectionRef}
      className="c2-bg-section"
      aria-label="Thank You — Aditya & Chirag"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src="/cards/kundan-card2/thankyou-bg.jpg"
        alt="Thank You — Our best day starts with you there—see you on the dance floor. With love, Aditya & Chirag & the Harpale and Nagpal families."
        className="c2-bg-img"
      />
    </section>
  );
}
