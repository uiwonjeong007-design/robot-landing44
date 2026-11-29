"use client";

import React from "react";
import { Card } from "@/components/ui/card";
import { Spotlight } from "@/components/ui/spotlight";

export interface PricingCardsProps {
  onSelectPlan: (planName: string) => void;
}

const PLANS = [
  {
    id: "free",
    name: "Free",
    badge: "프리",
    subtitle: "개인 프로젝트와 첫 VibeCoding 경험을 위한 시작 플랜",
    price: "₩0",
    cadence: "/ 월",
    priceNote: "별도 비용 없이 바로 시작",
    features: [
      "자연어 의도 기반 UI 컴포넌트 생성",
      "월 기본 에이전트 생성 크레딧 제공",
      "Next.js · Tailwind CSS 코드 내보내기",
      "기본 Canvas · 3D 인터랙션 프리뷰",
    ],
    cta: "무료로 시작하기",
    featured: false,
  },
  {
    id: "pro",
    name: "Pro",
    badge: "프로",
    subtitle: "실전 제품 제작과 고급 3D·모션 자동화를 위한 플랜",
    price: "월 3만 원",
    cadence: "₩30,000 / 월",
    priceNote: "모든 에이전트 워크플로우 무제한 이용",
    features: [
      "무제한 의도 기반 UI 및 코드 스트리밍",
      "Spline 3D · Canvas 파티클 인터랙션 자동 생성",
      "실시간 렌더링 피드백 및 디자인 토큰 동기화",
      "엔터프라이즈급 성능 최적화 및 우선 지원",
    ],
    cta: "Pro 시작하기",
    featured: true,
  },
] as const;

/**
 * Shared two-card Free & Pro pricing grid with crisp card borders and internal dividers.
 */
export function PricingCards({ onSelectPlan }: PricingCardsProps) {
  return (
    <div className="mx-auto grid max-w-4xl grid-cols-1 gap-7 md:grid-cols-2">
      {PLANS.map((plan) => (
        <Card
          key={plan.id}
          className={`relative flex flex-col justify-between overflow-hidden rounded-[24px] p-8 transition-all ${
            plan.featured
              ? "border-[#9c8767] bg-[#fcf9f2] shadow-[0_22px_56px_-24px_rgba(41,38,32,0.22)] ring-1 ring-[#9c8767]/30"
              : "border-[#c9b79a] bg-[#fcf9f2] shadow-[0_10px_30px_-18px_rgba(41,38,32,0.14)]"
          }`}
        >
          <Spotlight size={240} fill="rgba(188, 137, 84, 0.16)" />

          <div className="relative z-10 flex flex-1 flex-col">
            {/* Header & Price Block */}
            <div className="border-b border-[#d4c4a8] pb-6">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <h3 className="text-[20px] font-bold tracking-[-0.025em] text-slate-950">
                    {plan.name}
                  </h3>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                      plan.featured
                        ? "border-[#cfa87b] bg-blue-50 text-blue-700"
                        : "border-[#c9b79a] bg-[#f2eadb] text-slate-700"
                    }`}
                  >
                    {plan.badge}
                  </span>
                </div>

                {plan.featured && (
                  <span className="rounded-full bg-slate-950 px-2.5 py-0.5 text-[11px] font-medium text-white">
                    Recommended
                  </span>
                )}
              </div>

              <p className="mt-2.5 text-[14px] leading-[1.6] text-slate-600">
                {plan.subtitle}
              </p>

              <div className="mt-6 flex items-baseline gap-2.5">
                <span className="text-[2.15rem] leading-none font-bold tracking-[-0.03em] text-slate-950">
                  {plan.price}
                </span>
                <span className="text-[13.5px] font-medium text-slate-500">
                  {plan.cadence}
                </span>
              </div>
              <p className="mt-2 text-[12.5px] text-slate-500">
                {plan.priceNote}
              </p>
            </div>

            {/* Feature List Block */}
            <ul className="flex-1 divide-y divide-[#dfd2bc] border-b border-[#d4c4a8] py-2">
              {plan.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-3 py-3.5 text-[14px] leading-[1.55] text-slate-700"
                >
                  <span
                    className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full border ${
                      plan.featured
                        ? "border-[#cfa87b] bg-blue-50 text-blue-600"
                        : "border-[#c9b79a] bg-[#f2eadb] text-slate-700"
                    }`}
                  >
                    <svg
                      viewBox="0 0 12 12"
                      fill="none"
                      className="h-2.5 w-2.5"
                      aria-hidden="true"
                    >
                      <path
                        d="M2.5 6.2L4.9 8.6L9.5 3.6"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Card Footer Action */}
          <div className="relative z-10 pt-6">
            <button
              type="button"
              onClick={() => onSelectPlan(`${plan.name} (${plan.badge})`)}
              className={`w-full rounded-full px-5 py-3.5 text-[14px] font-medium transition-colors ${
                plan.featured
                  ? "bg-slate-950 text-white hover:bg-slate-800"
                  : "border border-[#b5a080] bg-[#f8f3e9] text-slate-950 hover:border-slate-600 hover:bg-[#efe5d3]"
              }`}
            >
              {plan.cta}
            </button>
          </div>
        </Card>
      ))}
    </div>
  );
}
