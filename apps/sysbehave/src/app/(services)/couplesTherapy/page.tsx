import { Metadata } from "next";
import HeroSection from "@/components/heroSection";
import { SEO_CONSTANTS } from "@/constants/seo";
import { Paragraph, StyledLink } from "@/components";
import { getEnvConfig } from "@/utils/envConfig";

const { googleVerificationCode } = getEnvConfig();

export const metadata: Metadata = {
    // Page-specific metadata
    title: "Paarberatung und-Therapie - sysbehave",
    description:
        "Suchen Sie nach Paarberatung und-Therapie? Sysbehave therapie fokussiert Fühl-, Denk- und Verhaltensmuster in dyadischen Paarbeziehungen.",
    keywords: "Paarberatung und-Therapie",

    // Common metadata from constants
    robots: SEO_CONSTANTS.robots,

    openGraph: {
        locale: SEO_CONSTANTS.language,
        type: "article",
        title: "Paarberatung und-Therapie - sysbehave",
        description:
            "Suchen Sie nach Paarberatung und-Therapie? Sysbehave therapie fokussiert Fühl-, Denk- und Verhaltensmuster in dyadischen Paarbeziehungen.",
        url: `${SEO_CONSTANTS.siteUrl}/paarberatung-und-therapie/`,
        siteName: SEO_CONSTANTS.siteName,
        images: [
            {
                url: "/couples_therapy.png",
                width: 306,
                height: 306,
                alt: "paarberatung-und-therapie",
                type: "image/png",
            },
        ],
    },

    twitter: {
        card: "summary_large_image",
        title: "Paarberatung und-Therapie - sysbehave",
        description:
            "Suchen Sie nach Paarberatung und-Therapie? Sysbehave therapie fokussiert Fühl-, Denk- und Verhaltensmuster in dyadischen Paarbeziehungen.",
        images: ["/couples_therapy.png"],
        site: SEO_CONSTANTS.twitter.site,
        creator: SEO_CONSTANTS.twitter.creator,
    },

    alternates: {
        canonical: `${SEO_CONSTANTS.siteUrl}/paarberatung-und-therapie/`,
        languages: {
            [SEO_CONSTANTS.language]: `${SEO_CONSTANTS.siteUrl}/paarberatung-und-therapie/`,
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
                    "@id": "/couples_therapy.png",
                    url: "/couples_therapy.png",
                    width: "200",
                    height: "200",
                    inLanguage: "en-US",
                },
                {
                    "@type": "BreadcrumbList",
                    "@id": `${SEO_CONSTANTS.siteUrl}/paarberatung-und-therapie/#breadcrumb`,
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
                                "@id": `${SEO_CONSTANTS.siteUrl}/paarberatung-und-therapie/`,
                                name: "paarberatung-und-therapie",
                            },
                        },
                    ],
                },
                {
                    "@type": "WebPage",
                    "@id": `${SEO_CONSTANTS.siteUrl}/paarberatung-und-therapie/#webpage`,
                    url: `${SEO_CONSTANTS.siteUrl}/paarberatung-und-therapie/`,
                    name: "Paarberatung und-Therapie - sysbehave",
                    isPartOf: { "@id": `${SEO_CONSTANTS.siteUrl}/#website` },
                    primaryImageOfPage: {
                        "@id": "/couples_therapy.png",
                    },
                    inLanguage: "en-US",
                    breadcrumb: { "@id": `${SEO_CONSTANTS.siteUrl}/paarberatung-und-therapie/#breadcrumb` },
                },
                {
                    "@type": "Person",
                    "@id": `${SEO_CONSTANTS.siteUrl}/#person`,
                    name: "Dominik Rotter",
                    url: `${SEO_CONSTANTS.siteUrl}/paarberatung-und-therapie/`,
                    jobTitle: "Psychologischer Psychotherapeut",
                    worksFor: { "@id": `${SEO_CONSTANTS.siteUrl}/#organization` },
                },
                {
                    "@type": "Article",
                    headline: "Paarberatung und-Therapie - sysbehave",
                    keywords: "paarberatung-und-therapie",
                    author: { "@id": `${SEO_CONSTANTS.siteUrl}/#person`, name: "Dominik Rotter" },
                    publisher: { "@id": `${SEO_CONSTANTS.siteUrl}/#organization` },
                    description:
                        "Suchen Sie nach Paarberatung und-Therapie? Sysbehave therapie fokussiert Fühl-, Denk- und Verhaltensmuster in dyadischen Paarbeziehungen.",
                    name: "Paarberatung und-Therapie - sysbehave",
                    "@id": `${SEO_CONSTANTS.siteUrl}/paarberatung-und-therapie/#richSnippet`,
                    isPartOf: { "@id": `${SEO_CONSTANTS.siteUrl}/paarberatung-und-therapie/#webpage` },
                    image: { "@id": "/couples_therapy.png" },
                    inLanguage: "en-US",
                    mainEntityOfPage: { "@id": `${SEO_CONSTANTS.siteUrl}/paarberatung-und-therapie/#webpage` },
                },
            ],
        }),

        // Shortlink
        shortlink: SEO_CONSTANTS.siteUrl,
    },
};

export default function CouplesTherapyPage() {
    return (
        <HeroSection
            imageSrc="/services/couples_therapy.png"
            imageAlt="paarberatung-und-therapie"
            heading="Paarberatung und-therapie"
        >
            <div className="text-heading-text mx-auto max-w-4xl space-y-8 text-lg leading-relaxed">
                <Paragraph>
                    Paarberatung und -therapie fokussiert Fühl-, Denk- und Verhaltensmuster in dyadischen
                    Paarbeziehungen. Häufig können wiederkehrende Muster in Kommunikation und Interaktion Liebe,
                    Intimität und wechselseitiges Vertrauen untergraben und zu dysfunktionalen Prozessen führen.
                    Gemeinsam mit Ihnen arbeite ich an der Wiederentdeckung des Paarcharakters und der Auflösung
                    konfliktbehafteter Beziehungsmuster. Hierzu werden wir uns zum Teil in separaten Sitzungen als auch
                    in gemeinsamen Sitzungen treffen.
                </Paragraph>
                <Paragraph>
                    Bitte nehmen Sie zur Kenntnis, dass eine Paarberatung/-therapie ausschließlich als Leistung für
                    Selbstzahler:innen möglich ist und auch keine Erstattung durch die Krankenkasse erfolgen kann.
                </Paragraph>
                <StyledLink href="/therapie-und-beratungsangebote" className="font-medium hover:underline">
                    Zurück
                </StyledLink>
            </div>
        </HeroSection>
    );
}
