import type { Metadata } from "next";
import { PricingPageClient } from "@/components/landing/pricing-page";

export const metadata: Metadata = {
  title: "Pricing — VibeCoding",
  description:
    "VibeCoding 요금제 안내. 프리(Free) 및 프로(Pro · 월 3만 원) 플랜을 확인하세요.",
};

export default function PricingPage() {
  return <PricingPageClient />;
}
