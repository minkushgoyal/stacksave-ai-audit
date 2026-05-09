import { CtaFooter } from "@/components/landing/cta-footer";
import { FeatureCards } from "@/components/landing/feature-cards";
import { HeroSection } from "@/components/landing/hero-section";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Navbar } from "@/components/landing/navbar";
import { SavingsExample } from "@/components/landing/savings-example";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_8%_38%,oklch(0.78_0.11_160/0.055),transparent_22%),radial-gradient(circle_at_95%_62%,oklch(0.73_0.12_220/0.05),transparent_24%)]" />
        <HeroSection />
        <FeatureCards />
        <HowItWorks />
        <SavingsExample />
      </main>
      <CtaFooter />
    </div>
  );
}
