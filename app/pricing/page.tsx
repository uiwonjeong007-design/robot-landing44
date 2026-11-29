import { PricingPageClient } from "@/components/landing/pricing-page";
import { createSiteMetadata } from "@/lib/site-metadata";

export const metadata = createSiteMetadata({
  title: "요금제 | VibeCoding",
  description:
    "VibeCoding Free와 Pro 요금제를 비교해 보세요. Free는 월 0원, Pro는 월 30,000원이며 의도 기반 UI 생성, 3D 인터랙션, 코드 내보내기 기능을 제공합니다.",
  path: "/pricing",
  image: "/og-pricing.png",
  imageAlt: "VibeCoding 요금제 — Free와 Pro 플랜 비교",
});

export default function PricingPage() {
  return <PricingPageClient />;
}
