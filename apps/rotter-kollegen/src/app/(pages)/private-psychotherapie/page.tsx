import React from "react";
import { Metadata } from "next";
import { createMetadata } from "@rrfo/seo/nextjs";
import { seoConfig } from "@/config/seo";
import { Banner } from "@/components/banner";
import { FooterBanner } from "@repo/ui-shadcnblocks/common";
import { Heading } from "@/components/ui/typography";
import { services } from "@/config/services";

import Content from "@/components/shared/content";
export const metadata: Metadata = createMetadata({
    title: "Private Psychotherapie ohne Wartezeit",
    description:
        "Private Psychotherapie in Ulm, Stuttgart & Karlsruhe. Schnelle Termine ohne Wartezeit. Professionelle Behandlung durch approbierte Psychotherapeuten.",
    canonical: `${seoConfig.siteUrl}/private-psychotherapie`,
    openGraph: {
        title: "Private Psychotherapie - Rotter & Kollegen",
        description: "Private Psychotherapie ohne Wartezeit in Ulm, Stuttgart & Karlsruhe.",
        type: "website",
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "MedicalBusiness",
            name: seoConfig.businessInfo.name,
            description: seoConfig.businessInfo.description,
            url: seoConfig.siteUrl,
            telephone: seoConfig.businessInfo.telephone,
            email: seoConfig.businessInfo.email,
            address: seoConfig.businessInfo.locations.map((location) => ({
                "@type": "PostalAddress",
                streetAddress: location.address.split(",")[0],
                addressLocality: location.name,
                addressCountry: "DE",
            })),
            medicalSpecialty: ["Psychotherapy", "Mental Health Counseling"],
        },
    ],
});

export default function PrivatePsychotherapie() {
    const serviceData = services["private-psychotherapie"];

    // Calculate sections for banner placement
    const midpoint = Math.ceil(serviceData.sections.length / 2);
    const firstHalf = serviceData.sections.slice(0, midpoint);
    const secondHalf = serviceData.sections.slice(midpoint);
    return (
        <div className="relative">
            {/* Main content with container */}
            <div className={"grid w-full space-y-20 overflow-x-hidden md:space-y-32 md:px-24"}>
                <div className="grid grid-cols-1 overflow-x-hidden lg:grid-cols-3 lg:gap-0">
                    <div className="space-y-8 lg:col-span-2 lg:pr-8">
                        {/* Main H1 Title */}
                        <Heading level="h1" className="mb-4 text-left">
                            Private Psychotherapie
                        </Heading>

                        <div className={"space-y-10"}>
                            {firstHalf.map((section, idx) => (
                                <Content key={idx} title={section.title} content={section.content} />
                            ))}
                        </div>
                    </div>
                    <div className="lg:col-span-1 lg:mt-0">
                        <div className="relative hidden h-[24rem] w-full lg:block lg:h-[28rem]">
                            <picture>
                                <source srcSet={`/pages/private-psychotherapie.avif`} type="image/avif" />
                                <source srcSet={`/pages/private-psychotherapie.webp`} type="image/webp" />
                                <img
                                    src={`/pages/private-psychotherapie.webp`}
                                    alt="Ausstattung einer privaten Psychotherapie Praxis."
                                    className="h-full w-full object-cover"
                                    loading="lazy"
                                />
                            </picture>
                        </div>
                    </div>
                </div>

                <Banner
                    title={"Rotter & Kolleg:innen - Psychotherapeutische Privatpraxis in Ulm, Stuttgart & Karlsruhe"}
                    description={
                        "Unser Behandlungsteam aus Psychotherapeut:innen bietet Privatversicherten und Selbstzahler: innen schnelle Hilfe und Unterstützung."
                    }
                    subtitle={"Psychotherapie, Beratung und Coaching gemeinsam gestalten"}
                    buttonText={"Zur Terminvereinbarung"}
                    buttonUrl={"/terminvereinbarung"}
                    isGermany={true}
                />

                <div className={"space-y-10"}>
                    {secondHalf.map((section, idx) => (
                        <Content key={idx + firstHalf.length} title={section.title} content={section.content} />
                    ))}
                </div>
            </div>

            {/* Footer banner - positioned to connect directly with footer */}
            <div className="-mb-32 mt-32 md:-mb-40 md:mt-56">
                <FooterBanner
                    title="Für einen Termin nutzen Sie unsere digitale Terminvereinbarung oder rufen Sie uns an."
                    boosterKeywords={["Terminvereinbarung", "rufen"]}
                />
            </div>
        </div>
    );
}
