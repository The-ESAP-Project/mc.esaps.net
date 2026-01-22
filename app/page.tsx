import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { DownloadSection } from "@/components/sections/download-section";
import { TutorialSection } from "@/components/sections/tutorial-section";
import { RulesSection } from "@/components/sections/rules-section";
import { FooterSection } from "@/components/sections/footer-section";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <HeroSection />
      <AboutSection />
      <DownloadSection />
      <TutorialSection />
      <RulesSection />
      <FooterSection />
    </main>
  );
}
