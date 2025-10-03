import { Metadata } from "next";
import { createMetadata } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";

import CookieContent from "./CookieContent";

export const metadata: Metadata = createMetadata({
    title: "Cookieeinstellungen - Systemica Institut Datenschutz",
    description:
        "Verwalten Sie Ihre Cookie-Einstellungen für die Systemica Institut Website. Wir benötigen Ihre Zustimmung für bestimmte Cookies und respektieren Ihre Privatsphäre. Informationen zu essenziellen und externen Cookies.",
    canonical: `${seoConfig.siteUrl}/cookie`,
    openGraph: {
        title: "Cookieeinstellungen - Systemica Institut",
        description:
            "Cookie-Einstellungen und Datenschutzoptionen für systemica-institut.de. Verwalten Sie Ihre Zustimmung zu essenziellen und externen Cookies.",
        type: "website",
        url: `${seoConfig.siteUrl}/cookie`,
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${seoConfig.siteUrl}/cookie#page`,
            name: "Cookieeinstellungen",
            description: "Cookie-Einstellungen und Datenschutzoptionen für die Systemica Institut Website",
            isPartOf: {
                "@type": "WebSite",
                "@id": `${seoConfig.siteUrl}#website`,
                name: "Systemica Institut",
                url: seoConfig.siteUrl,
            },
            about: {
                "@type": "Thing",
                name: "Cookie-Einstellungen",
                description: "Verwaltung von Cookie-Präferenzen und Datenschutzeinstellungen",
            },
            provider: {
                "@type": "EducationalOrganization",
                "@id": `${seoConfig.siteUrl}#organization`,
                name: "Systemica Institut",
                address: {
                    "@type": "PostalAddress",
                    streetAddress: "Einsteinstraße 35",
                    addressLocality: "Ulm",
                    postalCode: "89077",
                    addressCountry: "DE",
                },
            },
        },
    ],
});

const Cookie = () => <CookieContent />;

export default Cookie;
