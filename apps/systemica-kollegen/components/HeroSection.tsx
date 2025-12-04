import React from "react";
import Image from "next/image";
import { Heading, Text } from "./ui/typography";

function HeroSection() {
    return (
        <section className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] h-screen w-screen overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image src="/home/home.jpg" alt="Hero Background" fill className="object-cover object-right" priority />
                {/* Soft watercolor-like overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-white/40 via-white/20 to-transparent" />
            </div>

            {/* Content Container - Aligned with Grid */}
            <div className="relative z-10 flex h-full w-full items-center">
                <div className="container">
                    <div className="mx-6 max-w-4xl sm:mx-8 lg:mx-0 lg:px-4 xl:px-16 2xl:px-24">
                        {/* Text Content on Left Side */}
                        <Heading
                            level="hero"
                            weight="semibold"
                            className="lg:text-hero-main mb-6 font-[family-name:var(--font-marcellus)] text-[32px] uppercase leading-[35px] md:mb-8 md:text-5xl md:leading-[55px]"
                        >
                            Gemeinsam neue Schritte gehen & Räume für heilsame Erfahrungen entdecken.
                        </Heading>
                        <Text variant="herodescription" className="mb-8 md:mb-12">
                            Ihre Privatpraxis für Psychologische Psychotherapie. Systemica & Kolleg:innen.
                        </Text>
                        <div className="flex flex-col gap-4 sm:flex-row">
                            <button className="md:text-button bg-[hsl(var(--primary))] px-6 py-3 font-[family-name:var(--font-poppins)] text-sm text-white transition-colors hover:bg-[hsl(var(--secondary))]">
                                Termin vereinbaren
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export { HeroSection };
