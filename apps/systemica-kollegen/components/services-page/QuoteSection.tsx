import React from "react";
import { Heading, Text } from "../ui/typography";

export function QuoteSection() {
    return (
        <section className="lg:py-18 w-full bg-white py-14">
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
            <div className="relative left-[50%] right-[50%] -ml-[50vw] -mr-[50vw] w-screen bg-[#2c3e47] px-10 py-16 md:hidden">
                {/* Quote Text */}
                <blockquote className="mb-12">
                    <Heading level="h3" className="mb-0 leading-tight text-white">
                        &ldquo;Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt
                        ut labore et dolore magna aliqua.&rdquo;
                    </Heading>
                </blockquote>

                {/* Author Info */}
                <div>
                    <Text variant="body" className="mb-1 font-medium text-white">
                        Tonino Jahn
                    </Text>
                    <Text variant="body" className="text-white/90">
                        Ambulanzleitung Stuttgart von Systemica & Kolleg:innen
                    </Text>
                </div>
            </div>
        </section>
    );
}
