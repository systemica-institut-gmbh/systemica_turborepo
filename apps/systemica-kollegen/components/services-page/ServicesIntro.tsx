import React from "react";

export function ServicesIntro() {
    return (
        <section className="w-full bg-white pb-16 lg:pb-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-16 xl:px-24">
                <div className="mx-auto max-w-5xl bg-light-teal px-8 py-12 lg:px-16 lg:py-16">
                    <p className="text-subtitle text-orange-accent mb-6">
                        WELL TAKEN CARE OF ALL AROUND
                    </p>
                    <h2 className="mb-6 text-heading-md font-playfair text-dark-teal lg:mb-8">
                        with our additional offers
                    </h2>
                    <p className="text-body text-text-body">
                        As part of our outpatient psychotherapy services, you will receive comprehensive
                        support from us, characterized by a high level of expertise, personal attention,
                        and one of the most modern treatment programs. We also offer additional services –
                        wherever they are beneficial to the therapeutic process. These are sometimes covered
                        by health insurance. You can learn more about this in a personal consultation.
                    </p>
                </div>
            </div>
        </section>
    );
}
