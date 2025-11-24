export const seoConfig = {
    defaultTitle: "Systemica Ambulanz - Psychotherapeutische Ambulanz in Ulm, Stuttgart & Karlsruhe",
    titleTemplate: "%s | Systemica Ambulanz",
    defaultDescription:
        "Psychotherapeutische Ambulanz mit systemisch fundierten Behandlungsansätzen in Ulm, Karlsruhe und Stuttgart. Staatlich anerkannte Ausbildungsstätte nach § 6 des Psychotherapeutengesetzes (PsychThG).",
    siteUrl: "https://systemica-ambulanz.de",
    siteName: "Systemica Ambulanz",
    keywords: [
        "Psychotherapie",
        "Systemische Therapie",
        "Ulm",
        "Stuttgart",
        "Karlsruhe",
        "Ambulanz",
        "Psychotherapeutische Ambulanz",
        "Psychologe",
        "Kinder und Jugendliche",
        "Erwachsene",
        "Paartherapie",
        "Familientherapie",
    ],
    openGraph: {
        type: "website",
        locale: "de_DE",
        siteName: "Systemica Ambulanz",
    },
    twitter: {
        card: "summary_large_image",
    },

    businessInfo: {
        name: "Systemica Ambulanz - Psychotherapeutische Ambulanz",
        telephone: "+49-731-718-862-42",
        email: "kontakt@systemica-ambulanz.de",
        legalName: "Systemica Institut GmbH",

        // Actual locations from project files
        locations: [
            {
                name: "Ulm",
                address: {
                    streetAddress: "Einsteinstraße 35",
                    addressLocality: "Ulm",
                    postalCode: "89077",
                    addressRegion: "Baden-Württemberg",
                    addressCountry: "DE",
                },
                telephone: "+49-731-718-862-42",
                description:
                    "Unsere Ambulanz in Ulm verfügt über mehrere Behandlungsräume und befindet sich zentrumsnah in der Einsteinstraße 35 in Söflingen. Kostenfreie Parkmöglichkeiten sind in der unmittelbaren Umgebung fußläufig gegeben. Die Ambulanz befindet sich ebenerdig und kann daher auch von gehmobil eingeschränkten Patient:innen und Klient:innen gut erreicht werden.",
            },
            {
                name: "Karlsruhe",
                address: {
                    streetAddress: "Ettlingerstraße 59",
                    addressLocality: "Karlsruhe",
                    postalCode: "76137",
                    addressRegion: "Baden-Württemberg",
                    addressCountry: "DE",
                },
                telephone: "+49-731-718-862-42",
                description:
                    "Unsere Ambulanz in Karlsruhe befindet sich unweit des Karlsruher Hauptbahnhofs in der Ettlingerstraße 59. Von der Ambulanz aus haben Sie uneingeschränkten Blick auf den Zoologischen Stadtgarten, der nach den Behandlungen zu einem Spaziergang einlädt. Die Ambulanz verfügt über mehrere hochwertig ausgestattete Behandlungsräume. Parkmöglichkeiten sind in den unmittelbar in der Nähe verfügbaren Parkhäusern fußläufig gegeben. Die Ambulanz befindet sich im 3. Stock.",
            },
            {
                name: "Stuttgart",
                address: {
                    streetAddress: "Martin-Luther-Straße 22",
                    addressLocality: "Stuttgart",
                    postalCode: "70372",
                    addressRegion: "Baden-Württemberg",
                    addressCountry: "DE",
                },
                telephone: "+49-731-718-862-42",
                description:
                    "Unsere Ambulanz in Stuttgart befindet sich in der Martin-Luther-Straße 22, zentral gelegen und gut erreichbar. In unseren ruhigen und modern ausgestatteten Behandlungsräumen schaffen wir eine vertrauensvolle Atmosphäre für persönliche und wertschätzende Gespräche. Für Ihre Anreise stehen in der Umgebung einige Parkmöglichkeiten zur Verfügung, zudem gibt es nahegelegene Parkhäuser. Die Ambulanz befindet sich im Erdgeschoss, jedoch müssen beim Zugang ein paar Stufen überwunden werden.",
            },
        ],

        // Business registration information from impressum
        registrationInfo: {
            handelsregister: "Handelsregister Ulm, HRB: 739461",
            ustId: "DE328932264",
            geschaeftsfuehrung: "Patrick Rotter",
        },

        // Regulatory authorities
        authorities: {
            staatlichAnerkannt:
                "Regierungspräsidium Stuttgart, Landesprüfungsamt für Medizin und Pharmazie, Referat 95, Ruppmannstr. 21, 70565 Stuttgart",
            kassenVereiniging: "Kassenärztliche Vereinigung Baden-Württemberg, Albstadtweg 11, 70565 Stuttgart",
            berufskammer:
                "Landeskammer für Psychologische Psychotherapeuten und Kinder- und Jugendlichenpsychotherapeuten Baden-Württemberg",
        },

        // Business hours
        openingHours: ["Mo-Fr 08:00-18:00", "Sa nach Vereinbarung"],
    },

    favicon: {
        ico: "/favicon.ico",
        svg: "/logo/systemica-favicon.svg",
        appleTouchIcon: "/logo/systemica-apple-touch-icon.png",
        themeColor: "#1e9091",
    },

    performance: {
        preload: ["/fonts/Metropolis-Regular.ttf", "/fonts/Metropolis-Bold.ttf", "/fonts/Metropolis-Medium.ttf"],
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
