import { Metadata } from "next";
import HeroSection from "@/components/heroSection";
import { SEO_CONSTANTS } from "@/constants/seo";
import { Paragraph, StyledLink } from "@/components";
import { getEnvConfig } from "@/utils/envConfig";

const { googleVerificationCode } = getEnvConfig();

export const metadata: Metadata = {
    // Page-specific metadata
    title: "Seminare und Workshops - sysbehave",
    description:
        "Sysbehave bietet Seminare und Workshops an, um Ihrem Unternehmen zu helfen, klügere Entscheidungen schneller zu treffen...",
    keywords: "Seminare und Workshops",

    // Common metadata from constants
    robots: SEO_CONSTANTS.robots,

    openGraph: {
        locale: SEO_CONSTANTS.language,
        type: "article",
        title: "Seminare und Workshops - sysbehave",
        description:
            "Sysbehave bietet Seminare und Workshops an, um Ihrem Unternehmen zu helfen, klügere Entscheidungen schneller zu treffen...",
        url: `${SEO_CONSTANTS.siteUrl}/seminare-und-workshops/`,
        siteName: SEO_CONSTANTS.siteName,
        images: [
            {
                url: "/seminars_workshops.png",
                width: 306,
                height: 306,
                alt: "seminare-und-workshops",
                type: "image/png",
            },
        ],
    },

    twitter: {
        card: "summary_large_image",
        title: "Seminare und Workshops - sysbehave",
        description:
            "Sysbehave bietet Seminare und Workshops an, um Ihrem Unternehmen zu helfen, klügere Entscheidungen schneller zu treffen...",
        images: ["/seminars_workshops.png"],
        site: SEO_CONSTANTS.twitter.site,
        creator: SEO_CONSTANTS.twitter.creator,
    },

    alternates: {
        canonical: `${SEO_CONSTANTS.siteUrl}/seminare-und-workshops/`,
        languages: {
            [SEO_CONSTANTS.language]: `${SEO_CONSTANTS.siteUrl}/seminare-und-workshops/`,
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
                    "@id": "/seminars_workshops.png",
                    url: "/seminars_workshops.png",
                    width: "200",
                    height: "200",
                    inLanguage: "en-US",
                },
                {
                    "@type": "BreadcrumbList",
                    "@id": `${SEO_CONSTANTS.siteUrl}/seminare-und-workshops/#breadcrumb`,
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
                                "@id": `${SEO_CONSTANTS.siteUrl}/seminare-und-workshops/`,
                                name: "seminare-und-workshops",
                            },
                        },
                    ],
                },
                {
                    "@type": "WebPage",
                    "@id": `${SEO_CONSTANTS.siteUrl}/seminare-und-workshops/#webpage`,
                    url: `${SEO_CONSTANTS.siteUrl}/seminare-und-workshops/`,
                    name: "Seminare und Workshops - sysbehave",
                    isPartOf: { "@id": `${SEO_CONSTANTS.siteUrl}/#website` },
                    primaryImageOfPage: {
                        "@id": "/seminars_workshops.png",
                    },
                    inLanguage: "en-US",
                    breadcrumb: { "@id": `${SEO_CONSTANTS.siteUrl}/seminare-und-workshops/#breadcrumb` },
                },
                {
                    "@type": "Person",
                    "@id": `${SEO_CONSTANTS.siteUrl}/#person`,
                    name: "Dominik Rotter",
                    url: `${SEO_CONSTANTS.siteUrl}/seminare-und-workshops/`,
                    jobTitle: "Psychologischer Psychotherapeut",
                    worksFor: { "@id": `${SEO_CONSTANTS.siteUrl}/#organization` },
                },
                {
                    "@type": "Article",
                    headline: "Seminare und Workshops - sysbehave",
                    keywords: "seminare-und-workshops",
                    author: { "@id": `${SEO_CONSTANTS.siteUrl}/#person`, name: "Dominik Rotter" },
                    publisher: { "@id": `${SEO_CONSTANTS.siteUrl}/#organization` },
                    description:
                        "Sysbehave bietet Seminare und Workshops an, um Ihrem Unternehmen zu helfen, klügere Entscheidungen schneller zu treffen...",
                    name: "Seminare und Workshops - sysbehave",
                    "@id": `${SEO_CONSTANTS.siteUrl}/seminare-und-workshops/#richSnippet`,
                    isPartOf: { "@id": `${SEO_CONSTANTS.siteUrl}/seminare-und-workshops/#webpage` },
                    image: { "@id": "/seminars_workshops.png" },
                    inLanguage: "en-US",
                    mainEntityOfPage: { "@id": `${SEO_CONSTANTS.siteUrl}/seminare-und-workshops/#webpage` },
                },
            ],
        }),

        // Shortlink
        shortlink: SEO_CONSTANTS.siteUrl,
    },
};

export default function SeminarsWorkshopsPage() {
    return (
        <HeroSection
            imageSrc="/services/seminars_workshops.png"
            imageAlt="seminare-und-workshops"
            heading="Seminare und Workshops"
        >
            <div className="text-heading-text mx-auto max-w-4xl space-y-8 text-lg leading-relaxed">
                <Paragraph>
                    Gerne vermittle ich im Rahmen von Seminaren und Workshops mein theoretisches und praktisches Wissen
                    an jüngere Aus- und Weiterbildungskandidat:innen sowie Interessierte aus therapienahen Berufen.
                </Paragraph>
                <Paragraph>
                    Meine Schwerpunkte sind vielfältig und umfassen dabei sowohl allgemeinere Themen wie die Entwicklung
                    der systemischen Therapie und der Systemtheorien, als auch spezifischere Themen, wie Suizidalität
                    und Krisenintervention sowie störungsorientierte systemische Ansätze, beispielsweise zu Depression,
                    Angst und Zwang und anderen Störungsbildern.
                </Paragraph>
                <Paragraph>
                    Nach Absprache ist es mir auch möglich individuelle und auf sie zugeschnittene Seminare und
                    Workshops, auch in Absprache mit Industrieunternehmen, beispielsweise zur Persönlichkeitsentwicklung
                    und -entfaltung, anzubieten.
                </Paragraph>

                <StyledLink href="/therapie-und-beratungsangebote" className="font-medium hover:underline">
                    Zurück
                </StyledLink>
            </div>
        </HeroSection>
    );
}
