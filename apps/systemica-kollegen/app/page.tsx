import { HeroSection } from "@/components/HeroSection";
import { WelcomeSection } from "@/components/WelcomeSection";

export default function Home() {
    return (
        <>
            <HeroSection />
            <main className="min-h-screen">
                <WelcomeSection />
            </main>
        </>
    );
}
