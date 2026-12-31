"use client";

import { siteConfig } from "@/config/site";
import { OrbitHero } from "@/components/ui/orbit-cards-hero";
import { HeroHeader } from "./hero-header";

export function HeroSection() {
  return (
    <div className="relative bg-white text-gray-900 dark:bg-black dark:text-white">
      <HeroHeader />
      <main>
        <OrbitHero
          brand={siteConfig.company.legalName}
          titleLine1="Crafting Intuitive Utilities"
          titleLine2="& Engaging Mobile Games."
          subtitle="Imperial Tech O.P.C. builds 100% offline-first Android apps with zero telemetry or ad trackers, native 60 FPS performance, and verified Google Play compliance."
          primaryCta="Google Play Profile"
          primaryHref={siteConfig.company.googlePlayStoreUrl}
          secondaryCta="Explore Our Apps"
          secondaryHref="#portfolio"
          ringSeconds={46}
        />
      </main>
    </div>
  );
}
