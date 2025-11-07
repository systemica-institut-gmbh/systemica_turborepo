import { Metadata } from "next";
import { SEO_CONSTANTS } from "@/constants/seo";
import { StyledLink } from "@/components";
import { getEnvConfig } from "@/utils/envConfig";

const { googleVerificationCode } = getEnvConfig();

export const metadata: Metadata = {
    // Page-specific metadata
    title: "therapie- und beratungsangebote - sysbehave",
    description:
        "Einzeltherapie Gruppentherapie Psychodiagnostik-Symptom-Screening Psychologische Beratung Coaching Paarberatung und - therapie Familientherapie",
    keywords: "therapie, beratung, psychotherapie, coaching, einzeltherapie, gruppentherapie",

    // Common metadata from constants
    robots: SEO_CONSTANTS.robots,

    openGraph: {
        locale: SEO_CONSTANTS.language,
        type: "article",
        title: "therapie- und beratungsangebote - sysbehave",
        description:
            "Einzeltherapie Gruppentherapie Psychodiagnostik-Symptom-Screening Psychologische Beratung Coaching Paarberatung und - therapie Familientherapie",
        url: `${SEO_CONSTANTS.siteUrl}/therapie-und-beratungsangebote/`,
        siteName: SEO_CONSTANTS.siteName,
        images: [
            {
                url: "/therapy-services.png",
                width: 1200,
                height: 630,
                alt: "Therapie- und Beratungsangebote",
                type: "image/png",
            },
        ],
    },

    twitter: {
        card: "summary_large_image",
        title: "therapie- und beratungsangebote - sysbehave",
        description:
            "Einzeltherapie Gruppentherapie Psychodiagnostik-Symptom-Screening Psychologische Beratung Coaching Paarberatung und - therapie Familientherapie",
        images: ["/therapy-services.png"],
        site: SEO_CONSTANTS.twitter.site,
        creator: SEO_CONSTANTS.twitter.creator,
    },

    alternates: {
        canonical: `${SEO_CONSTANTS.siteUrl}/therapie-und-beratungsangebote/`,
        languages: {
            [SEO_CONSTANTS.language]: `${SEO_CONSTANTS.siteUrl}/therapie-und-beratungsangebote/`,
        },
    },

    authors: [{ name: SEO_CONSTANTS.author.name }],
    creator: SEO_CONSTANTS.author.name,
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
                        inLanguage: SEO_CONSTANTS.language,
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
                    inLanguage: SEO_CONSTANTS.language,
                },
                {
                    "@type": "ImageObject",
                    "@id": "/therapy-services.png",
                    url: "/therapy-services.png",
                    width: "1200",
                    height: "630",
                    inLanguage: SEO_CONSTANTS.language,
                },
                {
                    "@type": "BreadcrumbList",
                    "@id": `${SEO_CONSTANTS.siteUrl}/therapie-und-beratungsangebote/#breadcrumb`,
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
                                "@id": `${SEO_CONSTANTS.siteUrl}/therapie-und-beratungsangebote/`,
                                name: "Therapie- und Beratungsangebote",
                            },
                        },
                    ],
                },
                {
                    "@type": "WebPage",
                    "@id": `${SEO_CONSTANTS.siteUrl}/therapie-und-beratungsangebote/#webpage`,
                    url: `${SEO_CONSTANTS.siteUrl}/therapie-und-beratungsangebote/`,
                    name: "therapie- und beratungsangebote - sysbehave",
                    isPartOf: { "@id": `${SEO_CONSTANTS.siteUrl}/#website` },
                    primaryImageOfPage: {
                        "@id": "/therapy-services.png",
                    },
                    inLanguage: SEO_CONSTANTS.language,
                    breadcrumb: { "@id": `${SEO_CONSTANTS.siteUrl}/therapie-und-beratungsangebote/#breadcrumb` },
                },
                {
                    "@type": "Person",
                    "@id": `${SEO_CONSTANTS.siteUrl}/#person`,
                    name: "Dominik Rotter",
                    url: `${SEO_CONSTANTS.siteUrl}/therapie-und-beratungsangebote/`,
                    jobTitle: "Psychologischer Psychotherapeut",
                    worksFor: { "@id": `${SEO_CONSTANTS.siteUrl}/#organization` },
                },
                {
                    "@type": "Article",
                    headline: "therapie- und beratungsangebote - sysbehave",
                    keywords: "therapie, beratung, psychotherapie, coaching",
                    author: { "@id": `${SEO_CONSTANTS.siteUrl}/#person`, name: "Dominik Rotter" },
                    publisher: { "@id": `${SEO_CONSTANTS.siteUrl}/#organization` },
                    description:
                        "Einzeltherapie Gruppentherapie Psychodiagnostik-Symptom-Screening Psychologische Beratung Coaching Paarberatung und - therapie Familientherapie",
                    name: "therapie- und beratungsangebote - sysbehave",
                    "@id": `${SEO_CONSTANTS.siteUrl}/therapie-und-beratungsangebote/#richSnippet`,
                    isPartOf: { "@id": `${SEO_CONSTANTS.siteUrl}/therapie-und-beratungsangebote/#webpage` },
                    image: { "@id": "/therapy-services.png" },
                    inLanguage: SEO_CONSTANTS.language,
                    mainEntityOfPage: { "@id": `${SEO_CONSTANTS.siteUrl}/therapie-und-beratungsangebote/#webpage` },
                },
            ],
        }),

        // Shortlink
        shortlink: SEO_CONSTANTS.siteUrl,
    },
};

const services = [
    {
        title: "Einzeltherapie",
        url: "/einzeltherapie",
        image: "/services/individual_therapy.png",
    },
    {
        title: "Gruppentherapie",
        url: "/gruppentherapie",
        image: "/services/group_therapy.png",
    },
    {
        title: "Psychodiagnostik-Symptom-Screening",
        url: "/psychodiagnostik-symptom-screening",
        image: "/services/psychodiagnostic.png",
    },
    {
        title: "Psychologische Beratung",
        url: "/psychologische-beratung",
        image: "/services/psychological_counseling.png",
    },
    {
        title: "Coaching",
        url: "/coaching",
        image: "/services/coaching.png",
    },
    {
        title: "Paarberatung und -therapie",
        url: "/paarberatung-und-therapie",
        image: "/services/couples_therapy.png",
    },
    {
        title: "Familientherapie",
        url: "/familientherapie",
        image: "/services/family_therapy.png",
    },
    {
        title: "Teamentwicklung",
        url: "/teamentwicklung",
        image: "/services/team_development.png",
    },
    {
        title: "Seminare und Workshops",
        url: "/seminare-und-workshops",
        image: "/services/seminars_workshops.png",
    },
];

export default function TherapyCounselingPage() {
    return (
        <div className="bg-background min-h-screen">
            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                {/* Services Grid - Centered */}
                <div className="flex justify-center">
                    <div className="grid max-w-4xl grid-cols-1 gap-7 px-0 md:grid-cols-4 lg:grid-cols-4 lg:px-10">
                        {services.map((service, index) => (
                            <StyledLink href={service.url} key={index}>
                                <div className="bg-image-bg-dark flex w-full items-center justify-center p-8">
                                    <img src={service.image} alt={service.title} width={128} height={128} />
                                </div>
                                <p className="text-heading-text hover:text-primary ml-0.5 mt-2.5 text-left text-[20px] font-normal hover:underline">
                                    {service.title}
                                </p>
                            </StyledLink>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
