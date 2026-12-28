"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

export default function SaveTheDateCard2() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const isDrawingRef = useRef(false);
  const lastPtRef = useRef<{ x: number; y: number } | null>(null);
  const strokeCountRef = useRef(0);

  const paintFoil = useCallback(async () => {
    const canvas = canvasRef.current;
    const box = boxRef.current;
    if (!canvas || !box) return;

    const w = box.clientWidth;
    const h = box.clientHeight;
    if (w === 0 || h === 0) return;

    if (document.fonts?.ready) {
      await document.fonts.ready;
    }

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "source-over";

    // Soft champagne-pearl silk foil gradient matching current page theme
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#ead7ba");
    grad.addColorStop(0.35, "#f7ecda");
    grad.addColorStop(0.65, "#dfc398");
    grad.addColorStop(1, "#ccb083");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle silk sheen bands
    const sheen = ctx.createLinearGradient(0, 0, w, h * 0.6);
    sheen.addColorStop(0, "rgba(255, 255, 255, 0)");
    sheen.addColorStop(0.5, "rgba(255, 252, 245, 0.35)");
    sheen.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, w, h);

    // "Scratch to Reveal" in cursive only
    const scriptFamily =
      getComputedStyle(box).getPropertyValue("--font-kundan-script").trim() ||
      '"Great Vibes", cursive';
    ctx.fillStyle = "#6b1d1d";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `400 ${Math.max(26, Math.round(w * 0.13))}px ${scriptFamily}`;
    ctx.fillText("Scratch to Reveal", w / 2, h / 2);
  }, []);

  useEffect(() => {
    if (isRevealed) return;
    paintFoil();
    const ro = new ResizeObserver(() => {
      if (!isRevealed) paintFoil();
    });
    if (boxRef.current) ro.observe(boxRef.current);
    return () => ro.disconnect();
  }, [isRevealed, paintFoil]);

  const checkClearProgress = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const { width, height } = canvas;
    const data = ctx.getImageData(0, 0, width, height).data;
    let cleared = 0;
    let total = 0;
    for (let i = 3; i < data.length; i += 64) {
      total++;
      if (data[i] < 40) cleared++;
    }
    if (total > 0 && cleared / total >= 0.42) {
      setIsRevealed(true);
    }
  }, [isRevealed]);

  const scratchAt = useCallback(
    (clientX: number, clientY: number) => {
      const canvas = canvasRef.current;
      if (!canvas || isRevealed) return;
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.globalCompositeOperation = "destination-out";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = Math.max(28, rect.width * 0.14);

      ctx.beginPath();
      if (lastPtRef.current) {
        ctx.moveTo(lastPtRef.current.x, lastPtRef.current.y);
      } else {
        ctx.moveTo(x - 0.5, y - 0.5);
      }
      ctx.lineTo(x, y);
      ctx.stroke();

      lastPtRef.current = { x, y };
      strokeCountRef.current += 1;
      if (strokeCountRef.current % 8 === 0) {
        checkClearProgress();
      }
    },
    [checkClearProgress, isRevealed]
  );

  return (
    <section className="c2-bg-section" aria-label="Save the Date">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/cards/kundan-card2/save-the-date-bg.jpg"
        alt="Save the Date"
        className="c2-bg-img"
      />

      <div className="c2-std-overlay">
        <div className="c2-scratch-frame-wrap">
          {/* Ornate rectangular scalloped pearl, gold & lotus frame */}
          <svg
            viewBox="0 0 360 250"
            className="c2-scratch-ornate-frame"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="stdGold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f3dfb8" />
                <stop offset="45%" stopColor="#cfa462" />
                <stop offset="100%" stopColor="#996b30" />
              </linearGradient>
              <radialGradient id="stdPearl" cx="35%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="65%" stopColor="#f7ecdb" />
                <stop offset="100%" stopColor="#c9af87" />
              </radialGradient>
            </defs>

            {/* Scalloped rectangular outer band */}
            <rect
              x="12"
              y="12"
              width="336"
              height="226"
              rx="22"
              fill="#f3dec8"
              stroke="url(#stdGold)"
              strokeWidth="4"
            />
            <rect
              x="22"
              y="22"
              width="316"
              height="206"
              rx="16"
              fill="none"
              stroke="url(#stdGold)"
              strokeWidth="2.5"
            />

            {/* Pearl beads along top & bottom */}
            {Array.from({ length: 17 }, (_, i) => 36 + i * 18).map((px) => (
              <React.Fragment key={`tb-${px}`}>
                <circle cx={px} cy="17" r="3.4" fill="url(#stdPearl)" stroke="#b88c52" strokeWidth="0.6" />
                <circle cx={px} cy="233" r="3.4" fill="url(#stdPearl)" stroke="#b88c52" strokeWidth="0.6" />
              </React.Fragment>
            ))}

            {/* Pearl beads along left & right */}
            {Array.from({ length: 11 }, (_, i) => 35 + i * 18).map((py) => (
              <React.Fragment key={`lr-${py}`}>
                <circle cx="17" cy={py} r="3.4" fill="url(#stdPearl)" stroke="#b88c52" strokeWidth="0.6" />
                <circle cx="343" cy={py} r="3.4" fill="url(#stdPearl)" stroke="#b88c52" strokeWidth="0.6" />
              </React.Fragment>
            ))}

            {/* Top & Bottom Center Lotus Medallions */}
            {[17, 233].map((cy) => (
              <g key={`lotus-${cy}`} transform={`translate(180, ${cy})`}>
                <ellipse cx="-16" cy="0" rx="12" ry="6" fill="#c76e75" stroke="url(#stdGold)" strokeWidth="1.2" transform="rotate(-14 -16 0)" />
                <ellipse cx="16" cy="0" rx="12" ry="6" fill="#c76e75" stroke="url(#stdGold)" strokeWidth="1.2" transform="rotate(14 16 0)" />
                <ellipse cx="0" cy="-9" rx="6" ry="11" fill="#b44f5a" stroke="url(#stdGold)" strokeWidth="1.2" />
                <ellipse cx="0" cy="9" rx="6" ry="11" fill="#b44f5a" stroke="url(#stdGold)" strokeWidth="1.2" />
                <circle cx="0" cy="0" r="7" fill="url(#stdGold)" />
                <circle cx="0" cy="0" r="4.2" fill="url(#stdPearl)" />
              </g>
            ))}

            {/* Corner Dusty-Rose Rosettes */}
            {[
              [22, 22],
              [338, 22],
              [22, 228],
              [338, 228],
            ].map(([cx, cy], idx) => (
              <g key={`c-${idx}`} transform={`translate(${cx}, ${cy})`}>
                <circle cx="0" cy="0" r="9" fill="#c76e75" stroke="url(#stdGold)" strokeWidth="1.5" />
                <circle cx="0" cy="0" r="4" fill="url(#stdPearl)" />
              </g>
            ))}
          </svg>

          <div ref={boxRef} className="c2-scratch-box">
            <div className="c2-scratch-reveal">
              <span className="c2-scratch-day">SATURDAY &amp; SUNDAY</span>
              <strong className="c2-scratch-date">6–7 MARCH 2027</strong>
              <span className="c2-scratch-city">Kurukshetra</span>
            </div>

            <canvas
              ref={canvasRef}
              className={`c2-scratch-canvas ${isRevealed ? "is-revealed" : ""}`}
              onPointerDown={(e) => {
                if (isRevealed) return;
                isDrawingRef.current = true;
                lastPtRef.current = null;
                e.currentTarget.setPointerCapture(e.pointerId);
                scratchAt(e.clientX, e.clientY);
              }}
              onPointerMove={(e) => {
                if (!isDrawingRef.current || isRevealed) return;
                scratchAt(e.clientX, e.clientY);
              }}
              onPointerUp={() => {
                isDrawingRef.current = false;
                lastPtRef.current = null;
                checkClearProgress();
              }}
              onPointerCancel={() => {
                isDrawingRef.current = false;
                lastPtRef.current = null;
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
