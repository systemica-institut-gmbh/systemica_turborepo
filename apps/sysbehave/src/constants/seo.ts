export const SEO_CONSTANTS = {
    // Basic site info
    siteName: "sysbehave",
    siteUrl: "https://sysbehave.de",

    // Contact info
    address: {
        streetAddress: "Ulm",
        addressLocality: "Ulm",
        addressRegion: "Ulm",
        postalCode: "Ulm",
        addressCountry: "Germany",
    },

    // Business hours
    openingHours: ["Monday,Tuesday,Wednesday,Thursday,Friday,Saturday 09:00-17:00"],

    // Logo info
    logo: {
        url: "/logo.png",
        width: "148",
        height: "56",
    },

    // Social media
    twitter: {
        site: "@sysbehave",
        creator: "@sysbehave",
    },

    // Language
    language: "de_DE",
    author: {
        name: "Dominik Rotter",
    },

    // Robots
    robots: "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large",

    // Helper function to generate structured data with page-specific content
    getStructuredData: (pageData: {
        businessName: string;
        businessDescription: string;
        pageTitle: string;
        pageUrl: string;
        heroImage: string;
        publishedDate: string;
        modifiedDate: string;
    }) => ({
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Place",
                "@id": "https://sysbehave.de/#place",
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
                "@id": "https://sysbehave.de/#organization",
                name: pageData.businessName,
                url: "https://sysbehave.de",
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
                    "@id": "https://sysbehave.de/#logo",
                    url: "/logo.png",
                    contentUrl: "/logo.png",
                    caption: "sysbehave",
                    inLanguage: "de-DE",
                    width: "148",
                    height: "56",
                },
                priceRange: "$$",
                openingHours: ["Monday,Tuesday,Wednesday,Thursday,Friday,Saturday 09:00-17:00"],
                location: {
                    "@id": "https://sysbehave.de/#place",
                },
                image: {
                    "@id": "https://sysbehave.de/#logo",
                },
                telephone: "00000",
                sameAs: ["https://sysbehave.de"],
            },
            {
                "@type": "WebSite",
                "@id": "https://sysbehave.de/#website",
                url: "https://sysbehave.de",
                name: "sysbehave",
                alternateName: "sysbehave",
                publisher: {
                    "@id": "https://sysbehave.de/#organization",
                },
                inLanguage: "de-DE",
                potentialAction: {
                    "@type": "SearchAction",
                    target: "https://sysbehave.de/?s={search_term_string}",
                    "query-input": "required name=search_term_string",
                },
            },
            {
                "@type": "ImageObject",
                "@id": pageData.heroImage,
                url: pageData.heroImage,
                width: "200",
                height: "200",
                inLanguage: "de-DE",
            },
            {
                "@type": "WebPage",
                "@id": "https://sysbehave.de/#webpage",
                url: pageData.pageUrl,
                name: pageData.pageTitle,
                datePublished: pageData.publishedDate,
                dateModified: pageData.modifiedDate,
                about: {
                    "@id": "https://sysbehave.de/#organization",
                },
                isPartOf: {
                    "@id": "https://sysbehave.de/#website",
                },
                primaryImageOfPage: {
                    "@id": pageData.heroImage,
                },
                inLanguage: "de-DE",
            },
            {
                "@type": "Person",
                "@id": "https://sysbehave.de/author/sysbehave/",
                name: "sysbehave",
                url: "https://sysbehave.de/author/sysbehave/",
                worksFor: {
                    "@id": "https://sysbehave.de/#organization",
                },
            },
            {
                "@type": "Article",
                headline: pageData.pageTitle,
                keywords: "sysbehave,psychotherapeutischen",
                datePublished: pageData.publishedDate,
                dateModified: pageData.modifiedDate,
                author: {
                    "@id": "https://sysbehave.de/#organization",
                    name: "sysbehave",
                },
                publisher: {
                    "@id": "https://sysbehave.de/#organization",
                },
                description: pageData.businessDescription,
                name: pageData.businessName,
                "@id": "https://sysbehave.de/#richSnippet",
                isPartOf: {
                    "@id": "https://sysbehave.de/#webpage",
                },
                image: {
                    "@id": pageData.heroImage,
                },
                inLanguage: "de-DE",
                mainEntityOfPage: {
                    "@id": "https://sysbehave.de/#webpage",
                },
            },
        ],
    }),
};
