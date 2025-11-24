import { HeroSection } from "@/components/HeroSection";
import { WelcomeSection } from "@/components/WelcomeSection";
import { PromiseSection } from "@/components/PromiseSection";
import { ServicesSection } from "@/components/services";

export default function Home() {
    return (
        <>
            <HeroSection />
            <main className="min-h-screen">
                <WelcomeSection />
                <PromiseSection />
                <ServicesSection />
            </main>
        </>
    );
}
