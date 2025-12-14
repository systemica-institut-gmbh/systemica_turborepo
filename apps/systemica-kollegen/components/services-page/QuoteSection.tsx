import React from "react";
import { Heading, Text } from "../ui/typography";

export function QuoteSection() {
    return (
        <section className="w-full bg-white py-14 lg:py-18">
            {/* Desktop Quote - Light Teal Background */}
            <div className="hidden md:block lg:mx-0 lg:px-4 xl:px-16 2xl:px-24">
                <div className="bg-light-teal px-10 py-16 lg:px-14 lg:py-20">
                    {/* Quote Text */}
                    <blockquote className="mb-12 lg:mb-14">
                        <Heading level="h3" className="text-primary-text mb-0">
                            &ldquo;Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
                            incididunt ut labore et dolore magna aliqua.&rdquo;
                        </Heading>
                    </blockquote>

                    {/* Author Info */}
                    <div className="text-right">
                        <Text variant="body" className="text-primary-text mb-1">
                            Tonino Jahn
                        </Text>
                        <Text variant="body" className="text-primary-text">
                            Ambulanzleitung Stuttgart von Systemica & Kolleg:innen
                        </Text>
                    </div>
                </div>
            </div>

            {/* Mobile Quote - Dark Background Full Width */}
            <div className="md:hidden w-screen relative left-[50%] right-[50%] -ml-[50vw] -mr-[50vw] bg-[#2c3e47] px-10 py-16">
                {/* Quote Text */}
                <blockquote className="mb-12">
                    <Heading level="h3" className="text-white mb-0 leading-tight">
                        &ldquo;Wir haben einen Platz für Sie geschaffen, an dem Sie nicht nur therapeutische Hilfe bekommen, sondern eine große Tüte mit Selbstliebe, Optimismus und Mut dazu!&rdquo;
                    </Heading>
                </blockquote>

                {/* Author Info */}
                <div>
                    <Text variant="body" className="text-white font-medium mb-1">
                        Dr. Carmen Beilfuß
                    </Text>
                    <Text variant="body" className="text-white/90">
                        Leiterin der Ambulanz für seelische Gesundheit
                    </Text>
                    <Text variant="body" className="text-white/90">
                        Die Institutsambulanz des ISFT
                    </Text>
                </div>
            </div>
        </section>
    );
}
