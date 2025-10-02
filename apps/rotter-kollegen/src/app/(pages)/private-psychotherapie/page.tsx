import React from "react";
import { Metadata } from "next";
import { Banner } from "@/components/banner";
import { FooterBanner } from "@repo/ui-shadcnblocks/common";
import { Heading } from "@/components/ui/typography";
import { services } from "@/config/services";
import { generateMetadataFactory } from "@rrfo/seo/nextjs";
import { seoConfig } from "@/config/seo";
import Content from "@/components/shared/content";

export const generateMetadata = generateMetadataFactory(async () => {
    const title = "Private Psychotherapie | Rotter & Kollegen";
    const description =
        "Professionelle private Psychotherapie in Stuttgart, Karlsruhe und Ulm. Schnelle Termine ohne Wartezeit für Privatversicherte und Selbstzahler. Systemische Therapie und psychologische Beratung.";
    const canonical = `${seoConfig.siteUrl}/private-psychotherapie`;

    return {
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
                    url: `${seoConfig.siteUrl}/pages/private-psychotherapie.webp`,
                    width: 800,
                    height: 600,
                    alt: "Private Psychotherapie Praxis bei Rotter & Kollegen",
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
        },
        structuredData: [
            {
                "@context": "https://schema.org",
                "@type": "MedicalBusiness",
                "@id": `${canonical}#business`,
                name: seoConfig.businessInfo.name,
                description: description,
                url: seoConfig.siteUrl,
                telephone: seoConfig.businessInfo.telephone,
                priceRange: "€€€",
                paymentAccepted: ["private insurance", "self-pay"],
                medicalSpecialty: "Psychotherapy",
                address: [
                    {
                        "@type": "PostalAddress",
                        addressLocality: "Stuttgart",
                        addressCountry: "DE",
                    },
                    {
                        "@type": "PostalAddress",
                        addressLocality: "Karlsruhe",
                        addressCountry: "DE",
                    },
                    {
                        "@type": "PostalAddress",
                        addressLocality: "Ulm",
                        addressCountry: "DE",
                    },
                ],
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
                    name: "Private Psychotherapy Services",
                    itemListElement: [
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalTherapy",
                                name: "Systemische Psychotherapie",
                                description: "Systemische Psychotherapie für Erwachsene",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalTherapy",
                                name: "Paartherapie",
                                description: "Systemische Paartherapie und Beziehungsberatung",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "Service",
                                name: "Psychologisches Coaching",
                                description: "Professionelles Coaching für berufliche und private Anliegen",
                            },
                        },
                    ],
                },
                openingHours: ["Mo-Fr 08:00-18:00", "Sa 09:00-13:00"],
                image: `${seoConfig.siteUrl}/pages/private-psychotherapie.webp`,
            },
            {
                "@context": "https://schema.org",
                "@type": "Service",
                "@id": `${canonical}#service`,
                name: "Private Psychotherapie",
                description: "Professionelle private psychotherapeutische Behandlung ohne Wartezeiten",
                provider: {
                    "@type": "Organization",
                    name: seoConfig.businessInfo.name,
                    url: seoConfig.siteUrl,
                },
                serviceType: "Psychotherapy",
                category: "Mental Health",
                areaServed: [
                    {
                        "@type": "State",
                        name: "Baden-Württemberg",
                    },
                ],
                availableChannel: [
                    {
                        "@type": "ServiceChannel",
                        serviceUrl: `${seoConfig.siteUrl}/terminvereinbarung`,
                        serviceName: "Online Terminvereinbarung",
                    },
                    {
                        "@type": "ServiceChannel",
                        servicePhone: seoConfig.businessInfo.telephone,
                        serviceName: "Telefonische Terminvereinbarung",
                    },
                ],
                offers: {
                    "@type": "Offer",
                    description: "Private Psychotherapie für Privatversicherte und Selbstzahler",
                    availability: "InStock",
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
                    name: "Private Psychotherapy",
                    description: "Professional private psychotherapy services without waiting times",
                },
                mainEntity: {
                    "@type": "FAQPage",
                    mainEntity: [
                        {
                            "@type": "Question",
                            name: "Was ist private Psychotherapie?",
                            acceptedAnswer: {
                                "@type": "Answer",
                                text: "Private Psychotherapie ermöglicht schnelle Terminvergabe ohne Wartezeiten. Die Behandlung erfolgt außerhalb des kassenärztlichen Systems und bietet flexible Termingestaltung.",
                            },
                        },
                        {
                            "@type": "Question",
                            name: "Für wen ist private Psychotherapie geeignet?",
                            acceptedAnswer: {
                                "@type": "Answer",
                                text: "Private Psychotherapie eignet sich für Privatversicherte und Selbstzahler, die zeitnahe professionelle Hilfe bei psychischen Belastungen benötigen.",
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
                        name: "Private Psychotherapie",
                        item: canonical,
                    },
                ],
            },
        ],
    };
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

                        <p>
                            Sie interessieren sich für eine private Psychotherapie in Stuttgart, Karlsruhe oder Ulm?
                            Im Folgenden zeigen wir Ihnen in Kürze, was Sie bei Rotter & Kolleg:innen erwartet. Sollten
                            Sie darüber hinaus noch weitere Fragen haben, können Sie uns gerne persönlich kontaktieren.
                        </p>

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
