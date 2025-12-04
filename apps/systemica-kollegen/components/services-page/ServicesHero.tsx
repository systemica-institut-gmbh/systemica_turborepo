import React from "react";
import { Heading } from "../ui/typography";

export function ServicesHero() {
    return (
        <section className="w-full bg-white pb-8 pt-16 lg:pb-10 lg:pt-20">
            <Heading
                level="h1"
                className="text-hero font-playfair text-dark-teal mx-6 text-center sm:mx-8 lg:mx-0 lg:px-4 xl:px-16 2xl:px-24"
            >
                Our additional services
            </Heading>
        </section>
    );
}
