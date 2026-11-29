"use client";

import React from "react";
import { Card } from "@/components/ui/card";
import { Spotlight } from "@/components/ui/spotlight";

interface PricingSectionProps {
  onSelectPlan: (planName: string) => void;
}

const PLANS = [
  {
    name: "Personal",
    subtitle: "개인의 실험과 빠른 프로토타이핑",
    price: "Free",
    cadence: "무료 시작",
    features: [
      "자연어 기반 UI 컴포넌트 생성",
      "Next.js App Router 및 Tailwind v4 export",
      "기본 3D/Canvas 인터랙션 프리뷰",
    ],
    cta: "Start Free",
    featured: false,
  },
  {
    name: "Studio",
    subtitle: "제품 팀과 디자이너·엔지니어 워크플로우",
    price: "$24",
    cadence: "/ 월",
    features: [
      "무제한 실시간 렌더링 및 디자인 시스템 동기화",
      "Spline 3D & Framer Motion 정밀 인터랙션 생성",
      "프로덕션 코드베이스 직접 통합 및 타입 검증",
    ],
    cta: "Get Studio Access",
    featured: true,
  },
  {
    name: "Enterprise",
    subtitle: "보안과 아키텍처 표준이 필요한 조직",
    price: "Custom",
    cadence: "전용 협의",
    features: [
      "프라이빗 디자인 토큰 및 사내 컴포넌트 규격 학습",
      "전용 런타임 성능 감사 및 접근성 검증 파이프라인",
      "전담 온보딩 및 엔터프라이즈 SLA 지원",
    ],
    cta: "Contact Sales",
    featured: false,
  },
] as const;

/**
 * Restrained pure-white pricing & access section anchored for the Pricing nav item.
 */
export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  return (
    <section
      id="pricing"
      className="scroll-mt-16 border-t border-slate-200/75 bg-white py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-[12px] font-semibold tracking-[0.14em] text-blue-600 uppercase">
            Access
          </p>
          <h2 className="mt-3 text-[1.9rem] leading-[1.2] font-bold tracking-[-0.03em] text-slate-950 sm:text-[2.3rem]">
            명확하고 단순한 시작.
          </h2>
          <p className="mt-4 text-[15.5px] leading-[1.7] text-slate-600">
            불필요한 복잡함 없이, 프로젝트 규모에 맞는 제작 환경을 선택하세요.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PLANS.map((plan) => (
            <Card
              key={plan.name}
              className={`relative flex flex-col justify-between overflow-hidden rounded-[22px] p-7 transition-colors ${
                plan.featured
                  ? "border-slate-900/20 bg-slate-50/75 shadow-[0_20px_50px_-24px_rgba(15,23,42,0.14)]"
                  : "border-slate-200/90 bg-white shadow-none"
              }`}
            >
              <Spotlight size={220} fill="rgba(147, 197, 253, 0.16)" />

              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-slate-950">
                    {plan.name}
                  </h3>
                  {plan.featured && (
                    <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[11px] font-medium text-blue-700">
                      Recommended
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-[13.5px] text-slate-500">
                  {plan.subtitle}
                </p>

                <div className="mt-6 flex items-baseline gap-1.5">
                  <span className="text-[2rem] font-bold tracking-[-0.03em] text-slate-950">
                    {plan.price}
                  </span>
                  <span className="text-[13px] text-slate-500">
                    {plan.cadence}
                  </span>
                </div>

                <ul className="mt-6 space-y-3 border-t border-slate-200/75 pt-6">
                  {plan.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-[13.5px] leading-[1.55] text-slate-700"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectPlan(plan.name)}
                className={`relative z-10 mt-8 w-full rounded-full px-5 py-3 text-[13.5px] font-medium transition-colors ${
                  plan.featured
                    ? "bg-slate-950 text-white hover:bg-slate-800"
                    : "border border-slate-200 bg-white text-slate-900 hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                {plan.cta}
              </button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
