import { Metadata } from "next";
import HeroSection from "@/components/heroSection";
import ListSection from "@/components/listSection";
import { SEO_CONSTANTS } from "@/constants/seo";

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

export default function PsychotherapyPage() {
    return (
        <HeroSection imageSrc="/psychotherapy.png" imageAlt="psychotherapie" heading="Psychotherapie">
            <div className="text-heading-text mx-auto max-w-4xl space-y-8 text-lg leading-relaxed">
                <p className="text-left text-lg leading-[24px]">
                    Durch meinen systemisch-behavioralen Ansatz kann ich verschiedene psychische Störungen und Probleme
                    behandeln. Meine besonderen Schwerpunkte gelten dabei:
                </p>
                <p className="text-left text-lg font-semibold leading-[24px]">Behandlungsschwerpunkte</p>
                <div className="leading-1.6 text-left text-lg">
                    <ListSection
                        items={[
                            { text: "Angststörungen, Phobien und Panik" },
                            { text: "Somatoforme und Schmerzstörungen" },
                            {
                                text: "Persönlichkeits- und Interaktionsstörungen Darüber hinaus behandle ich jedoch alle psychischen Störungen mit Krankheitswert:",
                            },
                        ]}
                        spacing="tight"
                    />
                </div>
                <div className="leading-1.6 text-left text-lg">
                    <ListSection
                        items={[
                            { text: "Anpassungsstörungen und Belastungsreaktionen" },
                            { text: "Depressive Störungen" },
                            { text: "Burnout- und Erschöpfung" },
                            { text: "Zwangsstörungen" },
                            { text: "Essstörungen" },
                            { text: "Nichtorganische Schlafstörungen" },
                            { text: "Posttraumatische Belastungsstörungen" },
                            { text: "Dissoziative Störungen" },
                            { text: "Sexuelle Funktionsstörungen" },
                        ]}
                        spacing="tight"
                    />
                    <p className="pt-1 text-left text-lg font-semibold">Ablauf</p>
                </div>
                <p className="text-left text-lg leading-[24px]">
                    Falls Sie eine Zusammenarbeit mit mir wünschen, können Sie mich jederzeit kontaktieren. Nach einem
                    Erstgespräch gebe ich Ihnen eine Einschätzung, ob ich Ihnen weiterhelfen kann. Im Anschluss erfolgt
                    im Rahmen der sogenannten probatorischen Sitzungen die nähere Exploration und Anamnese sowie das
                    gegenseitige Kennenlernen, um die „Passung“ zu ermitteln. Nach Abschluss von ca. fünf Sitzungen
                    entscheiden wir gemeinsam, ob wir eine Psychotherapie beginnen.
                </p>
                <p className="text-left text-lg leading-[24px]">
                    Der Umfang und die Dauer eine Psychotherapie richtet sich dabei nach der Komplexität der psychischen
                    Symptomatik, sowie Ihrem persönlichen Anliegen und Ihrer Zielsetzungen.
                </p>
                <p className="text-left text-lg leading-[24px]">
                    Alle psychotherapeutischen Sitzungen dauern ca. 50min und unterliegen selbstredend der{" "}
                    <a
                        href="https://en.wikipedia.org/wiki/Psychotherapy"
                        target="_blank"
                        className="text-primary underline"
                    >
                        therapeutischen
                    </a>{" "}
                    Schweigepflicht.
                </p>
                <p className="text-left text-lg leading-[24px]">
                    Bitte nehmen Sie zur Kenntnis, dass ich gesetzlich krankenversicherte Patient:innen nicht zu Lasten
                    der gesetzlichen Krankenkasse behandeln kann.
                </p>
            </div>
        </HeroSection>
    );
}
