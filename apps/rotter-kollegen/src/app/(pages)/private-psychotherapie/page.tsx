import React from "react";
import { Metadata } from "next";
import { Banner } from "@/components/banner";
import { FooterBanner } from "@repo/ui-shadcnblocks/common";
import { Heading, Text } from "@/components/ui/typography";
import { services } from "@/config/services";
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
import Content from "@/components/shared/content";

const getSEOData = () => {
    const title = "Private Psychotherapie in Ulm, Stuttgart und Karlsruhe.";
    const description =
        "Private Psychotherapie, Beratung oder Coaching ohne Wartezeit bei Rotter und Kolleg:innen in Stuttgart, Karlsruhe und Ulm.";
    const canonical = `${seoConfig.siteUrl}/private-psychotherapie`;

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
                    url: `${seoConfig.siteUrl}/pages/private-psychotherapie.webp`,
                    width: 800,
                    height: 600,
                    alt: "Private Psychotherapie Praxis bei Rotter & Kolleg:innen",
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
                "@type": "MedicalBusiness",
                "@id": `${canonical}#business`,
                name: seoConfig.businessInfo.name,
                description: description,
                url: seoConfig.siteUrl,
                telephone: seoConfig.businessInfo.telephone,
                priceRange: "€€€",
                paymentAccepted: ["Private Krankenversicherung", "Selbstzahler:innen"],
                medicalSpecialty: "Psychotherapie",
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
                    { "@type": "City", name: "Stuttgart" },
                    { "@type": "City", name: "Karlsruhe" },
                    { "@type": "City", name: "Ulm" },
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
                serviceType: "Psychotherapie",
                category: "Mental Health",
                areaServed: [{ "@type": "State", name: "Baden-Württemberg" }],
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
                    description: "Private Psychotherapie für Privatversicherte und Selbstzahler:innen",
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
                    name: "Private Psychotherapie",
                    description: "Professionelle private Psychotherapie ohne Wartezeiten",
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
                                text: "Private Psychotherapie eignet sich für Privatversicherte und Selbstzahler:innen, die zeitnahe professionelle Hilfe bei psychischen Belastungen benötigen.",
                            },
                        },
                    ],
                },
            },
            {
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                itemListElement: [
                    { "@type": "ListItem", position: 1, name: "Home", item: seoConfig.siteUrl },
                    { "@type": "ListItem", position: 2, name: "Private Psychotherapie", item: canonical },
                ],
            },
        ],
    });
};

const seoData = getSEOData();
export const metadata = seoData.metadata;

export default function PrivatePsychotherapie() {
    const serviceData = services["private-psychotherapie"];

    const midpoint = Math.ceil(serviceData.sections.length / 2);
    const firstHalf = serviceData.sections.slice(0, midpoint);
    const secondHalf = serviceData.sections.slice(midpoint);
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
            <div className="relative">
            <div className={"grid w-full space-y-20 overflow-x-hidden md:space-y-32 md:px-24"}>
                <div className="grid grid-cols-1 overflow-x-hidden lg:grid-cols-3 lg:gap-0">
                    <div className="space-y-8 lg:col-span-2 lg:pr-8">
                        <Heading level="h1" className="mb-4 text-left">
                            Private Psychotherapie
                        </Heading>

                        <Text variant="body">
                            Sie interessieren sich für eine private Psychotherapie in Stuttgart, Karlsruhe oder Ulm? Im
                            Folgenden zeigen wir Ihnen in Kürze, was Sie bei Rotter & Kolleg:innen erwartet. Sollten Sie
                            darüber hinaus noch weitere Fragen haben, können Sie uns gerne persönlich kontaktieren.
                        </Text>

                        <div className={"space-y-10"}>
                            {firstHalf.map((section, idx) => (
                                <Content key={idx} title={section.title} content={section.content} />
                            ))}
                        </div>
                    </div>
                    <div className="lg:col-span-1 lg:mt-0">
                        <div className="relative hidden h-[24rem] w-full lg:block lg:h-[28rem]">
                            <picture>
                                <source
                                    type="image/avif"
                                    srcSet="/pages/private-psychotherapie-w640.avif 640w,
                                            /pages/private-psychotherapie-w768.avif 768w,
                                            /pages/private-psychotherapie-w960.avif 960w,
                                            /pages/private-psychotherapie-w1200.avif 1200w"
                                    sizes="(max-width: 1024px) 0vw, 33vw"
                                />
                                <source
                                    type="image/webp"
                                    srcSet="/pages/private-psychotherapie-w640.webp 640w,
                                            /pages/private-psychotherapie-w768.webp 768w,
                                            /pages/private-psychotherapie-w960.webp 960w,
                                            /pages/private-psychotherapie-w1200.webp 1200w"
                                    sizes="(max-width: 1024px) 0vw, 33vw"
                                />
                                <img
                                    src="/pages/private-psychotherapie-w768.webp"
                                    alt="Ausstattung einer privaten Psychotherapie Praxis."
                                    className="absolute inset-0 h-full w-full object-cover"
                                    loading="lazy"
                                />
                            </picture>
                        </div>
                    </div>
                </div>

                <Banner
                    title={"Rotter & Kolleg:innen - Psychotherapeutische Privatpraxis in Ulm, Stuttgart & Karlsruhe"}
                    description={
                        "Unser Behandlungsteam aus Psychotherapeut:innen bietet Privatversicherten und Selbstzahler:innen schnelle Hilfe und Unterstützung."
                    }
                    subtitle={"Psychotherapie, Beratung und Coaching gemeinsam gestalten"}
                    buttonText={"Zur Terminvereinbarung"}
                    buttonUrl={"/terminvereinbarung"}
                    isGermany={false}
                />

                <div className={"space-y-10"}>
                    {secondHalf.map((section, idx) => (
                        <Content key={idx + firstHalf.length} title={section.title} content={section.content} />
                    ))}
                </div>
            </div>

            <div className="-mb-32 mt-32 md:-mb-40 md:mt-56">
                <FooterBanner
                    title="Für einen Termin nutzen Sie unsere digitale Terminvereinbarung oder rufen Sie uns an."
                    boosterKeywords={["Terminvereinbarung", "rufen"]}
                />
            </div>
            </div>
        </>
    );
}
