import React from "react";
import { Heading } from "../ui/typography";

export function ServicesHero() {
    return (
        <section className="w-full bg-white pt-16 pb-8 lg:pt-20 lg:pb-10">
            <div className="lg:container lg:mx-auto lg:px-4 xl:px-16 2xl:px-24">
                <Heading level="h1" className="text-center text-hero font-playfair text-dark-teal mx-6 sm:mx-8 lg:mx-0">
                    Our additional services
                </Heading>
            </div>
        </section>
    );
}
