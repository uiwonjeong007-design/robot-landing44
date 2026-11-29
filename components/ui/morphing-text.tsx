"use client";

import React, { useCallback, useEffect, useId, useRef } from "react";

import { cn } from "@/lib/utils";

const morphTime = 1.5;
const cooldownTime = 0.5;

const useMorphingText = (texts: string[]) => {
  const textIndexRef = useRef(0);
  const morphRef = useRef(0);
  const cooldownRef = useRef(0);
  const timeRef = useRef<number | null>(null);

  const text1Ref = useRef<HTMLSpanElement>(null);
  const text2Ref = useRef<HTMLSpanElement>(null);

  const setStyles = useCallback(
    (fraction: number) => {
      const [current1, current2] = [text1Ref.current, text2Ref.current];
      if (!current1 || !current2 || texts.length === 0) return;

      const safeFraction = Math.max(0.0001, Math.min(1, fraction));
      current2.style.filter = `blur(${Math.min(8 / safeFraction - 8, 100)}px)`;
      current2.style.opacity = `${Math.pow(safeFraction, 0.4) * 100}%`;

      const invertedFraction = Math.max(0.0001, Math.min(1, 1 - safeFraction));
      current1.style.filter = `blur(${Math.min(8 / invertedFraction - 8, 100)}px)`;
      current1.style.opacity = `${Math.pow(invertedFraction, 0.4) * 100}%`;

      current1.textContent = texts[textIndexRef.current % texts.length];
      current2.textContent = texts[(textIndexRef.current + 1) % texts.length];
    },
    [texts],
  );

  const doMorph = useCallback(() => {
    morphRef.current -= cooldownRef.current;
    cooldownRef.current = 0;

    let fraction = morphRef.current / morphTime;

    if (fraction > 1) {
      cooldownRef.current = cooldownTime;
      fraction = 1;
    }

    setStyles(fraction);

    if (fraction === 1) {
      textIndexRef.current++;
    }
  }, [setStyles]);

  const doCooldown = useCallback(() => {
    morphRef.current = 0;
    const [current1, current2] = [text1Ref.current, text2Ref.current];
    if (current1 && current2) {
      current2.style.filter = "none";
      current2.style.opacity = "100%";
      current1.style.filter = "none";
      current1.style.opacity = "0%";
    }
  }, []);

  useEffect(() => {
    if (texts.length === 0) return;

    let animationFrameId = 0;
    timeRef.current = performance.now();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const now = performance.now();
      const dt = Math.min((now - (timeRef.current ?? now)) / 1000, 0.1);
      timeRef.current = now;

      cooldownRef.current -= dt;

      if (cooldownRef.current <= 0) doMorph();
      else doCooldown();
    };

    animate();
    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [doMorph, doCooldown, texts.length]);

  return { text1Ref, text2Ref };
};

interface MorphingTextProps {
  className?: string;
  texts: string[];
}

const Texts: React.FC<Pick<MorphingTextProps, "texts">> = ({ texts }) => {
  const { text1Ref, text2Ref } = useMorphingText(texts);
  return (
    <>
      <span className="sr-only">{texts[0] ?? ""}</span>
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 m-auto inline-block w-full"
        ref={text1Ref}
      >
        {texts[0] ?? ""}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 m-auto inline-block w-full opacity-0"
        ref={text2Ref}
      />
    </>
  );
};

const SvgFilters: React.FC<{ filterId: string }> = ({ filterId }) => (
  <svg
    aria-hidden="true"
    className="pointer-events-none fixed h-0 w-0 overflow-hidden opacity-0"
    preserveAspectRatio="xMidYMid slice"
  >
    <defs>
      <filter id={filterId}>
        <feColorMatrix
          in="SourceGraphic"
          type="matrix"
          values="1 0 0 0 0
                  0 1 0 0 0
                  0 0 1 0 0
                  0 0 0 255 -140"
        />
      </filter>
    </defs>
  </svg>
);

/**
 * Gooey threshold-filtered morphing text animation cycling smoothly through words.
 */
const MorphingText: React.FC<MorphingTextProps> = ({ texts, className }) => {
  const rawId = useId();
  const filterId = `morph-threshold-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  return (
    <div
      className={cn(
        "relative mx-auto h-16 w-full max-w-screen-md text-center font-sans text-[40pt] font-bold leading-none md:h-24 lg:text-[6rem]",
        className,
      )}
      style={{ filter: `url(#${filterId}) blur(0.6px)` }}
    >
      <Texts texts={texts} />
      <SvgFilters filterId={filterId} />
    </div>
  );
};

export { MorphingText };
