"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { animate } from "framer-motion";
import SaveTheDateCard2 from "./SaveTheDateCard2";
import OurMemoriesCard2 from "./OurMemoriesCard2";
import CelebrationsCard2 from "./CelebrationsCard2";
import CountdownCard2 from "./CountdownCard2";
import ThankYouCard2 from "./ThankYouCard2";
import AmbientPetals from "../card1/AmbientPetals";
import BackgroundMusic, { BackgroundMusicHandle } from "../card1/BackgroundMusic";
import "../card1/kundan.css";
import "./card2.css";

const CLASP_SPARKLES = [
  { top: "12%", left: "50%", size: 14, delay: "0.2s" },
  { top: "28%", left: "22%", size: 11, delay: "0.9s" },
  { top: "29%", left: "79%", size: 12, delay: "1.6s" },
  { top: "48%", left: "10%", size: 12, delay: "2.2s" },
  { top: "49%", left: "90%", size: 11, delay: "0.6s" },
  { top: "73%", left: "34%", size: 12, delay: "1.4s" },
  { top: "91%", left: "50%", size: 11, delay: "2.0s" },
];

interface Petal {
  x: number;
  y: number;
  dx: number;
  delay: number;
  r: number;
  phase: number;
  spin: number;
}

export default function KundanCard2Page() {
  const stageRef = useRef<HTMLElement>(null);
  const musicRef = useRef<BackgroundMusicHandle>(null);
  const [stageEl, setStageEl] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    setStageEl(stage);

    gsap.registerPlugin(Draggable);

    const q = <T extends Element = HTMLElement>(sel: string) =>
      stage.querySelector<T>(sel)!;

    const heroFrame = q<HTMLElement>(".hero-frame");
    const gardenVideo = stage.querySelector<HTMLVideoElement>(".garden-video");
    const gardenPoster = stage.querySelector<HTMLImageElement>(".garden-video-poster");
    const secondSection = q<HTMLElement>(".second");
    const continueBtn = stage.querySelector<HTMLButtonElement>(".continue");
    const cover = q<HTMLDivElement>(".cover");
    const ribbonStage = q<HTMLDivElement>(".ribbon-stage");
    const ribbonCanvas = q<HTMLCanvasElement>(".ribbon-canvas");
    const ribbonCtx = ribbonCanvas.getContext("2d")!;
    const ribbonPoster = q<HTMLImageElement>(".ribbon-video-poster");
    const jhumkaBtn = q<HTMLButtonElement>(".jhumka-handle");
    const silkSplitLeft = q<HTMLDivElement>(".silk-split-left");
    const silkSplitRight = q<HTMLDivElement>(".silk-split-right");
    const replayBtn = stage.querySelector<HTMLButtonElement>(".replay");

    const folioWrap = q<HTMLDivElement>(".folio-wrap");
    const lockZone = q<HTMLDivElement>(".lock-zone");
    const claspBtn = q<HTMLButtonElement>(".clasp");
    const gateLeft = q<HTMLDivElement>(".gate-left");
    const gateRight = q<HTMLDivElement>(".gate-right");
    const railEl = q<HTMLDivElement>(".rail");
    const railStopper = q<HTMLDivElement>(".rail-stopper");
    const sealTrackArrow = q<HTMLSpanElement>(".seal-track-arrow");
    const letterEl = q<HTMLDivElement>(".letter");
    const claspInstruction = q<HTMLDivElement>(".clasp-instruction");
    const folioReplayBtn = stage.querySelector<HTMLButtonElement>(".folio-replay");
    const innerGlow = q<HTMLDivElement>(".inner-glow");
    const petalsCanvas = q<HTMLCanvasElement>(".folio-petals");
    const petalsCtx = petalsCanvas.getContext("2d")!;

    stage.style.setProperty(
      "--garden",
      'url("/cards/kundan-card1/garden.webp")'
    );
    stage.style.setProperty(
      "--letter-paper",
      'url("/cards/kundan-card1/letter-paper.webp")'
    );

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const clamp01 = gsap.utils.clamp(0, 1);
    const smoothstep = (t: number) => t * t * (3 - 2 * t);

    // ─────────────────── HERO COVER (DRAG JHUMKA -> SMOOTH CANVAS FRAMES -> SPLIT SILK) ───────────────────
    const TOTAL_RIBBON_FRAMES = 48;
    const ribbonFrames: HTMLImageElement[] = Array.from(
      { length: TOTAL_RIBBON_FRAMES },
      (_, idx) => {
        const img = new window.Image();
        const num = String(idx + 1).padStart(3, "0");
        img.src = `/cards/kundan-card2/ribbon-frames/frame_${num}.jpg`;
        return img;
      }
    );

    let heroH = 0;
    let dragMaxY = 0;
    let ribbonProgress = 0;
    let smoothedProgress = 0;
    let lastDrawnFrame = -1;
    let heroOpened = false;
    let heroAnimating = false;
    let heroDragged = false;
    let heroMotion: ReturnType<typeof animate> | null = null;
    let splitTween: gsap.core.Timeline | null = null;
    let frameRafId = 0;

    const drawRibbonFrame = (p: number) => {
      const idx = Math.min(
        TOTAL_RIBBON_FRAMES - 1,
        Math.max(0, Math.round(p * (TOTAL_RIBBON_FRAMES - 1)))
      );
      if (idx === lastDrawnFrame) return;
      const frame = ribbonFrames[idx];
      if (!frame || !frame.complete || frame.naturalWidth === 0) return;

      const cw = ribbonCanvas.width;
      const ch = ribbonCanvas.height;
      if (cw === 0 || ch === 0) return;

      // Cover-fit draw into canvas
      const imgAspect = frame.naturalWidth / frame.naturalHeight;
      const canAspect = cw / ch;
      let dw = cw;
      let dh = ch;
      let dx = 0;
      let dy = 0;
      if (imgAspect > canAspect) {
        dw = ch * imgAspect;
        dx = (cw - dw) / 2;
      } else {
        dh = cw / imgAspect;
        dy = (ch - dh) / 2;
      }
      ribbonCtx.drawImage(frame, dx, dy, dw, dh);
      lastDrawnFrame = idx;
      if (ribbonPoster) {
        gsap.set(ribbonPoster, { autoAlpha: 0 });
      }
    };

    const tickRibbonCanvas = () => {
      if (!heroOpened) {
        smoothedProgress += (ribbonProgress - smoothedProgress) * 0.32;
        if (Math.abs(ribbonProgress - smoothedProgress) < 0.002) {
          smoothedProgress = ribbonProgress;
        }
        drawRibbonFrame(smoothedProgress);
      }
      frameRafId = requestAnimationFrame(tickRibbonCanvas);
    };
    frameRafId = requestAnimationFrame(tickRibbonCanvas);

    const setRibbonProgress = (p: number, updateHandle = true) => {
      ribbonProgress = clamp01(p);
      if (updateHandle) {
        gsap.set(jhumkaBtn, { y: ribbonProgress * dragMaxY });
      }
    };

    const resizeHero = () => {
      const rect = heroFrame.getBoundingClientRect();
      heroH = rect.height;
      dragMaxY = heroH * 0.24;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      ribbonCanvas.width = Math.round(rect.width * dpr);
      ribbonCanvas.height = Math.round(rect.height * dpr);
      lastDrawnFrame = -1;
      drawRibbonFrame(smoothedProgress);
      if (!heroOpened) {
        jhumkaDraggable?.applyBounds({ minY: 0, maxY: dragMaxY });
        setRibbonProgress(ribbonProgress);
      }
    };

    const finishHeroOpen = () => {
      heroOpened = true;
      heroAnimating = false;
      cover.inert = true;
      gsap.set(cover, { autoAlpha: 0 });
      if (replayBtn) gsap.set(replayBtn, { autoAlpha: 1 });
      stage.style.overflowY = "auto";
      secondSection.inert = false;
      requestAnimationFrame(() => ScrollTrigger.refresh());
      if (continueBtn) {
        gsap.set(continueBtn, { autoAlpha: 1 });
        continueBtn.focus({ preventScroll: true });
      }
    };

    const splitSilkPanels = () => {
      musicRef.current?.start();
      if (gardenVideo) {
        gardenVideo.currentTime = 0;
        const hidePoster = () => {
          if (gardenPoster) gsap.set(gardenPoster, { autoAlpha: 0 });
        };
        gardenVideo.addEventListener("playing", hidePoster, { once: true });
        gardenVideo.play().catch(() => {
          hidePoster();
        });
      }
      if (reducedMotion) {
        finishHeroOpen();
        return;
      }
      splitTween?.kill();
      gsap.set([silkSplitLeft, silkSplitRight], {
        autoAlpha: 1,
        xPercent: 0,
      });
      gsap.set(ribbonStage, { autoAlpha: 0 });

      splitTween = gsap
        .timeline({ onComplete: finishHeroOpen })
        .to(silkSplitLeft, {
          xPercent: -102,
          duration: 0.72,
          ease: "power3.inOut",
        })
        .to(
          silkSplitRight,
          {
            xPercent: 102,
            duration: 0.72,
            ease: "power3.inOut",
          },
          0
        );
    };

    const animateRibbonTo = (target: number) => {
      if (heroAnimating || heroOpened) return;
      heroAnimating = true;
      jhumkaDraggable.disable();
      heroMotion?.stop();
      const start = ribbonProgress;
      if (target === 1 && navigator.vibrate) navigator.vibrate(12);

      if (reducedMotion) {
        setRibbonProgress(target);
        if (target === 1) {
          splitSilkPanels();
        } else {
          heroAnimating = false;
          jhumkaDraggable.enable();
        }
        return;
      }

      const duration = target === 1 ? Math.max(0.45, (1 - start) * 1.45) : undefined;
      heroMotion = animate(start, target, {
        type: target === 1 ? "tween" : "spring",
        duration,
        ease: target === 1 ? [0.22, 0.78, 0.22, 1] : undefined,
        stiffness: 240,
        damping: 26,
        onUpdate: (val) => setRibbonProgress(val),
        onComplete: () => {
          setRibbonProgress(target);
          if (target === 1) {
            splitSilkPanels();
          } else {
            heroAnimating = false;
            jhumkaDraggable.enable();
            jhumkaDraggable.update(true);
          }
        },
      });
    };

    const jhumkaDraggable = Draggable.create(jhumkaBtn, {
      type: "y",
      bounds: { minY: 0, maxY: dragMaxY },
      edgeResistance: 0.96,
      minimumMovement: 4,
      inertia: false,
      onPress() {
        heroDragged = false;
        heroMotion?.stop();
        musicRef.current?.start();
      },
      onDrag() {
        heroDragged = true;
        setRibbonProgress(this.y / dragMaxY, false);
      },
      onDragEnd() {
        if (heroDragged) {
          animateRibbonTo(ribbonProgress >= 0.32 ? 1 : 0);
        }
      },
      onClick() {
        musicRef.current?.start();
        if (!heroDragged) animateRibbonTo(1);
      },
    })[0];

    resizeHero();

    const onJhumkaKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        musicRef.current?.start();
        animateRibbonTo(1);
      }
    };

    const onReplayClick = () => {
      if (!heroOpened) return;
      stage.scrollTop = 0;
      stage.style.overflowY = "hidden";
      secondSection.inert = true;
      if (continueBtn) gsap.set(continueBtn, { autoAlpha: 0 });
      heroDragged = false;
      heroAnimating = false;
      heroOpened = false;
      heroMotion?.stop();
      splitTween?.kill();
      if (gardenVideo) {
        gardenVideo.pause();
        gardenVideo.currentTime = 0;
      }
      if (gardenPoster) gsap.set(gardenPoster, { autoAlpha: 1 });
      cover.inert = false;
      gsap.set(cover, { autoAlpha: 1 });
      gsap.set(ribbonStage, { autoAlpha: 1 });
      gsap.set([silkSplitLeft, silkSplitRight], {
        autoAlpha: 0,
        xPercent: 0,
      });
      if (replayBtn) gsap.set(replayBtn, { autoAlpha: 0 });
      setRibbonProgress(0);
      smoothedProgress = 0;
      lastDrawnFrame = -1;
      drawRibbonFrame(0);
      jhumkaDraggable.enable();
      jhumkaDraggable.update(true);
      jhumkaBtn.focus({ preventScroll: true });
    };

    const onContinueClick = () => {
      stage.scrollTo({
        top: heroFrame.offsetHeight,
        behavior: reducedMotion ? "instant" : "smooth",
      });
    };

    jhumkaBtn.addEventListener("keydown", onJhumkaKeyDown);
    replayBtn?.addEventListener("click", onReplayClick);
    continueBtn?.addEventListener("click", onContinueClick);

    const heroObserver = new ResizeObserver(resizeHero);
    heroObserver.observe(heroFrame);
    setRibbonProgress(0);

    // ─────────────────── SECOND SECTION (SLIDE THE CLASP) ───────────────────
    let slideMaxX = 0;
    let folioProgress = 0;
    let folioOpened = false;
    let folioAnimating = false;
    let folioDragged = false;
    let folioMotion: ReturnType<typeof animate> | null = null;
    let petalTween: gsap.core.Tween | null = null;
    let petals: Petal[] = [];

    const resizeFolio = () => {
      const rect = folioWrap.getBoundingClientRect();
      slideMaxX = rect.width * 0.26;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      petalsCanvas.width = rect.width * dpr;
      petalsCanvas.height = rect.height * dpr;
      petalsCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!folioOpened) {
        claspDraggable?.applyBounds({ minX: 0, maxX: slideMaxX });
        setFolioProgress(folioProgress);
      }
    };

    const setFolioProgress = (p: number, updateClasp = true) => {
      folioProgress = p = clamp01(p);
      const claspEase = smoothstep(clamp01(p / 0.45));
      const gateEase = smoothstep(clamp01((p - 0.31) / 0.69));
      const letterEase = smoothstep(clamp01((p - 0.43) / 0.57));

      if (updateClasp) {
        gsap.set(claspBtn, { x: slideMaxX * clamp01(p / 0.67) });
      }
      gsap.set(claspBtn, {
        rotation: claspEase * 15,
        scale: 1 - claspEase * 0.08,
        opacity: 1 - smoothstep(clamp01((p - 0.67) / 0.26)),
      });
      gsap.set(railEl, {
        x: slideMaxX * claspEase * 0.58,
        y: -10 * claspEase,
        rotation: 5 * claspEase,
        scaleX: 1 - 0.18 * claspEase,
        opacity: 1 - smoothstep(clamp01((p - 0.46) / 0.28)),
      });
      gsap.set(railStopper, { opacity: 1 - claspEase });
      gsap.set(sealTrackArrow, { opacity: 1 - claspEase });
      gsap.set(gateLeft, {
        rotationY: -116 * gateEase,
        x: -11 * gateEase,
        opacity: 1 - smoothstep(clamp01((p - 0.8) / 0.2)),
      });
      gsap.set(gateRight, {
        rotationY: 116 * gateEase,
        x: 11 * gateEase,
        opacity: 1 - smoothstep(clamp01((p - 0.8) / 0.2)),
      });
      gsap.set(letterEl, {
        scale: 0.94 + 0.06 * letterEase,
        y: 11 * (1 - letterEase),
        opacity: letterEase,
      });
      gsap.set(innerGlow, {
        opacity: Math.sin(gateEase * Math.PI) * 0.8,
      });
      gsap.set(claspInstruction, {
        opacity: 1 - smoothstep(clamp01(p * 2)),
        y: 8 * claspEase,
      });
    };

    const launchPetals = () => {
      if (reducedMotion) return;
      petalTween?.kill();
      const w = folioWrap.clientWidth;
      const h = folioWrap.clientHeight;
      petals = Array.from({ length: 24 }, () => ({
        x: w * (0.15 + Math.random() * 0.7),
        y: h * (0.2 + Math.random() * 0.36),
        dx: (Math.random() - 0.5) * 120,
        delay: Math.random() * 0.25,
        r: 3 + Math.random() * 5,
        phase: Math.random() * 6,
        spin: (Math.random() - 0.5) * 9,
      }));
      const state = { v: 0 };
      petalTween = gsap.to(state, {
        v: 1,
        duration: 1.6,
        ease: "none",
        onUpdate: () => {
          const curW = folioWrap.clientWidth;
          const curH = folioWrap.clientHeight;
          petalsCtx.clearRect(0, 0, curW, curH);
          for (const petal of petals) {
            const t = clamp01((state.v - petal.delay) / (1 - petal.delay));
            if (t <= 0 || t >= 1) continue;
            const px =
              petal.x + Math.sin(t * 5 + petal.phase) * 28 + t * petal.dx;
            const py = petal.y - t * 120 + t * t * curH * 0.65;
            const alpha = Math.sin(t * Math.PI) * 0.8;
            petalsCtx.save();
            petalsCtx.translate(px, py);
            petalsCtx.rotate(t * petal.spin + petal.phase);
            petalsCtx.globalAlpha = alpha;
            const grad = petalsCtx.createLinearGradient(-6, -3, 5, 7);
            grad.addColorStop(0, "#f4c8b3");
            grad.addColorStop(0.6, "#bb776f");
            grad.addColorStop(1, "#8f4f4d");
            petalsCtx.fillStyle = grad;
            petalsCtx.beginPath();
            petalsCtx.ellipse(0, 0, petal.r, petal.r * 0.53, 0.35, 0, Math.PI * 2);
            petalsCtx.fill();
            petalsCtx.restore();
          }
        },
        onComplete: () => {
          petalsCtx.clearRect(0, 0, folioWrap.clientWidth, folioWrap.clientHeight);
        },
      });
    };

    const animateFolioTo = (target: number) => {
      if (folioAnimating || folioOpened) return;
      folioAnimating = true;
      claspDraggable.disable();
      folioMotion?.stop();
      if (target === 1 && navigator.vibrate) navigator.vibrate(10);

      const finish = () => {
        setFolioProgress(target);
        if (target === 1) {
          folioOpened = true;
          folioAnimating = false;
          claspDraggable.disable();
          lockZone.inert = true;
          lockZone.style.pointerEvents = "none";
          letterEl.setAttribute("aria-hidden", "false");
          if (folioReplayBtn) {
            gsap.set(folioReplayBtn, { autoAlpha: 1 });
          }
          launchPetals();
          folioReplayBtn?.focus({ preventScroll: true });
        } else {
          folioAnimating = false;
          claspDraggable.enable();
          claspDraggable.update(true);
        }
      };

      if (reducedMotion) {
        finish();
        return;
      }

      folioMotion = animate(folioProgress, target, {
        type: target ? "tween" : "spring",
        duration: target ? 0.84 : undefined,
        ease: target ? [0.22, 0.8, 0.18, 1] : undefined,
        stiffness: 235,
        damping: 27,
        onUpdate: (val) => setFolioProgress(val),
        onComplete: finish,
      });
    };

    const claspDraggable = Draggable.create(claspBtn, {
      type: "x",
      bounds: { minX: 0, maxX: slideMaxX },
      minimumMovement: 4,
      edgeResistance: 1,
      inertia: false,
      onPress() {
        folioDragged = false;
        folioMotion?.stop();
      },
      onDrag() {
        folioDragged = true;
        setFolioProgress((this.x / slideMaxX) * 0.67, false);
      },
      onDragEnd() {
        if (folioDragged) animateFolioTo(folioProgress >= 0.27 ? 1 : 0);
      },
      onClick() {
        if (!folioDragged) animateFolioTo(1);
      },
    })[0];

    resizeFolio();

    const onClaspKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        animateFolioTo(1);
      }
    };
    const onFolioReplayClick = () => {
      if (!folioOpened) return;
      folioDragged = false;
      folioAnimating = false;
      folioOpened = false;
      petalTween?.kill();
      petalsCtx.clearRect(0, 0, folioWrap.clientWidth, folioWrap.clientHeight);
      lockZone.inert = false;
      lockZone.style.pointerEvents = "";
      letterEl.setAttribute("aria-hidden", "true");
      if (folioReplayBtn) {
        gsap.set(folioReplayBtn, { autoAlpha: 0 });
      }
      setFolioProgress(0);
      claspDraggable.enable();
      claspDraggable.update(true);
      claspBtn.focus({ preventScroll: true });
    };

    claspBtn.addEventListener("keydown", onClaspKeyDown);
    folioReplayBtn?.addEventListener("click", onFolioReplayClick);

    const folioObserver = new ResizeObserver(resizeFolio);
    folioObserver.observe(folioWrap);
    setFolioProgress(0);

    return () => {
      cancelAnimationFrame(frameRafId);
      heroMotion?.stop();
      folioMotion?.stop();
      splitTween?.kill();
      petalTween?.kill();
      jhumkaDraggable?.kill();
      claspDraggable?.kill();
      heroObserver.disconnect();
      folioObserver.disconnect();
      jhumkaBtn.removeEventListener("keydown", onJhumkaKeyDown);
      replayBtn?.removeEventListener("click", onReplayClick);
      continueBtn?.removeEventListener("click", onContinueClick);
      claspBtn.removeEventListener("keydown", onClaspKeyDown);
      folioReplayBtn?.removeEventListener("click", onFolioReplayClick);
    };
  }, []);

  return (
    <div className="kundan-root">
      <BackgroundMusic ref={musicRef} />
      <main id="stage" ref={stageRef} className="stage">
        <AmbientPetals />
        <section className="hero-frame" aria-label="Opening invitation">
          <div className="garden" />
          <video
            className="garden-video"
            src="/cards/kundan-card2/curtains-reveal.mp4"
            poster="/cards/kundan-card2/curtains-first.jpg"
            muted
            playsInline
            preload="auto"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/cards/kundan-card2/curtains-first.jpg"
            alt=""
            className="garden-video-poster"
            aria-hidden="true"
          />

          <div className="cover">
            <div className="ribbon-stage">
              <canvas className="ribbon-canvas" aria-hidden="true" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/cards/kundan-card2/ribbon-first.jpg"
                alt="Aditya & Chirag — Pull the jhumka to unthread the ribbon"
                className="ribbon-video-poster"
              />
              <button
                type="button"
                className="jhumka-handle"
                aria-label="Pull the jhumka downward or tap to unthread the ribbon"
              />
            </div>

            <div
              className="silk-split silk-split-left"
              style={{
                backgroundImage: 'url("/cards/kundan-card2/ribbon-last.jpg")',
              }}
              aria-hidden="true"
            />
            <div
              className="silk-split silk-split-right"
              style={{
                backgroundImage: 'url("/cards/kundan-card2/ribbon-last.jpg")',
              }}
              aria-hidden="true"
            />
          </div>
        </section>

        <section
          className="second"
          id="invitation"
          aria-labelledby="section-title"
          inert
        >
          {/* Full-bleed static invitation frame artwork */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/cards/kundan-card1/invitation-bg.jpg"
            alt=""
            className="second-bg"
            aria-hidden="true"
          />

          <div className="section-heading sr-only">
            <p className="eyebrow">With love &amp; blessings</p>
            <h2 id="section-title">
              Our <em>Invitation</em>
            </h2>
          </div>

          <div className="folio-wrap">
            <div className="folio-back">
              <div className="letter" aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="letter-floral"
                  id="letter-floral"
                  alt=""
                  src="/cards/kundan-card1/letter-floral.webp"
                />
                <p className="letter-mantra">Om Gam Ganpataye Namah</p>
                <p className="letter-greeting">Dear family &amp; friends,</p>
                <p className="letter-message">
                  With the blessings of our elders,
                  <br />
                  we invite you to celebrate the beautiful
                  <br />
                  beginning of our forever.
                </p>
                <div className="letter-rule">
                  <span>✦</span>
                </div>
                <div className="family-row">
                  <div>
                    <p className="family-name">Aditya Harpale</p>
                    <p className="family-label">Son of</p>
                    <p>
                      Late. Milind Harpale
                      <br />
                      &amp; Shubhangi Harpale
                    </p>
                  </div>
                  <em>&amp;</em>
                  <div>
                    <p className="family-name">Chirag Nagpal</p>
                    <p className="family-label">Daughter of</p>
                    <p>
                      Neeru &amp; Krishan
                      <br />
                      Nagpal
                    </p>
                  </div>
                </div>
                <div className="letter-rule">
                  <span>✦</span>
                </div>
                <p className="letter-love">With love,</p>
                <p className="letter-sign">Harpale &amp; Nagpal families</p>
              </div>
            </div>

            <div className="gate gate-left">
              <div className="gate-front" />
              <div className="gate-reverse" />
            </div>
            <div className="gate gate-right">
              <div className="gate-front" />
              <div className="gate-reverse" />
            </div>
            <div className="inner-glow" />

            <div className="lock-zone">
              <div className="rail">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/cards/kundan-card1/invitation-rail.png"
                  alt=""
                  className="rail-img"
                  aria-hidden="true"
                />
              </div>
              <div className="rail-stopper" aria-hidden="true" />
              <button
                className="clasp"
                type="button"
                aria-label="Slide the clasp right or tap to open the invitation"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  id="clasp-art"
                  alt=""
                  src="/cards/kundan-card1/invitation-clasp-ac.png"
                />
                <span className="pendant-sheen" aria-hidden="true" />
                {CLASP_SPARKLES.map((sp, idx) => (
                  <span
                    key={idx}
                    className="glint-star"
                    aria-hidden="true"
                    style={{
                      top: sp.top,
                      left: sp.left,
                      width: `${sp.size}px`,
                      height: `${sp.size}px`,
                      animationDelay: sp.delay,
                    }}
                  />
                ))}
              </button>
              <span className="seal-track-arrow" aria-hidden="true" />
            </div>

            <canvas className="folio-petals" aria-hidden="true" />
          </div>

          <div className="second-foot">
            <div className="clasp-instruction sr-only" aria-hidden="true">
              <p>Slide to unfold →</p>
              <small>A note from our families</small>
            </div>
          </div>
        </section>

        <SaveTheDateCard2 />
        <OurMemoriesCard2 />
        <CelebrationsCard2 scrollRoot={stageEl} />
        <CountdownCard2 />
        <ThankYouCard2 scrollRoot={stageEl} />
      </main>
    </div>
  );
}
