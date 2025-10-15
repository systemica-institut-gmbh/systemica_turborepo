import React from "react";
import { Metadata } from "next";
import Content from "@/components/shared/content";
import { Heading } from "@/components/ui/typography";
import { services } from "@/config/services";
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";

interface ContentItem {
    type: "text";
    text: string;
}

interface Section {
    title: string;
    content: ContentItem[];
}

const getSEOData = () => {
    const title = "Kosten einer psychotherapeutischen Behandlung";
    const description =
        "Kosten einer psychotherapeutischen Behandlung bei Rotter und Kolleg:innen für Privatversicherte, Beihilfe und Selbstzahler:innen.";
    const canonical = `${seoConfig.siteUrl}/kosten`;

    return createSEO({
        title,
        description,
        canonical,
        openGraph: {
            title,
            description,
            type: "website",
            url: canonical,
            images: [
                {
                    url: `${seoConfig.siteUrl}/pages/kosten-page.webp`,
                    width: 800,
                    height: 600,
                    alt: "Kosten für private Psychotherapie bei Rotter & Kolleg:innen",
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            site: seoConfig.twitter.site,
        },
        structuredData: [
            {
                "@context": "https://schema.org",
                "@type": "Service",
                "@id": `${canonical}#service`,
                name: "Private Psychotherapie",
                description: description,
                provider: {
                    "@type": "Organization",
                    name: seoConfig.businessInfo.name,
                    url: seoConfig.siteUrl,
                    telephone: seoConfig.businessInfo.telephone,
                    address: {
                        "@type": "PostalAddress",
                        addressCountry: "DE",
                    },
                },
                serviceType: "Psychotherapie",
                areaServed: [
                    {
                        "@type": "City",
                        name: "Stuttgart",
                    },
                    {
                        "@type": "City",
                        name: "Karlsruhe",
                    },
                    {
                        "@type": "City",
                        name: "Ulm",
                    },
                ],
                hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Psychotherapie Services",
                    itemListElement: [
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "Service",
                                name: "Private Psychotherapie",
                                description: "Professionelle private psychotherapeutische Behandlung",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "Service",
                                name: "Psychologische Beratung",
                                description: "Psychologische Beratung und Coaching",
                            },
                        },
                    ],
                },
            },
            {
                "@context": "https://schema.org",
                "@type": "WebPage",
                "@id": `${canonical}#webpage`,
                url: canonical,
                name: title,
                description: description,
                isPartOf: {
                    "@type": "WebSite",
                    url: seoConfig.siteUrl,
                    name: seoConfig.businessInfo.name,
                },
                about: {
                    "@type": "Thing",
                    name: "Psychotherapy Costs",
                    description: "Information about costs and pricing for private psychotherapy services",
                },
                mainEntity: {
                    "@type": "FAQPage",
                    mainEntity: [
                        {
                            "@type": "Question",
                            name: "Was kostet eine private Psychotherapie?",
                            acceptedAnswer: {
                                "@type": "Answer",
                                text: "Die Kosten für private Psychotherapie variieren je nach Behandlungsart und Dauer. Wir bieten transparente Preise und beraten Sie gerne individuell.",
                            },
                        },
                        {
                            "@type": "Question",
                            name: "Übernimmt die Krankenversicherung die Kosten?",
                            acceptedAnswer: {
                                "@type": "Answer",
                                text: "Private Krankenversicherungen übernehmen in der Regel die Kosten für Psychotherapie. Bei gesetzlicher Versicherung können Kosten als Selbstzahlerleistung anfallen.",
                            },
                        },
                    ],
                },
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
                        name: "Kosten",
                        item: canonical,
                    },
                ],
            },
        ],
    });
};

const seoData = getSEOData();
export const metadata = seoData.metadata;

export default function Kosten() {
    const serviceData = services.kosten;
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
            <div className={"grid w-full space-y-20 overflow-x-hidden md:space-y-32 md:px-24"}>
                <div className="grid grid-cols-1 overflow-x-hidden lg:grid-cols-3 lg:gap-0">
                    <div className="space-y-8 lg:col-span-2 lg:pr-8">
                        <Heading level="h1" className="mb-4 text-left">
                            Kosten
                        </Heading>
                        <div className={"space-y-10"}>
                            {serviceData.sections.map((section, idx) => (
                                <Content key={idx} title={section.title} content={section.content} />
                            ))}
                        </div>
                    </div>
                    <div className="lg:col-span-1 lg:mt-0">
                        <div className="relative hidden h-[24rem] w-full lg:block lg:h-[28rem]">
                            <picture>
                                <source srcSet={`/pages/kosten-page.avif`} type="image/avif" />
                                <source srcSet={`/pages/kosten-page.webp`} type="image/webp" />
                                <img
                                    src={`/pages/kosten-page.webp`}
                                    alt="Kosten einer psychotherapeutischen Behandlung"
                                    className="h-full w-full object-cover"
                                    loading="lazy"
                                />
                            </picture>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
