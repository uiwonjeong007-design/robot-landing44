"use client";

import React from "react";
import { SplineScene } from "@/components/ui/splite";
import { Spotlight } from "@/components/ui/spotlight";
import { MorphingText } from "@/components/ui/morphing-text";

interface HeroSectionProps {
  onStartCoding: () => void;
  onWatchDemo: () => void;
}

const SPLINE_SCENE_URL =
  "https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode";

const DYNAMIC_WORDS: string[] = ["Vibe.", "Instinct.", "Intent.", "Mind."];

function HeroSplineFallback() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
      <div className="relative flex h-36 w-36 items-center justify-center rounded-full border border-slate-700/60 bg-slate-900/70">
        <div className="h-24 w-24 rounded-full border border-orange-400/30 bg-orange-500/10" />
        <div className="h-10 w-10 rounded-full border border-orange-300/50 bg-orange-400/20" />
        <span className="absolute h-2.5 w-2.5 rounded-full bg-orange-400" />
      </div>
      <p className="mt-6 text-xs font-medium tracking-[0.16em] text-slate-300 uppercase">
        Interactive 3D Core
      </p>
      <p className="mt-1.5 max-w-[240px] text-xs leading-relaxed text-slate-400">
        WebGL 지원 환경에서 실시간 3D 로봇 인터랙션이 활성화됩니다.
      </p>
    </div>
  );
}

function HeroSplineLoading() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <span className="h-7 w-7 animate-spin rounded-full border-2 border-slate-700 border-t-orange-400" />
        <span className="text-[11px] font-medium tracking-[0.16em] text-slate-400 uppercase">
          Initializing 3D
        </span>
      </div>
    </div>
  );
}

/**
 * First-screen Hero section pairing warm beige typography and Canvas particle text
 * with an interactive Spline 3D robot centerpiece.
 */
export function HeroSection({ onStartCoding, onWatchDemo }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#f8f3e9] pt-24 pb-16 lg:pt-28 lg:pb-20"
    >
      {/* Subtle architectural hairline atmosphere in warm beige */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_65%_55%_at_72%_0%,rgba(214,190,156,0.30),transparent)]"
      />

      <div className="relative mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Content */}
          <div className="relative z-10 max-w-2xl lg:col-span-6">
            {/* Release Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#c9b79a] bg-[#fcf9f2]/95 px-3.5 py-1.5 text-[12px] font-medium tracking-[-0.01em] text-slate-700 shadow-[0_1px_2px_rgba(41,38,32,0.06)] backdrop-blur-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
              <span>VibeCoding 2.0 is Here</span>
            </div>

            {/* Primary H1 with Morphing Text */}
            <h1 className="mt-7 text-[2.65rem] leading-[1.05] font-bold tracking-[-0.038em] text-slate-950 sm:text-[3.6rem] lg:text-[4rem] xl:text-[4.4rem]">
              <span className="block">Code with your</span>
              <span className="mt-1 block">
                <MorphingText
                  texts={DYNAMIC_WORDS}
                  className="mx-0 h-[1.18em] max-w-[460px] text-left text-[1em] leading-[1.05] font-bold tracking-[-0.035em] text-[#ea580c] select-none md:h-[1.18em] lg:text-[1em]"
                />
              </span>
            </h1>

            {/* Korean Supporting Description */}
            <p className="mt-6 max-w-[490px] text-[16.5px] leading-[1.72] font-normal tracking-[-0.01em] text-slate-600 sm:text-[17.5px]">
              구현은 에이전트에 맡기세요. 당신은 그저 상상하고, 원하는 감각을
              전달하세요. 아름답고 완벽한 코드를 즉시 만들어보세요.
            </p>

            {/* Primary and secondary CTAs keep the original restrained contrast. */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onStartCoding}
                className="group inline-flex items-center gap-2.5 rounded-full bg-slate-950 px-6 py-3.5 text-[14.5px] font-medium tracking-[-0.01em] text-white shadow-[0_1px_2px_rgba(41,38,32,0.08)] transition-all duration-200 hover:bg-slate-800"
              >
                <span>Start Vibe Coding</span>
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                >
                  <path
                    d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <button
                type="button"
                onClick={onWatchDemo}
                className="inline-flex items-center gap-2.5 rounded-full border border-[#c9b79a] bg-[#fcf9f2] px-6 py-3.5 text-[14.5px] font-medium tracking-[-0.01em] text-slate-900 transition-all duration-200 hover:border-slate-400 hover:bg-slate-100"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#ea580c] bg-orange-50 text-[#ea580c]">
                  <svg
                    viewBox="0 0 12 12"
                    fill="currentColor"
                    className="ml-0.5 h-2.5 w-2.5"
                    aria-hidden="true"
                  >
                    <path d="M3 2.3L9.5 6L3 9.7V2.3Z" />
                  </svg>
                </span>
                <span>Watch the Demo</span>
              </button>
            </div>

            {/* Bottom Native Era Tagline */}
            <div className="mt-12 max-w-[440px] border-t border-[#d4c4a8] pt-7">
              <p className="text-[13px] font-semibold tracking-[-0.01em] text-slate-900">
                A more native way to build in the AI era
              </p>
              <p className="mt-1 text-[13px] tracking-[-0.01em] text-slate-500">
                만드는 방식 자체를 AI에 맞게 다시 정의해보세요
              </p>
            </div>
          </div>

          {/* Right Content (Desktop centerpiece) / Subtle Atmospheric Background Overlay (Mobile) */}
          <div className="pointer-events-none absolute -inset-x-6 -top-10 -bottom-10 z-0 opacity-[0.16] [mask-image:radial-gradient(ellipse_at_68%_40%,black_20%,transparent_76%)] lg:pointer-events-auto lg:relative lg:inset-auto lg:z-10 lg:col-span-6 lg:h-[580px] lg:opacity-100 lg:[mask-image:none] xl:h-[630px]">
            <div className="relative h-full w-full overflow-hidden lg:rounded-[28px] lg:border lg:border-[#c9b79a] lg:bg-[#211e19] lg:shadow-[0_32px_90px_-28px_rgba(41,38,32,0.22)]">
              <Spotlight
                className="hidden lg:block"
                size={340}
                fill="rgba(188, 137, 84, 0.14)"
              />

              {/* Subtle architectural grid lines inside desktop 3D stage */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(to_right,rgba(210,194,167,0.09)_1px,transparent_1px),linear-gradient(to_bottom,rgba(210,194,167,0.09)_1px,transparent_1px)] bg-[size:48px_48px] lg:block"
              />

              <SplineScene
                scene={SPLINE_SCENE_URL}
                className="relative z-10 h-full w-full"
                fallback={<HeroSplineFallback />}
                loadingFallback={<HeroSplineLoading />}
              />

              {/* Subtle desktop viewport label */}
              <div className="pointer-events-none absolute bottom-4 left-5 z-20 hidden items-center gap-2 rounded-full border border-white/10 bg-slate-950/65 px-3 py-1.5 backdrop-blur-md lg:inline-flex">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
                <span className="text-[11px] font-medium tracking-[0.04em] text-slate-200">
                  Interactive 3D · Move cursor to interact
                </span>
              </div>
            </div>
          </div>

          {/* Mobile beige readability veil above the subtle Spline background overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-b from-[#f2eadb]/75 via-[#f2eadb]/60 to-[#f2eadb]/95 lg:hidden"
          />
        </div>
      </div>
    </section>
  );
}
