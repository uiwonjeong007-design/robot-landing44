"use client";

import React, { useEffect, useRef, useState } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  tx: number;
  ty: number;
  size: number;
  alpha: number;
  targetAlpha: number;
  accent: number;
}

interface TargetPoint {
  x: number;
  y: number;
  alpha: number;
}

interface ParticleWordProps {
  words?: readonly string[];
  intervalMs?: number;
  className?: string;
}

const DEFAULT_WORDS = ["Vibe.", "Instinct.", "Intent.", "Mind."] as const;

/**
 * Renders cycling hero keywords as crisp physics-driven Canvas particles.
 */
export function ParticleWord({
  words = DEFAULT_WORDS,
  intervalMs = 3000,
  className,
}: ParticleWordProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canvasReady, setCanvasReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => setReducedMotion(mediaQuery.matches);
    syncPreference();
    mediaQuery.addEventListener("change", syncPreference);
    return () => mediaQuery.removeEventListener("change", syncPreference);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % words.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [words.length, intervalMs]);

  useEffect(() => {
    if (reducedMotion) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const offscreen = document.createElement("canvas");
    const offCtx = offscreen.getContext("2d", { willReadFrequently: true });
    if (!offCtx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let isDisposed = false;
    let currentWordIdx = 0;
    let hasInitialized = false;

    const pointer = { x: -9999, y: -9999, active: false };
    const particles: Particle[] = [];

    const getFontSpec = (w: number, h: number) => {
      const computed = getComputedStyle(container);
      const fontFamily =
        computed.fontFamily ||
        'var(--font-geist-sans), -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      const baseFontSize = Math.min(Math.max(w * 0.19, 44), h * 0.78, 86);
      return { fontFamily, fontSize: baseFontSize };
    };

    const sampleWordTargets = (word: string): TargetPoint[] => {
      if (width <= 0 || height <= 0) return [];

      offscreen.width = Math.max(1, Math.floor(width));
      offscreen.height = Math.max(1, Math.floor(height));

      const { fontFamily, fontSize } = getFontSpec(width, height);
      let fittedSize = fontSize;

      offCtx.clearRect(0, 0, offscreen.width, offscreen.height);
      offCtx.font = `700 ${fittedSize}px ${fontFamily}`;
      const measured = offCtx.measureText(word).width;
      const maxWidth = offscreen.width * 0.94;
      if (measured > maxWidth && measured > 0) {
        fittedSize = fittedSize * (maxWidth / measured);
      }

      offCtx.clearRect(0, 0, offscreen.width, offscreen.height);
      offCtx.font = `700 ${fittedSize}px ${fontFamily}`;
      offCtx.textAlign = "left";
      offCtx.textBaseline = "middle";
      offCtx.fillStyle = "#0F172A";
      offCtx.fillText(word, 2, offscreen.height * 0.52);

      const imageData = offCtx.getImageData(
        0,
        0,
        offscreen.width,
        offscreen.height,
      ).data;

      const step = width < 420 ? 2 : 2;
      const points: TargetPoint[] = [];

      for (let y = 0; y < offscreen.height; y += step) {
        for (let x = 0; x < offscreen.width; x += step) {
          const alphaByte = imageData[(y * offscreen.width + x) * 4 + 3];
          if (alphaByte > 68) {
            points.push({
              x,
              y,
              alpha: Math.min(1, alphaByte / 235),
            });
          }
        }
      }

      return points;
    };

    const morphToWord = (word: string, immediate: boolean) => {
      const targets = sampleWordTargets(word);
      if (targets.length === 0) return;

      // Ensure particle pool fits the densest letter glyph cleanly
      while (particles.length < targets.length) {
        const seed = targets[particles.length % targets.length];
        particles.push({
          x: immediate ? seed.x : seed.x + (Math.random() - 0.5) * 28,
          y: immediate ? seed.y : seed.y + (Math.random() - 0.5) * 18,
          vx: 0,
          vy: 0,
          tx: seed.x,
          ty: seed.y,
          size: width < 420 ? 1.05 : 1.15,
          alpha: immediate ? seed.alpha : 0,
          targetAlpha: seed.alpha,
          accent: immediate ? 0 : 0.75,
        });
      }

      // Shuffle assignment slightly on transitions for fluid dispersion
      for (let i = 0; i < targets.length; i++) {
        const p = particles[i];
        const target = targets[i];
        p.tx = target.x;
        p.ty = target.y;
        p.targetAlpha = target.alpha;
        if (immediate) {
          p.x = target.x;
          p.y = target.y;
          p.vx = 0;
          p.vy = 0;
          p.alpha = target.alpha;
          p.accent = 0;
        } else {
          p.vx += (Math.random() - 0.5) * 4.5;
          p.vy += (Math.random() - 0.5) * 3.4 - 0.6;
          p.accent = 0.85;
        }
      }

      for (let i = targets.length; i < particles.length; i++) {
        const p = particles[i];
        p.targetAlpha = 0;
        p.vx += (Math.random() - 0.5) * 2.5;
        p.vy += (Math.random() - 0.5) * 2.5;
      }
    };

    const resizeCanvas = () => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      morphToWord(words[currentWordIdx], !hasInitialized);
      if (!hasInitialized) {
        hasInitialized = true;
        setCanvasReady(true);
      }
    };

    const animate = () => {
      if (isDisposed) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        const dx = p.tx - p.x;
        const dy = p.ty - p.y;

        p.vx += dx * 0.14;
        p.vy += dy * 0.14;

        if (pointer.active) {
          const pdx = p.x - pointer.x;
          const pdy = p.y - pointer.y;
          const distSq = pdx * pdx + pdy * pdy;
          const radius = 54;
          if (distSq < radius * radius && distSq > 0.1) {
            const dist = Math.sqrt(distSq);
            const force = ((radius - dist) / radius) * 2.8;
            p.vx += (pdx / dist) * force;
            p.vy += (pdy / dist) * force;
            p.accent = Math.min(1, p.accent + 0.35);
          }
        }

        p.vx *= 0.72;
        p.vy *= 0.72;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha += (p.targetAlpha - p.alpha) * 0.18;
        p.accent *= 0.92;

        if (p.alpha < 0.03) continue;

        // Render crisp orange typography (#EA580C) with warm amber highlight (#FB923C) on motion.
        const r = Math.round(234 + (251 - 234) * p.accent);
        const g = Math.round(88 + (146 - 88) * p.accent);
        const b = Math.round(12 + (60 - 12) * p.accent);

        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(animate);
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const observer = new ResizeObserver(() => {
      resizeCanvas();
    });
    observer.observe(container);

    // Wait for font availability before initial sampling when possible
    let activeFontsWait = true;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!isDisposed && activeFontsWait) {
          resizeCanvas();
        }
      });
    }

    resizeCanvas();
    rafId = window.requestAnimationFrame(animate);

    const wordListener = (event: Event) => {
      const custom = event as CustomEvent<number>;
      currentWordIdx = custom.detail;
      morphToWord(words[currentWordIdx], false);
    };
    container.addEventListener("particleword:change", wordListener);
    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      isDisposed = true;
      activeFontsWait = false;
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      container.removeEventListener("particleword:change", wordListener);
      canvas.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [reducedMotion, words]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || reducedMotion) return;
    container.dispatchEvent(
      new CustomEvent("particleword:change", { detail: activeIndex }),
    );
  }, [activeIndex, reducedMotion]);

  const currentWord = words[activeIndex];

  return (
    <div
      ref={containerRef}
      className={`relative inline-flex h-[1.18em] w-full max-w-[460px] items-center select-none ${className ?? ""}`}
    >
      <span className="sr-only" aria-live="polite">
        {currentWord}
      </span>

      {/* Crisp static fallback before canvas initialization or when reduced motion is enabled */}
      <span
        aria-hidden="true"
        className={`pointer-events-none font-bold tracking-[-0.035em] text-[#ea580c] transition-opacity duration-300 ${
          canvasReady && !reducedMotion ? "opacity-0" : "opacity-100"
        }`}
      >
        {currentWord}
      </span>

      {!reducedMotion && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full cursor-default"
        />
      )}
    </div>
  );
}
