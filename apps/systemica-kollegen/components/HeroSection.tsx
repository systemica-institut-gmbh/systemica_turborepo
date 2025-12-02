import React from "react";
import Image from "next/image";

function HeroSection() {
    return (
        <section className="relative w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] h-screen overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/home/home.jpg"
                    alt="Hero Background"
                    fill
                    className="object-cover object-right"
                    priority
                />
                {/* Soft watercolor-like overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-white/40 via-white/20 to-transparent" />
            </div>

            {/* Content Container - Aligned with Grid */}
            <div className="relative z-10 w-full h-full flex items-center">
                <div className="container mx-auto px-4 sm:px-6 lg:px-16 xl:px-24">
                    <div className="max-w-xl">
                        {/* Text Content on Left Side */}
                        <h1 className="font-[family-name:var(--font-marcellus)] text-[hsl(var(--primary-text))] text-[32px] leading-[35px] md:text-5xl md:leading-[55px] lg:text-hero-main mb-3 md:mb-4 uppercase">
                            Gemeinsam neue Schritte gehen & Räume für heilsame Erfahrungen entdecken.
                        </h1>
                        <p className="text-[18px] leading-[23px] md:text-xl md:leading-relaxed text-[hsl(var(--secondary-text))] mb-6 md:mb-8">
                            Ihre Privatpraxis für Psychologische Psychotherapie. Systemica & Kolleg:innen.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <button className="px-6 py-3 bg-[hsl(var(--primary))] text-white uppercase font-[family-name:var(--font-poppins)] text-sm md:text-button hover:bg-[hsl(var(--secondary))] transition-colors">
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
