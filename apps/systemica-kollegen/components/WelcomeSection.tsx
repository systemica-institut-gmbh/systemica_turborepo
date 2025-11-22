import React from "react";
import Image from "next/image";
import { Heading, Text } from "@/utils/typography";

function WelcomeSection() {
    return (
        <section className="w-full py-32 lg:py-40">
            <div className="container mx-auto px-4 sm:px-6 lg:px-16 xl:px-24">
                {/* Grid Layout: Image Left, Text Right */}
                <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[700px] lg:min-h-[800px]">
                    {/* Image on Left */}
                    <div className="relative h-[600px] lg:h-full w-full">
                        <Image src="/welcome-image.jpeg" alt="Welcome" fill className="object-cover" />
                    </div>

                    {/* Text on Right */}
                    <div className="flex flex-col gap-6 justify-center bg-primary text-primary-foreground px-8 py-16 lg:px-16 lg:py-20">
                        <Heading level="h1" as="h1" className="text-white">
                            Willkommen bei Systemica Kollegen
                        </Heading>
                        <Text variant="paragraph" className="text-white">
                            Dies ist die Startseite Ihrer neuen Website. Der Header ist jetzt konfiguriert und
                            einsatzbereit.
                        </Text>
                        <Text variant="body" className="text-white">Sie können nun Ihre Inhalte hinzufügen und die Navigation anpassen.</Text>
                    </div>
                </div>
            </div>
        </section>
    );
}

export { WelcomeSection };
