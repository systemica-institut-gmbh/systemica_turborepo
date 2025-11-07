import { Metadata } from "next";
import HeroSection from "@/components/heroSection";
import { SEO_CONSTANTS } from "@/constants/seo";
import { Paragraph, StyledLink } from "@/components";
import { getEnvConfig } from "@/utils/envConfig";

const { googleVerificationCode } = getEnvConfig();

export const metadata: Metadata = {
    // Page-specific metadata
    title: "Familientherapie Ulm - sysbehave",
    description:
        "Suchen Sie nach familientherapie? Sysbehave bietet evidenzbasierte therapeutische Interventionen, um Familien dabei zu helfen, gesündere Beziehungen aufzubauen",
    keywords: "familientherapie,familientherapie Ulm",

    // Common metadata from constants
    robots: SEO_CONSTANTS.robots,

    openGraph: {
        locale: SEO_CONSTANTS.language,
        type: "article",
        title: "Familientherapie Ulm - sysbehave",
        description:
            "Suchen Sie nach familientherapie? Sysbehave bietet evidenzbasierte therapeutische Interventionen, um Familien dabei zu helfen, gesündere Beziehungen aufzubauen",
        url: `${SEO_CONSTANTS.siteUrl}/familientherapie/`,
        siteName: SEO_CONSTANTS.siteName,
        images: [
            {
                url: "/family_therapy.png",
                width: 306,
                height: 306,
                alt: "familientherapie",
                type: "image/png",
            },
        ],
    },

    twitter: {
        card: "summary_large_image",
        title: "Familientherapie Ulm - sysbehave",
        description:
            "Suchen Sie nach familientherapie? Sysbehave bietet evidenzbasierte therapeutische Interventionen, um Familien dabei zu helfen, gesündere Beziehungen aufzubauen",
        images: ["/family_therapy.png"],
        site: SEO_CONSTANTS.twitter.site,
        creator: SEO_CONSTANTS.twitter.creator,
    },

    alternates: {
        canonical: `${SEO_CONSTANTS.siteUrl}/familientherapie/`,
        languages: {
            [SEO_CONSTANTS.language]: `${SEO_CONSTANTS.siteUrl}/familientherapie/`,
        },
    },

    authors: [{ name: SEO_CONSTANTS.siteName }],
    creator: SEO_CONSTANTS.siteName,
    publisher: SEO_CONSTANTS.siteName,

    formatDetection: {
        email: false,
        address: false,
        telephone: false,
    },

    metadataBase: new URL(SEO_CONSTANTS.siteUrl),

    verification: {
        google: googleVerificationCode,
    },

    category: "Psychotherapie",
    classification: "Health & Wellness",

    // Additional meta tags from reference
    other: {
        "application/ld+json": JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
                {
                    "@type": "Place",
                    "@id": `${SEO_CONSTANTS.siteUrl}/#place`,
                    address: {
                        "@type": "PostalAddress",
                        streetAddress: "Ulm",
                        addressLocality: "Ulm",
                        addressRegion: "Ulm",
                        postalCode: "Ulm",
                        addressCountry: "Germany",
                    },
                },
                {
                    "@type": ["LocalBusiness", "Organization"],
                    "@id": `${SEO_CONSTANTS.siteUrl}/#organization`,
                    name: "sysbehave",
                    url: SEO_CONSTANTS.siteUrl,
                    address: {
                        "@type": "PostalAddress",
                        streetAddress: "Ulm",
                        addressLocality: "Ulm",
                        addressRegion: "Ulm",
                        postalCode: "Ulm",
                        addressCountry: "Germany",
                    },
                    logo: {
                        "@type": "ImageObject",
                        "@id": `${SEO_CONSTANTS.siteUrl}/#logo`,
                        url: `${SEO_CONSTANTS.siteUrl}/logo.png`,
                        contentUrl: `${SEO_CONSTANTS.siteUrl}/logo.png`,
                        caption: "sysbehave",
                        inLanguage: "en-US",
                        width: "148",
                        height: "56",
                    },
                    priceRange: "$$",
                    openingHours: ["Monday,Tuesday,Wednesday,Thursday,Friday,Saturday 09:00-17:00"],
                    location: { "@id": `${SEO_CONSTANTS.siteUrl}/#place` },
                    image: { "@id": `${SEO_CONSTANTS.siteUrl}/#logo` },
                    telephone: "00000",
                },
                {
                    "@type": "WebSite",
                    "@id": `${SEO_CONSTANTS.siteUrl}/#website`,
                    url: SEO_CONSTANTS.siteUrl,
                    name: "sysbehave",
                    alternateName: "sysbehave",
                    publisher: { "@id": `${SEO_CONSTANTS.siteUrl}/#organization` },
                    inLanguage: "en-US",
                },
                {
                    "@type": "ImageObject",
                    "@id": "/family_therapy.png",
                    url: "/family_therapy.png",
                    width: "200",
                    height: "200",
                    inLanguage: "en-US",
                },
                {
                    "@type": "BreadcrumbList",
                    "@id": `${SEO_CONSTANTS.siteUrl}/familientherapie/#breadcrumb`,
                    itemListElement: [
                        {
                            "@type": "ListItem",
                            position: "1",
                            item: {
                                "@id": SEO_CONSTANTS.siteUrl,
                                name: "Home",
                            },
                        },
                        {
                            "@type": "ListItem",
                            position: "2",
                            item: {
                                "@id": `${SEO_CONSTANTS.siteUrl}/familientherapie/`,
                                name: "familientherapie",
                            },
                        },
                    ],
                },
                {
                    "@type": "WebPage",
                    "@id": `${SEO_CONSTANTS.siteUrl}/familientherapie/#webpage`,
                    url: `${SEO_CONSTANTS.siteUrl}/familientherapie/`,
                    name: "Familientherapie Ulm - sysbehave",
                    isPartOf: { "@id": `${SEO_CONSTANTS.siteUrl}/#website` },
                    primaryImageOfPage: {
                        "@id": "/family_therapy.png",
                    },
                    inLanguage: "en-US",
                    breadcrumb: { "@id": `${SEO_CONSTANTS.siteUrl}/familientherapie/#breadcrumb` },
                },
                {
                    "@type": "Person",
                    "@id": `${SEO_CONSTANTS.siteUrl}/#person`,
                    name: "Dominik Rotter",
                    url: `${SEO_CONSTANTS.siteUrl}/familientherapie/`,
                    jobTitle: "Psychologischer Psychotherapeut",
                    worksFor: { "@id": `${SEO_CONSTANTS.siteUrl}/#organization` },
                },
                {
                    "@type": "Article",
                    headline: "Familientherapie Ulm - sysbehave",
                    keywords: "familientherapie,familientherapie Ulm",
                    author: { "@id": `${SEO_CONSTANTS.siteUrl}/#person`, name: "Dominik Rotter" },
                    publisher: { "@id": `${SEO_CONSTANTS.siteUrl}/#organization` },
                    description:
                        "Suchen Sie nach familientherapie? Sysbehave bietet evidenzbasierte therapeutische Interventionen, um Familien dabei zu helfen, gesündere Beziehungen aufzubauen",
                    name: "Familientherapie Ulm - sysbehave",
                    "@id": `${SEO_CONSTANTS.siteUrl}/familientherapie/#richSnippet`,
                    isPartOf: { "@id": `${SEO_CONSTANTS.siteUrl}/familientherapie/#webpage` },
                    image: { "@id": "/family_therapy.png" },
                    inLanguage: "en-US",
                    mainEntityOfPage: { "@id": `${SEO_CONSTANTS.siteUrl}/familientherapie/#webpage` },
                },
            ],
        }),

        // Shortlink
        shortlink: SEO_CONSTANTS.siteUrl,
    },
};

export default function FamilyTherapyPage() {
    return (
        <HeroSection imageSrc="/services/family_therapy.png" imageAlt="familientherapie" heading="Familientherapie">
            <div className="text-heading-text mx-auto max-w-4xl space-y-8 text-lg leading-relaxed">
                <Paragraph>
                    Familientherapie berücksichtigt Leidende in Ihrem familiären Kontext. Hierzu wird das Einzelsetting,
                    in dem Themen einzelner näher betrachtet werden, durch wichtige familiäre Bezugspersonen ergänzt.
                    Mittlerweile ist bekannt, dass insbesondere die innerfamiliäre Kommunikation, aber auch familiäre
                    Strukturen und transgenerationale Einflüsse zentral für die Entwicklung schwierigen psychischen
                    Erlebens und Verhaltens sind. Rezidive, also Rückfälle, sind dabei häufig von kritischen und
                    feindseligen Kommentaren, aber auch Überengagement in der Familie geprägt. Meine Aufgabe in
                    familientherapeutischen Sitzungen ist das Schaffen von wechselseitiger Aufmerksamkeit und
                    Wahrnehmung der Themen und Leidensbereiche von anderen, um zu einem günstigeren Interaktions- und
                    Kommunikationsmuster zu kommen.
                </Paragraph>
                <Paragraph>
                    Bitte nehmen Sie zur Kenntnis, dass die Familientherapie kein Krankenkassenleistung darstellt
                    respektive nur im Rahmen einer Einzel- oder Gruppentherapie als besonderes Setting angewendet werden
                    kann, insofern eine krankheitswertige Störung besteht.
                </Paragraph>
                <StyledLink href="/therapie-und-beratungsangebote" className="font-medium hover:underline">
                    Zurück
                </StyledLink>
            </div>
        </HeroSection>
    );
}
