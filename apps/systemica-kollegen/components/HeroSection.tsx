import React from "react";
import Image from "next/image";

function HeroSection() {
    return (
        <section className="relative w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] h-screen overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/home.jpg"
                    alt="Hero Background"
                    fill
                    className="object-cover object-right"
                    priority
                />
                {/* Optional overlay for better text readability */}
                <div className="absolute inset-0 bg-black/20" />
            </div>

            {/* Content Container */}
            <div className="relative z-10 w-full h-full flex items-center px-4 sm:px-6 lg:px-16 xl:px-24">
                <div className="max-w-xl">
                    {/* Text Content on Left Side */}
                    <h1 className="font-[family-name:var(--font-marcellus)] text-gray-900 mb-4 uppercase" style={{ fontSize: '50px', lineHeight: '55px' }}>
                        Gemeinsam neue Schritte gehen & Räume für heilsame Erfahrungen entdecken.
                    </h1>
                    <p className="text-lg md:text-xl text-gray-700 mb-8">
                        Ihre Privatpraxis für Psychologische Psychotherapie. Systemica & Kolleg:innen.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <button className="px-6 py-3 bg-blue-600 text-white uppercase font-[family-name:var(--font-poppins)] hover:bg-blue-700 transition-colors" style={{ fontSize: '18px', lineHeight: '31px' }}>
                            Termin vereinbaren
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}

export { HeroSection };
