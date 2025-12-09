import { HeroSection } from "@/components/HeroSection";
import { WelcomeSection } from "@/components/WelcomeSection";
import { PromiseSection } from "@/components/PromiseSection";
import { ServicesSection } from "@/components/services";
import { TreatmentsSection } from "@/components/TreatmentsSection";
import { QuotesSection } from "@/components/QuotesSection";
import { BackgroundBox } from "@/components/BackgroundBox";

export default function Home() {
    return (
        <>
            <HeroSection />
            <main className="min-h-screen">
                <WelcomeSection />
                <PromiseSection />
                <ServicesSection />
                <TreatmentsSection />
                {/* <QuotesSection /> */}
                <BackgroundBox />
            </main>
        </>
    );
}
