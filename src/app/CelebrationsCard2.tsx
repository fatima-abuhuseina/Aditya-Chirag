"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface CelebrationsCard2Props {
  scrollRoot?: HTMLElement | null;
}

interface EventData {
  id: string;
  title: string;
  day: string;
  date: string;
  time: string;
  venue: string;
  artSrc: string;
  artAlt: string;
}

const EVENTS: EventData[] = [
  {
    id: "mehendi",
    title: "Mehendi",
    day: "Saturday",
    date: "6 March 2027",
    time: "7:00 PM Onwards",
    venue: "Elmonte Hotel, Kurukshetra",
    artSrc: "/cards/kundan-card2/events/mehendi.png",
    artAlt: "Mehendi ceremonial henna thali with lotus",
  },
  {
    id: "haldi",
    title: "Haldi",
    day: "Sunday",
    date: "7 March 2027",
    time: "10:00 AM",
    venue: "Elmonte Hotels, Kurukshetra",
    artSrc: "/cards/kundan-card2/events/haldi.png",
    artAlt: "Haldi ceremonial turmeric bowl with marigolds",
  },
  {
    id: "laavan",
    title: "Laavan Pheres",
    day: "Sunday",
    date: "7 March 2027",
    time: "3:00 PM",
    venue: "Shri Nanak Darbar Sahib Gurudwara, Sec 7, Kurukshetra",
    artSrc: "/cards/kundan-card2/events/wedding.png",
    artAlt: "Laavan Pheres sacred wedding ceremony with garlands and lotuses",
  },
  {
    id: "reception",
    title: "Reception",
    day: "Sunday",
    date: "7 March 2027",
    time: "7:00 PM Onwards",
    venue: "The Lalas, Kurukshetra",
    artSrc: "/cards/kundan-card2/events/sangeet.png",
    artAlt: "Reception celebration embroidered velvet dholak and shehnai",
  },
];

export default function CelebrationsCard2({
  scrollRoot,
}: CelebrationsCard2Props) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.registerPlugin(ScrollTrigger);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const eventBlocks = Array.from(
      section.querySelectorAll<HTMLElement>(".c2-event-block")
    );

    if (reducedMotion) {
      eventBlocks.forEach((block) => {
        const parts = block.querySelectorAll(".c2-anim");
        gsap.set(parts, { opacity: 1, y: 0, scale: 1 });
      });
      return;
    }

    const triggers: ScrollTrigger[] = [];

    eventBlocks.forEach((block) => {
      const art = block.querySelector<HTMLElement>(".c2-event-art");
      const title = block.querySelector<HTMLElement>(".c2-event-title");
      const meta = Array.from(
        block.querySelectorAll<HTMLElement>(".c2-event-stagger")
      );

      gsap.set([art, title, ...meta].filter(Boolean), {
        opacity: 0,
        y: 28,
      });
      if (art) {
        gsap.set(art, { scale: 0.9 });
      }

      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: "power3.out" },
      });

      if (art) {
        tl.to(art, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.72,
        });
      }
      if (title) {
        tl.to(
          title,
          {
            opacity: 1,
            y: 0,
            duration: 0.58,
          },
          "-=0.38"
        );
      }
      if (meta.length > 0) {
        tl.to(
          meta,
          {
            opacity: 1,
            y: 0,
            duration: 0.52,
            stagger: 0.1,
          },
          "-=0.34"
        );
      }

      const st = ScrollTrigger.create({
        trigger: block,
        scroller: scrollRoot || undefined,
        start: "top 78%",
        once: true,
        onEnter: () => tl.play(),
      });
      triggers.push(st);
    });

    const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(rafId);
      triggers.forEach((st) => st.kill());
    };
  }, [scrollRoot]);

  return (
    <section
      ref={sectionRef}
      id="celebrations"
      className="c2-celebrations"
      aria-label="The Celebrations"
    >
      {/* Single top crown with "The Celebrations" heading blending seamlessly into the continuous champagne-silk border */}
      <div className="c2-celebrations-top">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/cards/kundan-card2/celebrations-top.jpg"
          alt="The Celebrations"
          className="c2-celebrations-top-img"
        />
      </div>

      {/* Vertically stacked events on continuous champagne-silk background */}
      <div className="c2-events-stream">
        {EVENTS.map((ev, index) => (
          <React.Fragment key={ev.id}>
            <article className="c2-event-block" aria-labelledby={`ev-${ev.id}`}>
              <div className="c2-event-art c2-anim">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={ev.artSrc}
                  alt={ev.artAlt}
                  className="c2-event-art-img"
                />
              </div>

              <h3 id={`ev-${ev.id}`} className="c2-event-title c2-anim">
                {ev.title}
              </h3>

              <p className="c2-event-day c2-event-stagger c2-anim">{ev.day}</p>
              <p className="c2-event-date c2-event-stagger c2-anim">{ev.date}</p>
              <p className="c2-event-time c2-event-stagger c2-anim">{ev.time}</p>
              <p className="c2-event-venue c2-event-stagger c2-anim">
                {ev.venue}
              </p>
            </article>

            {index < EVENTS.length - 1 && (
              <div className="c2-lotus-divider" aria-hidden="true">
                <span className="c2-lotus-line" />
                <span className="c2-lotus-glyph">❀</span>
                <span className="c2-lotus-line" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </section>
  );
}
