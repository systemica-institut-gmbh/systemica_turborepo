import React from "react";
import { Heading, Text } from "../ui/typography";

export function QuoteSection() {
    return (
        <section className="w-full bg-white py-14 lg:py-18">
            <div className="lg:mx-0 lg:px-4 xl:px-16 2xl:px-24">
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
        </section>
    );
}
