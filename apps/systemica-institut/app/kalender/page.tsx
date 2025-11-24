import React from "react";

import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";

const seoData = createSEO({
    title: "Kalender - Systemica Institut Veranstaltungen und Termine",
    description:
        "Aktuelle Termine und Veranstaltungen des Systemica Instituts. Finden Sie Seminare, Fortbildungen und Ausbildungsveranstaltungen für systemische Therapie in Ulm, Stuttgart und Karlsruhe.",
    canonical: `${seoConfig.siteUrl}/kalender`,
    openGraph: {
        title: "Kalender - Systemica Institut Veranstaltungen",
        description:
            "Bleiben Sie auf dem Laufenden mit unserem Veranstaltungskalender. Seminare, Fortbildungen und Curricula für systemische Therapie und Beratung.",
        type: "website",
        url: `${seoConfig.siteUrl}/kalender`,
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "EventPage",
            "@id": `${seoConfig.siteUrl}/kalender#page`,
            name: "Systemica Institut Veranstaltungskalender",
            description: "Aktuelle Termine und Veranstaltungen für systemische Therapie Ausbildung und Weiterbildung",
            provider: {
                "@type": "EducationalOrganization",
                "@id": `${seoConfig.siteUrl}#organization`,
                name: "Systemica Institut",
                address: {
                    "@type": "PostalAddress",
                    streetAddress: "Einsteinstraße 35",
                    addressLocality: "Ulm",
                    postalCode: "89077",
                    addressCountry: "DE",
                },
                telephone: "0731 718 862 40",
                email: "kontakt@systemica-institut.de",
                areaServed: ["Ulm", "Stuttgart", "Karlsruhe"],
            },
            potentialAction: {
                "@type": "ViewAction",
                target: `${seoConfig.siteUrl}/kalender`,
                object: {
                    "@type": "WebPage",
                    name: "Veranstaltungskalender",
                },
            },
        },
    ],
});

export const metadata = seoData.metadata;

const Kalender = () => {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
        <div className="grid gap-2 bg-[#fff]">
            <section className="px-4 py-4 lg:px-8 lg:py-16">
                {/* @ts-ignore */}
                <systemica-calendar />
            </section>
        </div>
        </>
    );
};

export default Kalender;
