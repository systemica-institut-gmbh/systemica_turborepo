import { HeroSection } from "@/components/HeroSection";
import { WelcomeSection } from "@/components/WelcomeSection";
import { PromiseSection } from "@/components/PromiseSection";
import { ServicesSection } from "@/components/services";
import { TreatmentsSection } from "@/components/TreatmentsSection";

export default function Home() {
    return (
        <>
            <HeroSection />
            <main className="min-h-screen">
                <WelcomeSection />
                <PromiseSection />
                <ServicesSection />
                <TreatmentsSection />
            </main>
        </>
    );
}
