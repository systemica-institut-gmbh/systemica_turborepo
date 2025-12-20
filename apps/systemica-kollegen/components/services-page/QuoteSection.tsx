import React from "react";
import { Heading, Text } from "../ui/typography";

export function QuoteSection() {
    return (
        <section className="lg:py-18 w-full bg-white pb-14 pt-0 lg:mx-0 lg:px-4 xl:px-16 2xl:px-24">
            {/* Desktop Quote - Light Teal Background */}
            <div className="hidden md:block">
                <div className="bg-light-teal p-12 lg:p-16 xl:p-20">
                    {/* Quote Text */}
                    <blockquote className="mb-12 lg:mb-14">
                        <Heading level="h3" className="text-primary-text mb-0">
                            &ldquo;Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
                            incididunt ut labore et dolore magna aliqua.&rdquo;
                        </Heading>
                    </blockquote>

                    {/* Author Info */}
                    <div className="text-right">
                        <Text variant="body" className="text-primary-text mb-1 font-[family-name:var(--font-poppins)]">
                            Tonino Jahn
                        </Text>
                        <Text variant="body" className="text-primary-text font-[family-name:var(--font-poppins)]">
                            Ambulanzleitung Stuttgart von Systemica & Kolleg:innen
                        </Text>
                    </div>
                </div>
            </div>

            {/* Mobile Quote - Dark Background Full Width */}
            <div className="bg-light-teal relative left-[50%] right-[50%] -ml-[50vw] -mr-[50vw] w-screen px-8 py-16 md:hidden">
                {/* Quote Text */}
                <blockquote className="mb-12">
                    <Heading level="h3" className="text-primary-text mb-0 leading-tight">
                        &ldquo;Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt
                        ut labore et dolore magna aliqua.&rdquo;
                    </Heading>
                </blockquote>

                {/* Author Info */}
                <div>
                    <Text
                        variant="body"
                        className="text-primary-text mb-1 font-[family-name:var(--font-poppins)] font-medium"
                    >
                        Tonino Jahn
                    </Text>
                    <Text variant="body" className="text-primary-text font-[family-name:var(--font-poppins)]">
                        Ambulanzleitung Stuttgart von Systemica & Kolleg:innen
                    </Text>
                </div>
            </div>
        </section>
    );
}
