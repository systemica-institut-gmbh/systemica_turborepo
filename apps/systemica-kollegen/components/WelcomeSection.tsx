import React from "react";
import Image from "next/image";
import { Text, Heading } from "./ui/typography";

function WelcomeSection() {
    return (
        <section className="w-full pt-12 lg:py-28">
            {/* Desktop Layout with Grid */}
            <div className="hidden lg:block">
                <div className="grid min-h-[650px] grid-cols-2 lg:mx-0 lg:px-4 xl:px-16 2xl:px-24">
                    <div className="relative h-full w-full">
                        <Image src="/Systemica-Kolleginnen-1.jpg" alt="Welcome" fill className="object-cover" />
                    </div>

                    <div className="bg-light-teal text-primary-text flex flex-col justify-center gap-6 px-16 py-20">
                        <Text variant="subtitle">Willkommen</Text>
                        <Heading level="h2">
                            Schön, dass Ihr erster Schritt in Richtung Heilung zu uns geführt hat.
                        </Heading>
                        <Text variant="body">
                            Wir bieten Ihnen Psychotherapie, Beratung und Coaching für Privatversicherte und
                            Selbstzahler:innen. So finden Sie bei uns:
                        </Text>
                        <ul className="flex flex-col gap-4">
                            <li className="flex gap-3">
                                <span className="text-orange-accent mt-1 flex-shrink-0">✓</span>
                                <Text variant="body">
                                    Einen Ort voller psychotherapeutischer Kompetenz und Empathie. Feinfühliges Gespür
                                    und fachliches Wissen gehen bei uns Hand in Hand.
                                </Text>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-orange-accent mt-1 flex-shrink-0">✓</span>
                                <Text variant="body">
                                    Einen Ort, an dem Sie ankommen und Sie selbst sein dürfen. Wir nehmen uns die
                                    notwendige Zeit für Sie.
                                </Text>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-orange-accent mt-1 flex-shrink-0">✓</span>
                                <Text variant="body">
                                    Ein Ort der Zuversicht und langfristigen Heilung. Mit individuell auf Sie
                                    abgestimmter Behandlung und persönlicher Begleitung.
                                </Text>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Mobile Text Content */}
            <div className="bg-light-teal relative left-[50%] right-[50%] -ml-[50vw] -mr-[50vw] w-screen py-12 lg:hidden">
                <div className="container">
                    <div className="text-primary-foreground flex flex-col justify-center gap-4">
                        <Text variant="subtitle">Willkommen</Text>
                        <Heading level="h2">
                            Schön, dass Ihr erster Schritt in Richtung Heilung zu uns geführt hat.
                        </Heading>
                        <Text variant="body">
                            Wir bieten Ihnen Psychotherapie, Beratung und Coaching für Privatversicherte und
                            Selbstzahler:innen. So finden Sie bei uns:
                        </Text>
                        <ul className="flex flex-col gap-3">
                            <li className="flex gap-3">
                                <span className="text-orange-accent mt-1 flex-shrink-0">✓</span>
                                <Text variant="body">
                                    Einen Ort voller psychotherapeutischer Kompetenz und Empathie. Feinfühliges Gespür
                                    und fachliches Wissen gehen bei uns Hand in Hand.
                                </Text>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-orange-accent mt-1 flex-shrink-0">✓</span>
                                <Text variant="body">
                                    Einen Ort, an dem Sie ankommen und Sie selbst sein dürfen. Wir nehmen uns die
                                    notwendige Zeit für Sie.
                                </Text>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-orange-accent mt-1 flex-shrink-0">✓</span>
                                <Text variant="body">
                                    Ein Ort der Zuversicht und langfristigen Heilung. Mit individuell auf Sie
                                    abgestimmter Behandlung und persönlicher Begleitung.
                                </Text>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}

export { WelcomeSection };
