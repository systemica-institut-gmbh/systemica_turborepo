import { HeroSection } from "@/components/HeroSection";
import { WelcomeSection } from "@/components/WelcomeSection";
import { PromiseSection } from "@/components/PromiseSection";

export default function Home() {
    return (
        <>
            <HeroSection />
            <main className="min-h-screen">
                <WelcomeSection />
                <PromiseSection />
            </main>
        </>
    );
}
