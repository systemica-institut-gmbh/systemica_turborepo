import React from "react";
import { Metadata } from "next";
import Content from "@/components/shared/content";
import { Heading, Text } from "@/components/ui/typography";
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

const title = "Häufige Fragen zu einer psychotherapeutischen Behandlung";
const description =
    "Häufige Fragen zu einer psychotherapeutischen Behandlung, einer Beratung oder eines Coachings bei Rotter und Kolleg:innen.";
const canonical = `${seoConfig.siteUrl}/haufige-fragen`;

const seoData = createSEO({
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
                url: `${seoConfig.siteUrl}/pages/haufige-fragen.webp`,
                width: 800,
                height: 600,
                alt: "Häufige Fragen zur Psychotherapie bei Rotter & Kolleg:innen",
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
            "@type": "FAQPage",
            "@id": `${canonical}#faqpage`,
            mainEntity: [
                {
                    "@type": "Question",
                    name: "Wie läuft eine Psychotherapie ab?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Eine Psychotherapie beginnt mit einem Erstgespräch, in dem wir Ihre Anliegen besprechen und gemeinsam das weitere Vorgehen planen. Die Behandlung erfolgt in regelmäßigen Sitzungen in einem geschützten und vertraulichen Rahmen.",
                    },
                },
                {
                    "@type": "Question",
                    name: "Was kostet eine Psychotherapie?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Die Kosten für eine private Psychotherapie richten sich nach der Gebührenordnung für Psychotherapeuten (GOP). Private Krankenversicherungen übernehmen in der Regel die Kosten, gesetzlich Versicherte zahlen die Behandlung selbst.",
                    },
                },
                {
                    "@type": "Question",
                    name: "Wie bekomme ich einen Termin?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Sie können uns telefonisch oder per E-Mail kontaktieren. Wir bieten zeitnahe Termine und kurze Wartezeiten für private Psychotherapie in Stuttgart, Karlsruhe und Ulm.",
                    },
                },
                {
                    "@type": "Question",
                    name: "Unterliegt die Psychotherapie der Schweigepflicht?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Ja, alle Psychotherapeuten unterliegen der strengen Schweigepflicht. Ihre Gespräche und Inhalte werden vertraulich behandelt und nicht an Dritte weitergegeben.",
                    },
                },
                {
                    "@type": "Question",
                    name: "Für wen ist eine Psychotherapie geeignet?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Psychotherapie hilft bei verschiedenen psychischen Belastungen wie Depressionen, Angststörungen, Burnout, Beziehungsproblemen oder Lebenskrisen. Wir beraten Sie gerne zu Ihren individuellen Bedürfnissen.",
                    },
                },
            ],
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
                name: "Psychotherapy FAQ",
                description: "Frequently asked questions about psychotherapy, counseling and coaching services",
            },
            provider: {
                "@type": "Organization",
                name: seoConfig.businessInfo.name,
                url: seoConfig.siteUrl,
                telephone: seoConfig.businessInfo.telephone,
                address: {
                    "@type": "PostalAddress",
                    addressCountry: "DE",
                },
                areaServed: [
                    { "@type": "City", name: "Stuttgart" },
                    { "@type": "City", name: "Karlsruhe" },
                    { "@type": "City", name: "Ulm" },
                ],
            },
        },
        {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: seoConfig.siteUrl },
                { "@type": "ListItem", position: 2, name: "Häufige Fragen", item: canonical },
            ],
        },
    ],
});

export const metadata = seoData.metadata;

export default function HaufigeFragen() {
    const serviceData = services["haufige-fragen"];
    const sections = serviceData.sections;
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
            <div className="grid w-full space-y-20 overflow-x-hidden md:space-y-32 md:px-24">
                <div className="grid grid-cols-1 overflow-x-hidden lg:grid-cols-3 lg:gap-0">
                    <div className="space-y-8 lg:col-span-2 lg:pr-8">
                        <Heading level="h1" className="mb-4 text-left">
                            Häufige Fragen
                        </Heading>

                        <Text variant="body">
                            Sie haben Fragen zu Psychotherapie, Beratung und Coaching? Im Folgenden erhalten Sie
                            Antworten auf uns häufig gestellte Fragen.
                        </Text>

                        <div className="space-y-10">
                            {sections.map((section, idx) => (
                                <Content key={idx} title={section.title} content={section.content} />
                            ))}
                        </div>
                    </div>
                    <div className="lg:col-span-1 lg:mt-0">
                        <div className="relative hidden h-[24rem] w-full lg:block lg:h-[28rem]">
                            <picture>
                                <source
                                    type="image/avif"
                                    srcSet="/pages/haufige-fragen-w640.avif 640w,
                                            /pages/haufige-fragen-w768.avif 768w,
                                            /pages/haufige-fragen-w960.avif 960w,
                                            /pages/haufige-fragen-w1200.avif 1200w"
                                    sizes="(max-width: 1024px) 0vw, 33vw"
                                />
                                <source
                                    type="image/webp"
                                    srcSet="/pages/haufige-fragen-w640.webp 640w,
                                            /pages/haufige-fragen-w768.webp 768w,
                                            /pages/haufige-fragen-w960.webp 960w,
                                            /pages/haufige-fragen-w1200.webp 1200w"
                                    sizes="(max-width: 1024px) 0vw, 33vw"
                                />
                                <img
                                    src="/pages/haufige-fragen-w768.webp"
                                    alt="Häufige Fragen zur Psychotherapie."
                                    className="absolute inset-0 h-full w-full object-cover"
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
