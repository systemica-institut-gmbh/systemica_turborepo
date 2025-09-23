export const seoConfig = {
    defaultTitle: "Systemica Institut - Systemische Therapie Ausbildung & Weiterbildung",
    titleTemplate: "%s | Systemica Institut",
    defaultDescription:
        "Professionelle Ausbildung und Weiterbildung in systemischer Therapie und Beratung. Das Systemica Institut bietet qualifizierte Fortbildungen für Therapeuten, Berater und Fachkräfte im psychosozialen Bereich.",
    siteUrl: "https://systemica-institut.de",
    siteName: "Systemica Institut",
    keywords: [
        "Systemische Therapie",
        "Ausbildung",
        "Weiterbildung",
        "Systemische Beratung",
        "Fortbildung",
        "Therapeutenausbildung",
        "Systemischer Berater",
        "Psychotherapie Ausbildung",
        "Supervisionsausbildung",
        "Familientherapie",
        "Paartherapie",
        "Ulm",
        "Baden-Württemberg",
    ],
    openGraph: {
        type: "website",
        locale: "de_DE",
        siteName: "Systemica Institut",
    },
    twitter: {
        card: "summary_large_image",
        site: "@systemica_institut",
    },
    businessInfo: {
        name: "Systemica Institut",
        legalName: "Systemica Institut GmbH",
        description: "Institut für systemische Therapie, Beratung und Weiterbildung",
        telephone: "+49-731-718-862-50",
        email: "info@systemica-institut.de", // Update with actual email
        locations: [
            {
                name: "Ulm",
                address: "Einsteinstraße 35, 89077 Ulm",
                telephone: "+49-731-718-862-50",
                city: "Ulm",
                postalCode: "89077",
                streetAddress: "Einsteinstraße 35",
                region: "Baden-Württemberg",
                country: "DE",
            },
        ],
        foundingDate: "2010", // Update with actual founding date
        founder: "Patrick Rotter",
        employees: "11-50",
        industry: "Education & Training",
        specialization: [
            "Systemische Therapieausbildung",
            "Systemische Beratungsausbildung",
            "Supervisionsausbildung",
            "Fortbildungen für Therapeuten",
            "Weiterbildung psychosoziale Fachkräfte",
        ],
    },
    organizationType: "EducationalOrganization",
    courses: {
        // Main educational offerings
        mainPrograms: [
            "Systemische Therapie Ausbildung",
            "Systemische Beratung Ausbildung",
            "Supervision Ausbildung",
            "Systemische Kinder- und Jugendtherapie",
            "Systemische Paartherapie",
            "Systemische Familientherapie",
        ],
        duration: "2-4 Jahre", // Typical duration
        format: ["Präsenz", "Blended Learning", "Online"],
        targetAudience: [
            "Psychologen",
            "Ärzte",
            "Sozialpädagogen",
            "Therapeuten",
            "Berater",
            "Fachkräfte im psychosozialen Bereich",
        ],
    },
    favicon: {
        ico: "/favicon.ico",
        svg: "/logo/systemica-institut-favicon.svg",
        appleTouchIcon: "/logo/systemica-institut-logo.svg",
        themeColor: "#1e40af", // Update with brand color
    },
    performance: {
        preload: ["/fonts/Metropolis/Metropolis-Bold.otf", "/fonts/Metropolis/Metropolis-Regular.otf"],
        lazyImages: true,
    },
    structuredDataDefaults: {
        "@context": "https://schema.org",
        "@type": "EducationalOrganization",
        "@id": "https://systemica-institut.de#organization",
        name: "Systemica Institut",
        legalName: "Systemica Institut GmbH",
        alternateName: ["Systemica Institut GmbH", "Systemica"],
        url: "https://systemica-institut.de",
        logo: "https://systemica-institut.de/logo/systemica-institut-logo.svg",
        image: "https://systemica-institut.de/images/systemica-institut-building.jpg",
        description: "Institut für systemische Therapie, Beratung und Weiterbildung",
        foundingDate: "2010",
        founder: {
            "@type": "Person",
            name: "Patrick Rotter",
            jobTitle: "Geschäftsführer",
        },
        address: {
            "@type": "PostalAddress",
            streetAddress: "Einsteinstraße 35",
            addressLocality: "Ulm",
            postalCode: "89077",
            addressRegion: "Baden-Württemberg",
            addressCountry: "DE",
        },
        contactPoint: {
            "@type": "ContactPoint",
            telephone: "+49-731-718-862-50",
            email: "info@systemica-institut.de",
            contactType: "Kundenservice",
            availableLanguage: ["German"],
            hoursAvailable: {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                opens: "08:00",
                closes: "17:00",
            },
        },
        areaServed: {
            "@type": "Country",
            name: "Deutschland",
        },
        serviceType: [
            "Systemische Therapieausbildung",
            "Systemische Beratungsausbildung",
            "Supervisionsausbildung",
            "Therapeutische Weiterbildung",
        ],
        educationalCredentialAwarded: ["Systemischer Therapeut", "Systemischer Berater", "Supervisor"],
        accreditedBy: [
            {
                "@type": "Organization",
                name: "DGSF",
                description: "Deutsche Gesellschaft für Systemische Therapie, Beratung und Familientherapie",
            },
        ],
    },
};

// Helper function to create course-specific SEO config
export const createCourseSEOConfig = (courseName: string, baseConfig: typeof seoConfig) => {
    return {
        ...baseConfig,
        title: `${courseName} Ausbildung | ${baseConfig.siteName}`,
        description: `Professionelle ${courseName} Ausbildung am ${baseConfig.siteName}. Qualifizierte Fortbildung mit anerkannten Abschlüssen für Therapeuten und Berater.`,
        openGraph: {
            ...baseConfig.openGraph,
            title: `${courseName} Ausbildung | ${baseConfig.siteName}`,
            description: `Professionelle ${courseName} Ausbildung am ${baseConfig.siteName}. Qualifizierte Fortbildung mit anerkannten Abschlüssen für Therapeuten und Berater.`,
        },
    };
};

// Helper function to create location-specific SEO config
export const createLocationSEOConfig = (location: string, baseConfig: typeof seoConfig) => {
    const locationInfo = baseConfig.businessInfo.locations.find(
        (loc) => loc.name.toLowerCase() === location.toLowerCase()
    );

    if (!locationInfo) return baseConfig;

    return {
        ...baseConfig,
        title: baseConfig.defaultTitle.replace("Systemica Institut", `Systemica Institut ${locationInfo.name}`),
        description: baseConfig.defaultDescription.replace(
            "Das Systemica Institut",
            `Das Systemica Institut in ${locationInfo.name}`
        ),
        openGraph: {
            ...baseConfig.openGraph,
            title: baseConfig.defaultTitle.replace("Systemica Institut", `Systemica Institut ${locationInfo.name}`),
            description: baseConfig.defaultDescription.replace(
                "Das Systemica Institut",
                `Das Systemica Institut in ${locationInfo.name}`
            ),
        },
    };
};
