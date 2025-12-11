import React from "react";
import Image from "next/image";
import { Text, Heading } from "./ui/typography";

function WelcomeSection() {
    return (
        <section className="w-full pt-12 lg:py-28">
            {/* Mobile: Stacked full-width, Desktop: Container with grid */}
            {/* Image - Full screen on mobile, part of grid on desktop */}
            <div className="relative left-[50%] right-[50%] -ml-[50vw] -mr-[50vw] h-screen w-screen lg:hidden">
                <Image src="/Systemica-Kolleginnen-1.jpg" alt="Welcome" fill className="object-cover" />
            </div>

            {/* Desktop Layout with Grid */}
            <div className="hidden lg:block">
                <div className="grid min-h-[650px] grid-cols-2 lg:mx-0 lg:px-4 xl:px-16 2xl:px-24">
                    <div className="relative h-full w-full">
                        <Image src="/Systemica-Kolleginnen-1.jpg" alt="Welcome" fill className="object-cover" />
                    </div>

                    <div className="bg-light-teal text-primary-text flex flex-col justify-center gap-6 px-16 py-20">
                        <Text variant="subtitle">Willkommen</Text>
                        <p className="text-primary-text mb-4 font-[family-name:var(--font-playfair)] text-[36px] font-semibold leading-[47px]">
                            Schön, dass Ihr erster Schritt in Richtung Heilung zu uns geführt hat.
                        </p>
                        <p className="text-body text-primary-text">
                            Wir bieten Ihnen Psychotherapie, Beratung und Coaching für Privatversicherte und
                            Selbstzahler:innen. So finden Sie bei uns:
                        </p>
                        <ul className="flex flex-col gap-4">
                            <li className="flex gap-3">
                                <span className="text-orange-accent mt-1 flex-shrink-0">✓</span>
                                <p className="text-body text-primary-text">
                                    Einen Ort voller psychotherapeutischer Kompetenz und Empathie. Feinfühliges Gespür
                                    und fachliches Wissen gehen bei uns Hand in Hand.
                                </p>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-orange-accent mt-1 flex-shrink-0">✓</span>
                                <p className="text-body text-primary-text">
                                    Einen Ort, an dem Sie ankommen und Sie selbst sein dürfen. Wir nehmen uns die
                                    notwendige Zeit für Sie.
                                </p>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-orange-accent mt-1 flex-shrink-0">✓</span>
                                <p className="text-body text-primary-text">
                                    Ein Ort der Zuversicht und langfristigen Heilung. Mit individuell auf Sie
                                    abgestimmter Behandlung und persönlicher Begleitung.
                                </p>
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
                        <p className="text-primary-text mb-2 font-[family-name:var(--font-playfair)] text-[24px] font-semibold leading-[29px]">
                            Schön, dass Ihr erster Schritt in Richtung Heilung zu uns geführt hat.
                        </p>
                        <p className="text-primary-text text-[14px] leading-[18px]">
                            Wir bieten Ihnen Psychotherapie, Beratung und Coaching für Privatversicherte und Selbstzahler:innen.
                            So finden Sie bei uns:
                        </p>
                        <ul className="flex flex-col gap-3">
                            <li className="flex gap-3">
                                <span className="text-orange-accent mt-1 flex-shrink-0">✓</span>
                                <p className="text-primary-text text-[14px] leading-[18px]">
                                    Einen Ort voller psychotherapeutischer Kompetenz und Empathie. Feinfühliges Gespür und
                                    fachliches Wissen gehen bei uns Hand in Hand.
                                </p>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-orange-accent mt-1 flex-shrink-0">✓</span>
                                <p className="text-primary-text text-[14px] leading-[18px]">
                                    Einen Ort, an dem Sie ankommen und Sie selbst sein dürfen. Wir nehmen uns die notwendige
                                    Zeit für Sie.
                                </p>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-orange-accent mt-1 flex-shrink-0">✓</span>
                                <p className="text-primary-text text-[14px] leading-[18px]">
                                    Ein Ort der Zuversicht und langfristigen Heilung. Mit individuell auf Sie abgestimmter
                                    Behandlung und persönlicher Begleitung.
                                </p>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}

export { WelcomeSection };
