import { useEffect } from "react";
import { CBTLandingHeader } from "@/features/cbt-ready/components/landing/CBTLandingHeader";
import { CBTLandingHero } from "@/features/cbt-ready/components/landing/CBTLandingHero";
import { CBTProjectHighlights } from "@/features/cbt-ready/components/landing/CBTProjectHighlights";

const CBTReadyLandingPage = () => {
	useEffect(() => {
		document.title = "CBT-Ready • Dự án HMD26-011 | StudyNyNus";
	}, []);

	return (
		<div className="min-h-screen bg-background text-foreground">
			<CBTLandingHeader />
			<main>
				<CBTLandingHero />
				<CBTProjectHighlights />
			</main>
		</div>
	);
};

export default CBTReadyLandingPage;
