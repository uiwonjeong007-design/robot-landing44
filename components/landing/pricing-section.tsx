"use client";

import React from "react";
import { PricingCards } from "@/components/landing/pricing-cards";

interface PricingSectionProps {
  onSelectPlan: (planName: string) => void;
}

/**
 * Home page Access & Pricing section wrapping the shared Free / Pro cards.
 */
export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  return (
    <section
      id="pricing"
      className="scroll-mt-16 border-t border-[#d4c4a8] bg-[#f2eadb] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[12px] font-semibold tracking-[0.14em] text-orange-600 uppercase">
            Pricing
          </p>
          <h2 className="mt-3 text-[1.95rem] leading-[1.2] font-bold tracking-[-0.03em] text-slate-950 sm:text-[2.35rem]">
            명확하고 단순한 요금제.
          </h2>
          <p className="mt-4 text-[15.5px] leading-[1.7] text-slate-600">
            무료 프리 플랜으로 가볍게 시작하고, 프로 플랜으로 제한 없는 제작
            경험을 이어가세요.
          </p>
        </div>

        <div className="mt-12">
          <PricingCards onSelectPlan={onSelectPlan} />
        </div>
      </div>
    </section>
  );
}
