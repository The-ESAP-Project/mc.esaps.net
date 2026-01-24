import { AnnouncementBar } from "@/components/announcement-bar";
import { AboutSection } from "@/components/sections/about-section";
import { DownloadSection } from "@/components/sections/download-section";
import { FooterSection } from "@/components/sections/footer-section";
import { HeroSection } from "@/components/sections/hero-section";
import { RulesSection } from "@/components/sections/rules-section";
import { TutorialSection } from "@/components/sections/tutorial-section";

export default function Home() {
	return (
		<main className="min-h-screen bg-background pt-9">
			<AnnouncementBar />
			<HeroSection />
			<AboutSection />
			<DownloadSection />
			<TutorialSection />
			<RulesSection />
			<FooterSection />
		</main>
	);
}
