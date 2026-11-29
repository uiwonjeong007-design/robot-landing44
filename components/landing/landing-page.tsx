"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/landing/navbar";
import { HeroSection } from "@/components/landing/hero-section";
import { FeatureSection } from "@/components/landing/feature-section";
import { PricingSection } from "@/components/landing/pricing-section";
import { Footer } from "@/components/landing/footer";
import { AccessModal, DemoModal } from "@/components/landing/modals";

/**
 * Main client shell orchestrating VibeCoding landing sections and interactive dialogs.
 */
export function LandingPage() {
  const [accessOpen, setAccessOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | undefined>(
    undefined,
  );
  const [demoOpen, setDemoOpen] = useState(false);

  const openAccessModal = (plan?: string) => {
    setSelectedPlan(plan);
    setAccessOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#f2eadb] text-slate-950">
      <Navbar onOpenAccess={() => openAccessModal()} />

      <main>
        <HeroSection
          onStartCoding={() => openAccessModal()}
          onWatchDemo={() => setDemoOpen(true)}
        />
        <FeatureSection />
        <PricingSection onSelectPlan={(plan) => openAccessModal(plan)} />
      </main>

      <Footer onOpenAccess={() => openAccessModal()} />

      <AccessModal
        open={accessOpen}
        initialPlan={selectedPlan}
        onClose={() => setAccessOpen(false)}
      />
      <DemoModal
        open={demoOpen}
        onClose={() => setDemoOpen(false)}
        onProceedAccess={() => openAccessModal()}
      />
    </div>
  );
}
