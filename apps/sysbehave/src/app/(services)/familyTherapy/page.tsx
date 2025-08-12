import { Metadata } from "next";
import HeroSection from "@/components/heroSection";
import { SEO_CONSTANTS } from "@/constants/seo";
import { Paragraph, StyledLink } from "@/components/ui";

export const metadata: Metadata = {
    // Page-specific metadata
    title: "psychotherapie - sysbehave",
    description:
        "Sysbehave bietet evidenzbasierte Psychotherapiedienste an, um Menschen mit psychischen Problemen zu helfen. Holen Sie sich noch heute die Hilfe, die Sie brauchen!",
    keywords: "psychotherapie",

    // Common metadata from constants
    robots: SEO_CONSTANTS.robots,

    openGraph: {
        locale: SEO_CONSTANTS.language,
        type: "article",
        title: "psychotherapie - sysbehave",
        description:
            "Sysbehave bietet evidenzbasierte Psychotherapiedienste an, um Menschen mit psychischen Problemen zu helfen. Holen Sie sich noch heute die Hilfe, die Sie brauchen!",
        url: `${SEO_CONSTANTS.siteUrl}/psychotherapie/`,
        siteName: SEO_CONSTANTS.siteName,
        images: [
            {
                url: "/psychotherapy.png",
                width: 306,
                height: 306,
                alt: "psychotherapie",
                type: "image/png",
            },
        ],
    },

    twitter: {
        card: "summary_large_image",
        title: "psychotherapie - sysbehave",
        description:
            "Sysbehave bietet evidenzbasierte Psychotherapiedienste an, um Menschen mit psychischen Problemen zu helfen. Holen Sie sich noch heute die Hilfe, die Sie brauchen!",
        images: ["/psychotherapy.png"],
        site: SEO_CONSTANTS.twitter.site,
        creator: SEO_CONSTANTS.twitter.creator,
    },

    alternates: {
        canonical: `${SEO_CONSTANTS.siteUrl}/psychotherapie/`,
        languages: {
            [SEO_CONSTANTS.language]: `${SEO_CONSTANTS.siteUrl}/psychotherapie/`,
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
        google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION_CODE || "your-google-verification-code-here",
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
                    "@id": "/psychotherapy.png",
                    url: "/psychotherapy.png",
                    width: "200",
                    height: "200",
                    inLanguage: "en-US",
                },
                {
                    "@type": "BreadcrumbList",
                    "@id": `${SEO_CONSTANTS.siteUrl}/psychotherapie/#breadcrumb`,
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
                                "@id": `${SEO_CONSTANTS.siteUrl}/psychotherapie/`,
                                name: "psychotherapie",
                            },
                        },
                    ],
                },
                {
                    "@type": "WebPage",
                    "@id": `${SEO_CONSTANTS.siteUrl}/psychotherapie/#webpage`,
                    url: `${SEO_CONSTANTS.siteUrl}/psychotherapie/`,
                    name: "psychotherapie - sysbehave",
                    datePublished: "2023-02-11T10:17:00+01:00",
                    dateModified: "2023-04-28T01:06:52+02:00",
                    isPartOf: { "@id": `${SEO_CONSTANTS.siteUrl}/#website` },
                    primaryImageOfPage: {
                        "@id": "/psychotherapy.png",
                    },
                    inLanguage: "en-US",
                    breadcrumb: { "@id": `${SEO_CONSTANTS.siteUrl}/psychotherapie/#breadcrumb` },
                },
                {
                    "@type": "Person",
                    "@id": `${SEO_CONSTANTS.siteUrl}/#person`,
                    name: "Dominik Rotter",
                    url: `${SEO_CONSTANTS.siteUrl}/psychotherapie/`,
                    jobTitle: "Psychologischer Psychotherapeut",
                    worksFor: { "@id": `${SEO_CONSTANTS.siteUrl}/#organization` },
                },
                {
                    "@type": "Article",
                    headline: "psychotherapie - sysbehave",
                    keywords: "psychotherapie",
                    datePublished: "2023-02-11T10:17:00+01:00",
                    dateModified: "2023-04-28T01:06:52+02:00",
                    author: { "@id": `${SEO_CONSTANTS.siteUrl}/#person`, name: "Dominik Rotter" },
                    publisher: { "@id": `${SEO_CONSTANTS.siteUrl}/#organization` },
                    description:
                        "Sysbehave bietet evidenzbasierte Psychotherapiedienste an, um Menschen mit psychischen Problemen zu helfen. Holen Sie sich noch heute die Hilfe, die Sie brauchen!",
                    name: "psychotherapie - sysbehave",
                    "@id": `${SEO_CONSTANTS.siteUrl}/psychotherapie/#richSnippet`,
                    isPartOf: { "@id": `${SEO_CONSTANTS.siteUrl}/psychotherapie/#webpage` },
                    image: { "@id": "/psychotherapy.png" },
                    inLanguage: "en-US",
                    mainEntityOfPage: { "@id": `${SEO_CONSTANTS.siteUrl}/psychotherapie/#webpage` },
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
