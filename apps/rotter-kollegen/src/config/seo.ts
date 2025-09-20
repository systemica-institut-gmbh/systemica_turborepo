export const seoConfig = {
    defaultTitle: "Privatpraxis für Psychotherapie - Rotter & Kolleg:innen",
    titleTemplate: "%s | Rotter & Kolleg:innen",
    defaultDescription:
        "Private Psychotherapie als Einzel- oder Gruppentherapie. Wir unterstützten Sie bei Depression, Angst, Panik und Stress und Burnout, Schlaf- und Anpassungsstörungen sowie Trauer.",
    siteUrl: "https://rotter-kollegen.de",
    siteName: "Rotter & Kolleg:innen",
    keywords: [
        "Psychotherapie",
        "Private Psychotherapie",
        "Ulm",
        "Stuttgart",
        "Karlsruhe",
        "Psychologe",
        "Coaching",
        "Beratung",
        "Systemische Therapie",
        "kognitive Verhaltenstherapie",
    ],
    openGraph: {
        type: "website",
        locale: "de_DE",
        siteName: "Rotter & Kolleg:innen",
    },
    twitter: {
        card: "summary_large_image",
        site: "@rotterkollegen",
    },
    businessInfo: {
        name: "Privatpraxis für Psychotherapie - Rotter & Kolleg:innen",
        legalName: "Systemica Institut GmbH",
        description: "Private Psychotherapie als Einzel- oder Gruppentherapie. Wir unterstützten Sie bei Depression, Angst, Panik und Stress und Burnout, Schlaf- und Anpassungsstörungen sowie Trauer.",
        telephone: "+49-731-718-862-50",
        email: "kontakt@rotter-kollegen.de",
        locations: [
            {
                name: "Ulm",
                address: "Münsterplatz 40, 89077 Ulm",
                telephone: "+49-731-718-862-50",
                city: "Ulm",
                postalCode: "89077",
                streetAddress: "Münsterplatz 40",
                region: "Baden-Württemberg",
                country: "DE",
            },
            {
                name: "Stuttgart",
                address: "Martin-Luther-Straße 22, 70372 Stuttgart",
                telephone: "+49-731-718-862-50",
                city: "Stuttgart",
                postalCode: "70372",
                streetAddress: "Martin-Luther-Straße 22",
                region: "Baden-Württemberg",
                country: "DE",
            },
            {
                name: "Karlsruhe",
                address: "Ettlinger Str. 59, 76137 Karlsruhe",
                telephone: "+49-731-718-862-50",
                city: "Karlsruhe",
                postalCode: "76137",
                streetAddress: "Ettlinger Str. 59",
                region: "Baden-Württemberg",
                country: "DE",
            },
        ],
    },
    favicon: {
        ico: "/favicon.ico",
        svg: "/logo/rotter-kollegen-favicon.svg",
        appleTouchIcon: "/logo/rotter-kollegen-logo.svg",
        themeColor: "#000000",
    },
    performance: {
        preload: ["/fonts/Metropolis/Metropolis-Bold.otf", "/fonts/Metropolis/Metropolis-Regular.otf"],
        dns: ["fonts.googleapis.com"],
        lazyImages: true,
    },
};

// Helper function to create location-specific SEO config
export const createLocationSEOConfig = (location: string, baseConfig: any) => {
    const locationInfo = seoConfig.businessInfo.locations.find(
        (loc) => loc.name.toLowerCase() === location.toLowerCase()
    );

    if (!locationInfo) return baseConfig;

    return {
        ...baseConfig,
        title: baseConfig.title.replace("{locationName}", locationInfo.name),
        description: baseConfig.description.replace("{locationName}", locationInfo.name),
        openGraph: {
            ...baseConfig.openGraph,
            title: baseConfig.title.replace("{locationName}", locationInfo.name),
            description: baseConfig.description.replace("{locationName}", locationInfo.name),
        },
    };
};
