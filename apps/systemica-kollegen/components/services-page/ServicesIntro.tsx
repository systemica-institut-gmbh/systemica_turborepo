import React from "react";
import { Heading, Text } from "../ui/typography";

export function ServicesIntro() {
    return (
        <section className="w-full bg-white pb-16 lg:pb-20">
            <div className="bg-light-teal mx-6 px-8 py-12 sm:mx-8 lg:mx-0 lg:px-16 lg:py-16 xl:px-16 2xl:px-24">
                <Text variant="subtitle" className="mb-6">
                    WELL TAKEN CARE OF ALL AROUND
                </Text>
                <Heading level="h2" className="text-heading-md font-playfair text-primary-text mb-6 lg:mb-8">
                    with our additional offers
                </Heading>
                <Text variant="body" className="text-primary-text">
                    As part of our outpatient psychotherapy services, you will receive comprehensive support from us,
                    characterized by a high level of expertise, personal attention, and one of the most modern treatment
                    programs. We also offer additional services – wherever they are beneficial to the therapeutic
                    process. These are sometimes covered by health insurance. You can learn more about this in a
                    personal consultation.
                </Text>
            </div>
        </section>
    );
}
