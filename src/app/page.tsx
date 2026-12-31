import { HeroSection } from "@/components/orchestral/hero-section";
import { LogoMarquee } from "@/components/orchestral/logo-marquee";
import { FeatureOne } from "@/components/orchestral/feature-one";
import { FeatureTwo } from "@/components/orchestral/feature-two";
import { FeatureThree } from "@/components/orchestral/feature-three";
import { FeatureFour } from "@/components/orchestral/feature-four";
import { FeatureFive } from "@/components/orchestral/feature-five";
import { StudioVerification } from "@/components/orchestral/studio-verification";
import { CTASection } from "@/components/orchestral/cta-section";
import { OrchestralFooter } from "@/components/orchestral/footer";

export default function HomePage() {
  return (
    <div
      suppressHydrationWarning
      className="flex min-h-screen flex-col bg-white font-(family-name:--font-lora) text-gray-900 antialiased selection:bg-[#ff6632] selection:text-white dark:bg-black dark:text-white"
    >
      <HeroSection />
      <LogoMarquee />
      <FeatureOne />
      <FeatureTwo />
      <FeatureThree />
      <FeatureFour />
      <FeatureFive />
      <StudioVerification />
      <CTASection />
      <OrchestralFooter />
    </div>
  );
}
