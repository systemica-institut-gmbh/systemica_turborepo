import { Metadata } from "next";
import HeroSection from "@/components/heroSection";
import { SEO_CONSTANTS } from "@/constants/seo";
import { Paragraph, StyledLink } from "@/components";
import { getEnvConfig } from "@/utils/envConfig";

const { googleVerificationCode } = getEnvConfig();

export const metadata: Metadata = {
    // Page-specific metadata
    title: "Psychologische Beratung - sysbehave",
    description:
        "Sysbehave bietet umfassende psychologische Beratungsdienste an, um Menschen dabei zu helfen, ihre mentalen und emotionalen Kämpfe zu überwinden.",
    keywords: "psychologische beratung,Psychotherapie Ulm",

    // Common metadata from constants
    robots: SEO_CONSTANTS.robots,

    openGraph: {
        locale: SEO_CONSTANTS.language,
        type: "article",
        title: "Psychologische Beratung - sysbehave",
        description:
            "Sysbehave bietet umfassende psychologische Beratungsdienste an, um Menschen dabei zu helfen, ihre mentalen und emotionalen Kämpfe zu überwinden.",
        url: `${SEO_CONSTANTS.siteUrl}/psychologische-beratung/`,
        siteName: SEO_CONSTANTS.siteName,
        images: [
            {
                url: "/psychological_counseling.png",
                width: 306,
                height: 306,
                alt: "psychologische beratung",
                type: "image/png",
            },
        ],
    },

    twitter: {
        card: "summary_large_image",
        title: "Psychologische Beratung - sysbehave",
        description:
            "Sysbehave bietet umfassende psychologische Beratungsdienste an, um Menschen dabei zu helfen, ihre mentalen und emotionalen Kämpfe zu überwinden.",
        images: ["/psychological_counseling.png"],
        site: SEO_CONSTANTS.twitter.site,
        creator: SEO_CONSTANTS.twitter.creator,
    },

    alternates: {
        canonical: `${SEO_CONSTANTS.siteUrl}/psychologische-beratung/`,
        languages: {
            [SEO_CONSTANTS.language]: `${SEO_CONSTANTS.siteUrl}/psychologische-beratung/`,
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
                    "@id": "/psychological_counseling.png",
                    url: "/psychological_counseling.png",
                    width: "200",
                    height: "200",
                    inLanguage: "en-US",
                },
                {
                    "@type": "BreadcrumbList",
                    "@id": `${SEO_CONSTANTS.siteUrl}/psychologische-beratung/#breadcrumb`,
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
                                "@id": `${SEO_CONSTANTS.siteUrl}/psychologische-beratung/`,
                                name: "psychologische beratung",
                            },
                        },
                    ],
                },
                {
                    "@type": "WebPage",
                    "@id": `${SEO_CONSTANTS.siteUrl}/psychologische-beratung/#webpage`,
                    url: `${SEO_CONSTANTS.siteUrl}/psychologische-beratung/`,
                    name: "Psychologische Beratung - sysbehave",
                    isPartOf: { "@id": `${SEO_CONSTANTS.siteUrl}/#website` },
                    primaryImageOfPage: {
                        "@id": "/psychological_counseling.png",
                    },
                    inLanguage: "en-US",
                    breadcrumb: { "@id": `${SEO_CONSTANTS.siteUrl}/psychologische-beratung/#breadcrumb` },
                },
                {
                    "@type": "Person",
                    "@id": `${SEO_CONSTANTS.siteUrl}/#person`,
                    name: "Dominik Rotter",
                    url: `${SEO_CONSTANTS.siteUrl}/psychologische-beratung/`,
                    jobTitle: "Psychologischer Psychotherapeut",
                    worksFor: { "@id": `${SEO_CONSTANTS.siteUrl}/#organization` },
                },
                {
                    "@type": "Article",
                    headline: "Psychologische Beratung - sysbehave",
                    keywords: "psychologische beratung,Psychotherapie Ulm",
                    author: { "@id": `${SEO_CONSTANTS.siteUrl}/#person`, name: "Dominik Rotter" },
                    publisher: { "@id": `${SEO_CONSTANTS.siteUrl}/#organization` },
                    description:
                        "Sysbehave bietet umfassende psychologische Beratungsdienste an, um Menschen dabei zu helfen, ihre mentalen und emotionalen Kämpfe zu überwinden.",
                    name: "Psychologische Beratung - sysbehave",
                    "@id": `${SEO_CONSTANTS.siteUrl}/psychologische-beratung/#richSnippet`,
                    isPartOf: { "@id": `${SEO_CONSTANTS.siteUrl}/psychologische-beratung/#webpage` },
                    image: { "@id": "/psychological_counseling.png" },
                    inLanguage: "en-US",
                    mainEntityOfPage: { "@id": `${SEO_CONSTANTS.siteUrl}/psychologische-beratung/#webpage` },
                },
            ],
        }),

        // Shortlink
        shortlink: SEO_CONSTANTS.siteUrl,
    },
};

export default function PsychologicalCounselingPage() {
    return (
        <HeroSection
            imageSrc="/services/psychological_counseling.png"
            imageAlt="psychologische-Beratung"
            heading="Psychologische Beratung"
        >
            <div className="text-heading-text mx-auto max-w-4xl space-y-8 text-lg leading-relaxed">
                <Paragraph>
                    Psychologische Beratung versteht sich als ein Angebot zur gemeinsamen Reflexion belastender
                    Lebensthemen und herausfordernder Situationen, bei denen keine psychische Erkrankung oder
                    Symptomatik im Vordergrund steht, die eine Psychotherapie notwendig machen würde. Die
                    Beratungsanlässe können dabei vielfältig sein, so zum Beispiel veränderte Lebensbedingungen, immer
                    wiederkehrende herausfordernde Situationen oder Beratung hinsichtlich der Entwicklung eigener Ziele.
                </Paragraph>
                <Paragraph>
                    Bitte nehmen Sie zur Kenntnis, dass eine psychologisch Beratung ausschließlich als Leistung für
                    Selbstzahler:innen möglich ist und auch keine Erstattung durch die Krankenkasse erfolgen kann.
                </Paragraph>
                <StyledLink href="/therapie-und-beratungsangebote" className="font-medium hover:underline">
                    Zurück
                </StyledLink>
            </div>
        </HeroSection>
    );
}
