import { Metadata } from "next";
import HeroSection from "@/components/heroSection";
import { SEO_CONSTANTS } from "@/constants/seo";
import { Paragraph, StyledLink } from "@/components";
import { getEnvConfig } from "@/utils/envConfig";

const { googleVerificationCode } = getEnvConfig();

export const metadata: Metadata = {
    // Page-specific metadata
    title: "Psychologische coaching - sysbehave",
    description:
        "Coaching ist individuelle Prozessberatung mit erweitertem Blick auf den beruflichen Kontext und berücksichtigt neben Ihrer individuellen Persönlichkeit auch Ihre Rollen und Funktionen.",
    keywords: "psychologische coaching,Psychotherapie Ulm",

    // Common metadata from constants
    robots: SEO_CONSTANTS.robots,

    openGraph: {
        locale: SEO_CONSTANTS.language,
        type: "article",
        title: "Psychologische coaching - sysbehave",
        description:
            "Coaching ist individuelle Prozessberatung mit erweitertem Blick auf den beruflichen Kontext und berücksichtigt neben Ihrer individuellen Persönlichkeit auch Ihre Rollen und Funktionen.",
        url: `${SEO_CONSTANTS.siteUrl}/coaching/`,
        siteName: SEO_CONSTANTS.siteName,
        images: [
            {
                url: "/coaching.png",
                width: 306,
                height: 306,
                alt: "psychologische coaching",
                type: "image/png",
            },
        ],
    },

    twitter: {
        card: "summary_large_image",
        title: "Psychologische coaching - sysbehave",
        description:
            "Coaching ist individuelle Prozessberatung mit erweitertem Blick auf den beruflichen Kontext und berücksichtigt neben Ihrer individuellen Persönlichkeit auch Ihre Rollen und Funktionen.",
        images: ["/coaching.png"],
        site: SEO_CONSTANTS.twitter.site,
        creator: SEO_CONSTANTS.twitter.creator,
    },

    alternates: {
        canonical: `${SEO_CONSTANTS.siteUrl}/coaching/`,
        languages: {
            [SEO_CONSTANTS.language]: `${SEO_CONSTANTS.siteUrl}/coaching/`,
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
                    "@id": "/coaching.png",
                    url: "/coaching.png",
                    width: "200",
                    height: "200",
                    inLanguage: "en-US",
                },
                {
                    "@type": "BreadcrumbList",
                    "@id": `${SEO_CONSTANTS.siteUrl}/coaching/#breadcrumb`,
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
                                "@id": `${SEO_CONSTANTS.siteUrl}/coaching/`,
                                name: "coaching",
                            },
                        },
                    ],
                },
                {
                    "@type": "WebPage",
                    "@id": `${SEO_CONSTANTS.siteUrl}/coaching/#webpage`,
                    url: `${SEO_CONSTANTS.siteUrl}/coaching/`,
                    name: "Psychologische coaching - sysbehave",
                    isPartOf: { "@id": `${SEO_CONSTANTS.siteUrl}/#website` },
                    primaryImageOfPage: {
                        "@id": "/coaching.png",
                    },
                    inLanguage: "en-US",
                    breadcrumb: { "@id": `${SEO_CONSTANTS.siteUrl}/coaching/#breadcrumb` },
                },
                {
                    "@type": "Person",
                    "@id": `${SEO_CONSTANTS.siteUrl}/#person`,
                    name: "Dominik Rotter",
                    url: `${SEO_CONSTANTS.siteUrl}/coaching/`,
                    jobTitle: "Psychologischer Psychotherapeut",
                    worksFor: { "@id": `${SEO_CONSTANTS.siteUrl}/#organization` },
                },
                {
                    "@type": "Article",
                    headline: "Psychologische coaching - sysbehave",
                    keywords: "psychologische coaching,Psychotherapie Ulm",
                    author: { "@id": `${SEO_CONSTANTS.siteUrl}/#person`, name: "Dominik Rotter" },
                    publisher: { "@id": `${SEO_CONSTANTS.siteUrl}/#organization` },
                    description:
                        "Coaching ist individuelle Prozessberatung mit erweitertem Blick auf den beruflichen Kontext und berücksichtigt neben Ihrer individuellen Persönlichkeit auch Ihre Rollen und Funktionen.",
                    name: "Psychologische coaching - sysbehave",
                    "@id": `${SEO_CONSTANTS.siteUrl}/coaching/#richSnippet`,
                    isPartOf: { "@id": `${SEO_CONSTANTS.siteUrl}/coaching/#webpage` },
                    image: { "@id": "/coaching.png" },
                    inLanguage: "en-US",
                    mainEntityOfPage: { "@id": `${SEO_CONSTANTS.siteUrl}/coaching/#webpage` },
                },
            ],
        }),

        // Shortlink
        shortlink: SEO_CONSTANTS.siteUrl,
    },
};

export default function CoachingPage() {
    return (
        <HeroSection imageSrc="/services/coaching.png" imageAlt="coaching" heading="Coaching">
            <div className="text-heading-text mx-auto max-w-4xl space-y-8 text-lg leading-relaxed">
                <Paragraph>
                    Coaching ist individuelle Prozessberatung mit erweitertem Blick auf den beruflichen Kontext und
                    berücksichtigt neben Ihrer individuellen Persönlichkeit auch Ihre Rollen und Funktionen. Das
                    Coaching richtet sich dabei streng nach Ihren Wünschen und Zielen. Gemeinsam werden wir
                    Veränderungen prüfen und abwägen, sowie die Bedeutung für Sie und Ihr Umfeld reflektieren.
                    Übergreifend sollen Ihre Handlungskompetenzen gestärkt und gefördert werden. Coaching versteht sich
                    daher als ein begleitender Prozess zur Reflexion mit der Entwicklung positiver Veränderungsimpulse.
                </Paragraph>
                <Paragraph>
                    Bitte nehmen Sie zur Kenntnis, dass ein Coaching ausschließlich als Leistung für Selbstzahler:innen
                    möglich ist.
                </Paragraph>
                <StyledLink href="/therapie-und-beratungsangebote" className="font-medium hover:underline">
                    Zurück
                </StyledLink>
            </div>
        </HeroSection>
    );
}
