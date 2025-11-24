import React from "react";
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
import MainSection from "@/components/custom/MainSection";
import { homeWhiteSections, homeShadedSections } from "./data";

const seoData = createSEO({
    title: "Approbationsausbildung - Systemische Psychotherapie Ausbildung",
    description:
        "Systemisch-integrative Approbationsausbildung in Psychologischer Psychotherapie und Kinder- und Jugendlichentherapie am Systemica Institut. DGSF-anerkannte Ausbildung mit hoher Qualität.",
    canonical: `${seoConfig.siteUrl}/approbation`,
    openGraph: {
        title: "Approbationsausbildung - Systemische Psychotherapie Ausbildung",
        description:
            "Systemisch-integrative Approbationsausbildung in Psychologischer Psychotherapie und Kinder- und Jugendlichentherapie am Systemica Institut. DGSF-anerkannte Ausbildung mit hoher Qualität.",
        type: "website",
        url: `${seoConfig.siteUrl}/approbation`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/people/systemica-trio.png`,
                width: 800,
                height: 600,
                alt: "Approbationsausbildung am Systemica Institut",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Approbationsausbildung - Systemische Psychotherapie Ausbildung",
        description:
            "Systemisch-integrative Approbationsausbildung in Psychologischer Psychotherapie und Kinder- und Jugendlichentherapie am Systemica Institut.",
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Course",
            "@id": `${seoConfig.siteUrl}/approbation#course`,
            name: "Approbationsausbildung Systemische Psychotherapie",
            description:
                "Systemisch-integrative Ausbildung in Psychologischer Psychotherapie oder Kinder- und Jugendlichentherapie",
            provider: {
                "@type": "EducationalOrganization",
                name: seoConfig.businessInfo.name,
                url: seoConfig.siteUrl,
                telephone: seoConfig.businessInfo.telephone,
                address: {
                    "@type": "PostalAddress",
                    streetAddress: seoConfig.businessInfo.locations[0].streetAddress,
                    addressLocality: seoConfig.businessInfo.locations[0].city,
                    postalCode: seoConfig.businessInfo.locations[0].postalCode,
                    addressCountry: seoConfig.businessInfo.locations[0].country,
                },
            },
            courseMode: "blended",
            educationalLevel: "Professional Development",
            timeRequired: "P4Y", // 4 years in ISO 8601 duration format
            inLanguage: "de-DE",
            availableLanguage: "German",
            teaches: [
                "Systemische Psychotherapie",
                "Kinder- und Jugendlichenpsychotherapie",
                "Psychologische Psychotherapie",
                "Familientherapie",
                "Gruppenpsychotherapie",
                "EMDR",
                "Hypnose",
            ],
            competencyRequired: [
                "Abgeschlossenes Psychologiestudium oder Medizinstudium",
                "Approbation oder Approbationsreife",
                "Berufserfahrung im psychotherapeutischen Bereich",
            ],
            educationalCredentialAwarded: "Approbation als Psychotherapeut/in",
            isAccessibleForFree: false,
            // offers: {
            //     "@type": "Offer",
            //     price: "15000", // Update with actual price
            //     priceCurrency: "EUR",
            //     availability: "https://schema.org/InStock",
            //     validFrom: new Date().toISOString(),
            // },
            // hasCourseInstance: [
            //     {
            //         "@type": "CourseInstance",
            //         courseMode: "blended",
            //         startDate: "2025-10-01", // Update with actual dates
            //         endDate: "2029-09-30",
            //         instructor: {
            //             "@type": "Person",
            //             name: "Patrick Rotter",
            //         },
            //         location: {
            //             "@type": "Place",
            //             name: "Systemica Institut Ulm",
            //             address: {
            //                 "@type": "PostalAddress",
            //                 streetAddress: seoConfig.businessInfo.locations[0].streetAddress,
            //                 addressLocality: seoConfig.businessInfo.locations[0].city,
            //                 postalCode: seoConfig.businessInfo.locations[0].postalCode,
            //                 addressCountry: seoConfig.businessInfo.locations[0].country,
            //             },
            //         },
            //     },
            // ],
        },
        {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
                {
                    "@type": "ListItem",
                    position: 1,
                    name: "Home",
                    item: seoConfig.siteUrl,
                },
                {
                    "@type": "ListItem",
                    position: 2,
                    name: "Approbation",
                    item: `${seoConfig.siteUrl}/approbation`,
                },
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const Approbation = () => {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
            <div className="bg-[#fff]">
                <div>
                    {homeWhiteSections.map((section, index) => (
                        <MainSection
                            key={index}
                            section={section}
                            wide={2}
                            index={index}
                            customClasses={`${
                                index !== 0 ? "pt-12 md:pt-5" : ""
                            } mb-2 [&_h1]:text-[1.65rem] [&_h2]:text-[1.65rem] md:[&_h1]:text-[2.8rem] md:[&_h2]:text-[2.8rem]`}
                        />
                    ))}
                </div>

                <div className="mt-0 grid gap-2 bg-[#fff] md:grid-cols-2 md:[&_.image-div]:max-w-lg">
                    {homeShadedSections.map((section, index) => (
                        <MainSection
                            key={index}
                            section={section}
                            index={index}
                            hasCta={false}
                            customClasses="mb-2 pt-12 md:pt-5 [&_h2]:text-[1.65rem] md:[&_h2]:text-[2.8rem]"
                        />
                    ))}
                </div>
            </div>
        </>
    );
};

export default Approbation;
