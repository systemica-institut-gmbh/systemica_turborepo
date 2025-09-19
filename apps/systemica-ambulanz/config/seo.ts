// Core SEO constants (lightweight, always loaded)
export const SEO_CONSTANTS = {
    defaultTitle: "Systemica Ambulanz - Ambulante Psychotherapie in Ulm, Karlsruhe & Stuttgart",
    titleTemplate: "%s | Systemica Ambulanz",
    defaultDescription:
        "Ambulante Psychotherapie: Als Neupatient:in können Sie uns unter 0731 718 862 42 erreichen oder unser digitales Patient:innenportal zur Terminvergabe nutzen.",
    defaultOGImage: "https://systemica-ambulanz.de/images/seo/og-image.png",
    defaultOGImageAlt: "Systemica Ambulanz",
    siteUrl: "https://systemica-ambulanz.de",
    siteName: "Systemica Ambulanz",
    openGraph: {
        type: "website" as const,
        locale: "de_DE",
        siteName: "Systemica Ambulanz",
    },
    twitter: {
        card: "summary_large_image" as const,
        site: "@systemicaambulanz",
    },
} as const;

// Lazy-loaded full config (only when needed)
export const getSeoConfig = () => ({
    ...SEO_CONSTANTS,
    keywords: [
        "Ambulante Psychotherapie",
        "Systemische Therapie",
        "Ulm",
        "Karlsruhe",
        "Stuttgart",
        "Psychotherapie",
        "Psychologe",
        "Therapie",
        "Beratung",
        "Krankenkasse",
    ],
    businessInfo: {
        name: "Systemica Ambulanz",
        legalName: "Systemica Institut GmbH",
        description: "Ambulante Psychotherapie für Erwachsene, Kinder und Jugendliche",
        telephone: "+49-731-718-862-42",
        email: "kontakt@systemica-ambulanz.de",
        locations: [
            {
                name: "Ulm - Münsterplatz",
                address: "Münsterplatz 40, 89073 Ulm",
                telephone: "+49-731-718-862-42",
                city: "Ulm",
                postalCode: "89073",
                streetAddress: "Münsterplatz 40",
                region: "Baden-Württemberg",
                country: "DE",
            },
            {
                name: "Ulm - Einsteinstraße",
                address: "Einsteinstraße 35, 89077 Ulm",
                telephone: "+49-731-718-862-42",
                city: "Ulm",
                postalCode: "89077",
                streetAddress: "Einsteinstraße 35",
                region: "Baden-Württemberg",
                country: "DE",
            },
            {
                name: "Karlsruhe",
                address: "Ettlinger Straße 59, 76137 Karlsruhe",
                telephone: "+49-731-718-862-42",
                city: "Karlsruhe",
                postalCode: "76137",
                streetAddress: "Ettlinger Straße 59",
                region: "Baden-Württemberg",
                country: "DE",
            },
            {
                name: "Stuttgart",
                address: "Martin-Luther-Straße 22, 70372 Stuttgart",
                telephone: "+49-731-718-862-42",
                city: "Stuttgart",
                postalCode: "70372",
                streetAddress: "Martin-Luther-Straße 22",
                region: "Baden-Württemberg",
                country: "DE",
            },
        ],
    },
    favicon: {
        ico: "/favicon.ico",
        svg: "/logo/systemica-ambulanz-favicon.svg",
        appleTouchIcon: "/logo/systemica-ambulanz-logo.svg",
        themeColor: "#005859",
    },
    performance: {
        preload: ["/fonts/Metropolis/Metropolis-Bold.otf", "/fonts/Metropolis/Metropolis-Regular.otf"],
        dns: ["fonts.googleapis.com"],
        lazyImages: true,
    },
    analytics: {
        googleAnalytics: process.env.NEXT_PUBLIC_GA_ID,
        googleTagManager: process.env.NEXT_PUBLIC_GTM_ID,
    },
});

// Common structured data schemas (lazy-loaded)
export const getOrganizationStructuredData = (canonical: string) => {
    const config = getSeoConfig();
    return {
        "@context": "https://schema.org",
        "@type": "MedicalOrganization",
        "@id": `${canonical}#organization`,
        name: config.businessInfo.name,
        alternateName: "Systemica Ambulanz",
        legalName: config.businessInfo.legalName,
        url: canonical,
        telephone: config.businessInfo.telephone,
        email: config.businessInfo.email,
        address: config.businessInfo.locations.map((location) => ({
            "@type": "PostalAddress",
            streetAddress: location.streetAddress,
            addressLocality: location.city,
            postalCode: location.postalCode,
            addressCountry: location.country,
            addressRegion: location.region,
        })),
        serviceType: "Ambulante Psychotherapie",
        areaServed: config.businessInfo.locations.map((location) => ({
            "@type": "City",
            name: location.name,
        })),
        medicalSpecialty: "Psychotherapy",
        hasCredential: "Approbierte Psychotherapeuten",
    };
};

export const getFAQStructuredData = (canonical: string) => ({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${canonical}#faq`,
    mainEntity: [
        {
            "@type": "Question",
            name: "Wie kann ich einen Termin vereinbaren?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Sie können uns unter 0731 718 862 42 erreichen oder unser digitales Patient:innenportal zur Terminvergabe nutzen.",
            },
        },
        {
            "@type": "Question",
            name: "In welchen Städten bieten Sie Psychotherapie an?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Wir bieten ambulante Psychotherapie in Ulm, Karlsruhe und Stuttgart an.",
            },
        },
        {
            "@type": "Question",
            name: "Welche Therapieformen bieten Sie an?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Wir bieten systemische Therapie für Erwachsene, Kinder und Jugendliche sowie Paar- und Familientherapie an.",
            },
        },
    ],
});

export const getWebPageStructuredData = (canonical: string, title: string, description: string) => ({
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${canonical}#webpage`,
    url: canonical,
    name: title,
    description: description,
    isPartOf: {
        "@id": `${canonical}#website`,
    },
    about: {
        "@id": `${canonical}#organization`,
    },
    mainEntity: {
        "@id": `${canonical}#organization`,
    },
});

// Helper function to get common structured data for any page
export const getCommonStructuredData = (canonical: string, title: string, description: string) => [
    getWebPageStructuredData(canonical, title, description),
    getOrganizationStructuredData(canonical),
    getFAQStructuredData(canonical),
];

// Helper function for common ambulanz page metadata (title and description vary, rest is same)
export const createPageMetadata = (title: string, description: string, canonical?: string) => ({
    title,
    description,
    canonical: canonical || SEO_CONSTANTS.siteUrl,
    robots: "index, follow, max-snippet:-1, max-image-preview:large",
    openGraph: {
        title,
        description,
        type: SEO_CONSTANTS.openGraph.type,
        siteName: SEO_CONSTANTS.openGraph.siteName,
        locale: SEO_CONSTANTS.openGraph.locale,
        url: canonical || SEO_CONSTANTS.siteUrl,
        images: [
            {
                url: SEO_CONSTANTS.defaultOGImage,
                width: 1200,
                height: 630,
                alt: SEO_CONSTANTS.defaultOGImageAlt,
            },
        ],
    },
    twitter: {
        card: SEO_CONSTANTS.twitter.card,
        site: SEO_CONSTANTS.twitter.site,
        title,
        description,
        images: [
            {
                url: SEO_CONSTANTS.defaultOGImage,
                alt: SEO_CONSTANTS.defaultOGImageAlt,
            },
        ],
    },
    structuredData: getCommonStructuredData(canonical || SEO_CONSTANTS.siteUrl, title, description),
});
