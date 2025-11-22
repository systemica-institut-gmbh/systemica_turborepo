import { Heading, Text } from "@/utils/typography";
import { HeroSection } from "@/components/HeroSection";

export default function Home() {
    return (
        <>
            <HeroSection />
            <main className="min-h-screen">
                <div className="flex flex-col gap-8 py-12">
                    <Heading level="h1" as="h1">
                        Willkommen bei Systemica Kollegen
                    </Heading>
                    <Text variant="paragraph">
                        Dies ist die Startseite Ihrer neuen Website. Der Header ist jetzt konfiguriert und einsatzbereit.
                    </Text>
                    <Text variant="body">
                        Sie können nun Ihre Inhalte hinzufügen und die Navigation anpassen.
                    </Text>
                </div>
            </main>
        </>
    );
}
