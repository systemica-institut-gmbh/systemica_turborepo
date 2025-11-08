import { Metadata } from "next";
import HeroSection from "@/components/heroSection";
import { SEO_CONSTANTS } from "@/constants/seo";
import { Paragraph, StyledLink } from "@/components";
import { getEnvConfig } from "@/utils/envConfig";

const { googleVerificationCode } = getEnvConfig();

export const metadata: Metadata = {
    // Page-specific metadata
    title: "Teamentwicklung - sysbehave",
    description:
        "Sysbehave ist die führende Teamentwicklungsplattform für Unternehmen. Lassen Sie uns Ihnen helfen, Ihre Teamdynamik.",
    keywords: "teamentwicklung",

    // Common metadata from constants
    robots: SEO_CONSTANTS.robots,

    openGraph: {
        locale: SEO_CONSTANTS.language,
        type: "article",
        title: "Teamentwicklung - sysbehave",
        description:
            "Sysbehave ist die führende Teamentwicklungsplattform für Unternehmen. Lassen Sie uns Ihnen helfen, Ihre Teamdynamik.",
        url: `${SEO_CONSTANTS.siteUrl}/teamentwicklung/`,
        siteName: SEO_CONSTANTS.siteName,
        images: [
            {
                url: "/team_development.png",
                width: 306,
                height: 306,
                alt: "teamentwicklung",
                type: "image/png",
            },
        ],
    },

    twitter: {
        card: "summary_large_image",
        title: "Teamentwicklung - sysbehave",
        description:
            "Sysbehave ist die führende Teamentwicklungsplattform für Unternehmen. Lassen Sie uns Ihnen helfen, Ihre Teamdynamik.",
        images: ["/team_development.png"],
        site: SEO_CONSTANTS.twitter.site,
        creator: SEO_CONSTANTS.twitter.creator,
    },

    alternates: {
        canonical: `${SEO_CONSTANTS.siteUrl}/teamentwicklung/`,
        languages: {
            [SEO_CONSTANTS.language]: `${SEO_CONSTANTS.siteUrl}/teamentwicklung/`,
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
                    "@id": "/team_development.png",
                    url: "/team_development.png",
                    width: "200",
                    height: "200",
                    inLanguage: "en-US",
                },
                {
                    "@type": "BreadcrumbList",
                    "@id": `${SEO_CONSTANTS.siteUrl}/teamentwicklung/#breadcrumb`,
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
                                "@id": `${SEO_CONSTANTS.siteUrl}/teamentwicklung/`,
                                name: "teamentwicklung",
                            },
                        },
                    ],
                },
                {
                    "@type": "WebPage",
                    "@id": `${SEO_CONSTANTS.siteUrl}/teamentwicklung/#webpage`,
                    url: `${SEO_CONSTANTS.siteUrl}/teamentwicklung/`,
                    name: "Teamentwicklung - sysbehave",
                    isPartOf: { "@id": `${SEO_CONSTANTS.siteUrl}/#website` },
                    primaryImageOfPage: {
                        "@id": "/team_development.png",
                    },
                    inLanguage: "en-US",
                    breadcrumb: { "@id": `${SEO_CONSTANTS.siteUrl}/teamentwicklung/#breadcrumb` },
                },
                {
                    "@type": "Person",
                    "@id": `${SEO_CONSTANTS.siteUrl}/#person`,
                    name: "Dominik Rotter",
                    url: `${SEO_CONSTANTS.siteUrl}/teamentwicklung/`,
                    jobTitle: "Psychologischer Psychotherapeut",
                    worksFor: { "@id": `${SEO_CONSTANTS.siteUrl}/#organization` },
                },
                {
                    "@type": "Article",
                    headline: "Teamentwicklung - sysbehave",
                    keywords: "teamentwicklung",
                    author: { "@id": `${SEO_CONSTANTS.siteUrl}/#person`, name: "Dominik Rotter" },
                    publisher: { "@id": `${SEO_CONSTANTS.siteUrl}/#organization` },
                    description:
                        "Sysbehave ist die führende Teamentwicklungsplattform für Unternehmen. Lassen Sie uns Ihnen helfen, Ihre Teamdynamik.",
                    name: "Teamentwicklung - sysbehave",
                    "@id": `${SEO_CONSTANTS.siteUrl}/teamentwicklung/#richSnippet`,
                    isPartOf: { "@id": `${SEO_CONSTANTS.siteUrl}/teamentwicklung/#webpage` },
                    image: { "@id": "/team_development.png" },
                    inLanguage: "en-US",
                    mainEntityOfPage: { "@id": `${SEO_CONSTANTS.siteUrl}/teamentwicklung/#webpage` },
                },
            ],
        }),

        // Shortlink
        shortlink: SEO_CONSTANTS.siteUrl,
    },
};

export default function TeamDevelopmentPage() {
    return (
        <HeroSection imageSrc="/services/team_development.png" imageAlt="teamentwicklung" heading="Teamentwicklung">
            <div className="text-heading-text mx-auto max-w-4xl space-y-8 text-lg leading-relaxed">
                <Paragraph>
                    Manchmal kann es in Teams oder anderen Organisationen notwendig sein sich externe Hilfe bei der
                    Bearbeitung und Klärung von Konfliktsituationen zu suchen. Hierzu arbeite ich fokussiert, im Einzel-
                    und im Gruppensetting, um Störfaktoren, die sich negativ auf Arbeitsklima und Produktivität
                    auswirken, zu beheben.
                </Paragraph>
                <Paragraph>
                    Durch meinen Hintergrund als Psychotherapeut kann ich dabei auch schnelle Hilfe anbieten, insofern
                    begleitende psychische Faktoren oder Belastungshintergründe eine größere Rolle spielen und diese
                    indiziert scheint. Insbesondere für Betroffene kann es dabei besonders entlastend sein sich einer
                    externen Mediator:in anzuvertrauen, die allen Beteiligten gleichermaßen verbunden ist.
                </Paragraph>
                <StyledLink href="/therapie-und-beratungsangebote" className="font-medium hover:underline">
                    Zurück
                </StyledLink>
            </div>
        </HeroSection>
    );
}
