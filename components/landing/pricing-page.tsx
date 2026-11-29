"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { PricingCards } from "@/components/landing/pricing-cards";
import { AccessModal } from "@/components/landing/modals";
import { Card } from "@/components/ui/card";

const PLAN_COMPARISON = [
  {
    item: "의도 기반 UI 생성",
    free: "월 기본 크레딧",
    pro: "무제한 생성 및 실시간 스트리밍",
  },
  {
    item: "3D & 인터랙션 엔진",
    free: "기본 프리뷰",
    pro: "Spline 3D · Canvas 파티클 자동 생성",
  },
  {
    item: "코드 내보내기",
    free: "Next.js · Tailwind CSS",
    pro: "전체 프로젝트 규격 및 디자인 토큰 동기화",
  },
  {
    item: "가격",
    free: "₩0 / 월 (프리)",
    pro: "월 3만 원 (프로)",
  },
] as const;

/**
 * Dedicated /pricing page view presenting Free and Pro (₩30,000/month) plans
 * alongside a structured comparison card.
 */
export function PricingPageClient() {
  const [accessOpen, setAccessOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | undefined>(
    undefined,
  );

  const openAccessModal = (plan?: string) => {
    setSelectedPlan(plan);
    setAccessOpen(true);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#f2eadb] text-slate-950">
      <Navbar onOpenAccess={() => openAccessModal()} />

      <main className="flex-1 pt-28 pb-24 lg:pt-36 lg:pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          {/* Header */}
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#c9b79a] bg-[#fcf9f2] px-3.5 py-1 text-[12px] font-medium text-slate-700">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
              <span>VibeCoding Pricing</span>
            </div>

            <h1 className="mt-6 text-[2.3rem] leading-[1.12] font-bold tracking-[-0.035em] text-slate-950 sm:text-[3.1rem]">
              단순하고 투명한 가격표.
            </h1>
            <p className="mt-4 text-[16px] leading-[1.7] text-slate-600 sm:text-[17px]">
              프리(Free)와 프로(Pro) 두 가지 플랜으로 구성되어 있습니다.
              복잡한 옵션 없이 필요한 만큼만 선택하세요.
            </p>
          </div>

          {/* Free & Pro Cards */}
          <div className="mt-14">
            <PricingCards onSelectPlan={(plan) => openAccessModal(plan)} />
          </div>

          {/* Structured Comparison Table Card */}
          <div className="mx-auto mt-16 max-w-4xl">
            <Card className="overflow-hidden rounded-[22px] border border-[#c9b79a] bg-[#fcf9f2] shadow-[0_14px_40px_-20px_rgba(41,38,32,0.16)]">
              <div className="border-b border-[#d4c4a8] bg-[#f4ecdd] px-6 py-4 sm:px-8">
                <h2 className="text-[15px] font-semibold tracking-[-0.015em] text-slate-950">
                  플랜별 상세 비교
                </h2>
              </div>

              <div className="divide-y divide-[#dfd2bc]">
                <div className="grid grid-cols-12 bg-[#f7f0e2] px-6 py-3 text-[12px] font-semibold tracking-wide text-slate-600 uppercase sm:px-8">
                  <div className="col-span-4">항목</div>
                  <div className="col-span-4">Free (프리)</div>
                  <div className="col-span-4 text-slate-950">Pro (프로)</div>
                </div>

                {PLAN_COMPARISON.map((row) => (
                  <div
                    key={row.item}
                    className="grid grid-cols-12 items-center gap-2 px-6 py-4 text-[13.5px] sm:px-8"
                  >
                    <div className="col-span-4 font-medium text-slate-900">
                      {row.item}
                    </div>
                    <div className="col-span-4 text-slate-600">{row.free}</div>
                    <div className="col-span-4 font-medium text-slate-950">
                      {row.pro}
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <div className="mt-8 text-center">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-slate-600 transition-colors hover:text-slate-950"
              >
                <span aria-hidden="true">←</span>
                <span>메인 랜딩으로 돌아가기</span>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer onOpenAccess={() => openAccessModal()} />

      <AccessModal
        open={accessOpen}
        initialPlan={selectedPlan}
        onClose={() => setAccessOpen(false)}
      />
    </div>
  );
}
