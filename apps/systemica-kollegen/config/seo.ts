export const seoConfig = {
    defaultTitle: "Systemica Kollegen",
    titleTemplate: "%s",
    defaultDescription:
        "Private Psychotherapie als Einzel- oder Gruppentherapie. Wir unterstützen Sie bei Depressionen, Angst- und Panikstörungen, Stress und Burnout, Schlaf- und Anpassungsstörungen sowie Trauer.",
    siteUrl: "https://systemica-kollegen.de",
    siteName: "Systemica Kollegen",
    keywords: [
        "Psychotherapie",
        "Private Psychotherapie",
        "Psychologe",
        "Coaching",
        "Beratung",
        "Systemische Therapie",
    ],
    openGraph: {
        type: "website",
        locale: "de_DE",
        siteName: "Systemica Kollegen",
        url: "https://systemica-kollegen.de",
    },
    twitter: {
        card: "summary_large_image",
        site: "@systemicakollegen",
    },
    businessInfo: {
        name: "Privatpraxis für Psychotherapie - Systemica Kollegen",
        legalName: "Systemica Institut GmbH",
        description: "Private Psychotherapie als Einzel- oder Gruppentherapie. Wir unterstützten Sie bei Depression, Angst, Panik und Stress und Burnout, Schlaf- und Anpassungsstörungen sowie Trauer.",
        telephone: "0731 718 862 50",
        email: "kontakt@systemica-kollegen.de",
        locations: [
            {
                name: "Ulm",
                address: "Münsterplatz 40, 89073 Ulm",
                telephone: "0731 718 862 50",
                city: "Ulm",
                postalCode: "89073",
                streetAddress: "Münsterplatz 40",
                region: "Baden-Württemberg",
                country: "DE",
            },
            {
                name: "Karlsruhe",
                address: "Ettlinger Straße 59, 76137 Karlsruhe",
                telephone: "0731 718 862 50",
                city: "Karlsruhe",
                postalCode: "76137",
                streetAddress: "Ettlinger Straße 59",
                region: "Baden-Württemberg",
                country: "DE",
            },
            {
                name: "Stuttgart",
                address: "Martin-Luther-Straße 22, 70372 Stuttgart",
                telephone: "0731 718 862 50",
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
        svg: "/logo/systemica-kollegen-favicon.svg",
        appleTouchIcon: "/logo/systemica-kollegen-logo.svg",
        themeColor: "#000000",
    },
    performance: {
        preload: [],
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
