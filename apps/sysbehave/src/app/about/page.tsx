import { Metadata } from "next";
import { SEO_CONSTANTS } from "@/constants/seo";
import HeroSection from "@/components/heroSection";
import ListSection from "@/components/listSection";

export const metadata: Metadata = {
    // Page-specific metadata
    title: "über mich - sysbehave",
    description:
        "Als Psychologischer Psychotherapeut biete ich Ihnen in meiner psychotherapeutischen Praxis in Ulm diagnostische und therapeutische Hilfe bei psychischen Störungen und belastenden Problemen.",
    keywords: "sysbehave, psychotherapeutischen",

    // Common metadata from constants
    robots: SEO_CONSTANTS.robots,

    openGraph: {
        locale: SEO_CONSTANTS.language,
        type: "article",
        title: "über mich - sysbehave",
        description:
            "Als Psychologischer Psychotherapeut biete ich Ihnen in meiner psychotherapeutischen Praxis in Ulm diagnostische und therapeutische Hilfe bei psychischen Störungen und belastenden Problemen.",
        url: `${SEO_CONSTANTS.siteUrl}/uber-mich/`,
        siteName: SEO_CONSTANTS.siteName,
        images: [
            {
                url: "/dominik_rotter.png",
                width: 219,
                height: 229,
                alt: "über mich",
                type: "image/png",
            },
        ],
    },

    twitter: {
        card: "summary_large_image",
        title: "über mich - sysbehave",
        description:
            "Als Psychologischer Psychotherapeut biete ich Ihnen in meiner psychotherapeutischen Praxis in Ulm diagnostische und therapeutische Hilfe bei psychischen Störungen und belastenden Problemen.",
        images: ["/dominik_rotter.png"],
        site: SEO_CONSTANTS.twitter.site,
        creator: SEO_CONSTANTS.twitter.creator,
    },

    alternates: {
        canonical: `${SEO_CONSTANTS.siteUrl}/uber-mich/`,
        languages: {
            [SEO_CONSTANTS.language]: `${SEO_CONSTANTS.siteUrl}/uber-mich/`,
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
                    "@id": "/dominik_rotter.png",
                    url: "/dominik_rotter.png",
                    width: "200",
                    height: "200",
                    inLanguage: "en-US",
                },
                {
                    "@type": "BreadcrumbList",
                    "@id": `${SEO_CONSTANTS.siteUrl}/uber-mich/#breadcrumb`,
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
                                "@id": `${SEO_CONSTANTS.siteUrl}/uber-mich/`,
                                name: "über mich",
                            },
                        },
                    ],
                },
                {
                    "@type": "WebPage",
                    "@id": `${SEO_CONSTANTS.siteUrl}/uber-mich/#webpage`,
                    url: `${SEO_CONSTANTS.siteUrl}/uber-mich/`,
                    name: "über mich - sysbehave",
                    datePublished: "2023-02-11T10:22:17+01:00",
                    dateModified: "2023-04-28T01:47:22+02:00",
                    isPartOf: { "@id": `${SEO_CONSTANTS.siteUrl}/#website` },
                    primaryImageOfPage: {
                        "@id": "/dominik_rotter.png",
                    },
                    inLanguage: "en-US",
                    breadcrumb: { "@id": `${SEO_CONSTANTS.siteUrl}/uber-mich/#breadcrumb` },
                },
                {
                    "@type": "Person",
                    "@id": `${SEO_CONSTANTS.siteUrl}/#person`,
                    name: "Dominik Rotter",
                    url: `${SEO_CONSTANTS.siteUrl}/uber-mich/`,
                    jobTitle: "Psychologischer Psychotherapeut",
                    worksFor: { "@id": `${SEO_CONSTANTS.siteUrl}/#organization` },
                },
                {
                    "@type": "Article",
                    headline: "über mich - sysbehave",
                    keywords: "über mich",
                    datePublished: "2023-02-11T10:22:17+01:00",
                    dateModified: "2023-04-28T01:47:22+02:00",
                    author: { "@id": `${SEO_CONSTANTS.siteUrl}/#person`, name: "Dominik Rotter" },
                    publisher: { "@id": `${SEO_CONSTANTS.siteUrl}/#organization` },
                    description:
                        "Als Psychologischer Psychotherapeut biete ich Ihnen in meiner psychotherapeutischen Praxis in Ulm diagnostische und therapeutische Hilfe bei psychischen Störungen und belastenden Problemen.",
                    name: "über mich - sysbehave",
                    "@id": `${SEO_CONSTANTS.siteUrl}/uber-mich/#richSnippet`,
                    isPartOf: { "@id": `${SEO_CONSTANTS.siteUrl}/uber-mich/#webpage` },
                    image: { "@id": "/dominik_rotter.png" },
                    inLanguage: "en-US",
                    mainEntityOfPage: { "@id": `${SEO_CONSTANTS.siteUrl}/uber-mich/#webpage` },
                },
            ],
        }),

        // Shortlink
        shortlink: SEO_CONSTANTS.siteUrl,
    },
};

export default function AboutPage() {
    return (
        <HeroSection
            imageSrc="/dominik_rotter.png"
            imageAlt="über mich"
            imageWidth={219}
            imageHeight={229}
            heading="Über mich"
            page="about"
        >
            <div className="text-heading-text mx-auto max-w-4xl space-y-8 text-lg leading-relaxed">
                <p className="text-left text-lg leading-[24px]">
                    Als Psychologischer{" "}
                    <a href="/teamentwicklung" className="text-primary underline">
                        Psychotherapeut
                    </a>{" "}
                    biete ich Ihnen in meiner psychotherapeutischen Praxis in Ulm diagnostische und therapeutische Hilfe
                    bei psychischen Störungen und belastenden Problemen.
                </p>

                <p className="text-left text-lg leading-[24px]">
                    Neben meiner psychotherapeutischen Tätigkeit bin ich als Lehrdozierender im Rahmen der
                    Psychotherapieausbildung am Systemica Institut in Ulm, Stuttgart und Karlsruhe tätig. Zusätzlich
                    promoviere ich an der Universität Duisburg-Essen mit dem Thema „Kognitive Leistungsmessung“.
                </p>

                <p className="text-left text-lg leading-[24px]">
                    Neben der berufsrechtlichen Pflicht zur Fortbildung bilde ich mich in verschiedenen
                    psychotherapeutischen Verfahren, Techniken und Methoden weiter, um Ihnen eine evidenzbasierte
                    Psychotherapie lege artis anzubieten.
                </p>

                <p className="text-left text-lg font-bold leading-[24px]">Werdegang:</p>

                <div className="leading-1.6 text-left text-lg">
                    <ListSection
                        items={[
                            { text: "09/2009 – 08/2012 Ausbildung zum KFZ-Mechatroniker" },
                            { text: "09/2012 – 07/2014 Allgemeine Hochschulreife" },
                            {
                                text: "10/2014 – 02/2018 Kombiniertes Bachelor- und Masterstudium der Psychologie, Universität Ulm",
                            },
                            { text: "02/2018 – 04/2022 Ausbildung zum Psychologischen Psychotherapeuten" },
                            { text: "seit 11/2019 Externe Doktorarbeit an der Universität Duisburg-Essen" },
                            { text: "05/2022 Approbation als Psychologischer Psychotherapeut" },
                            {
                                text: "seit 05/2022 Lehrdozierender am Systemica Institut in Ulm im Rahmen der Psychotherapieausbildung (u.a. zu Systemtheorien, Allgemeine Krankheitslehre & Systemische Diagnostik, ..)",
                            },
                            { text: "09/2022 – 03/2023 Ausbildung in Schematherapie" },
                            { text: "seit 04/2023 Ausbildung in Hypnose & Hypnotherapie" },
                        ]}
                        spacing="tight"
                    />
                </div>
            </div>
        </HeroSection>
    );
}
