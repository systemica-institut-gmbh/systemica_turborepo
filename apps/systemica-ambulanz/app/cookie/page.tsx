import { Metadata } from "next";
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/utils/seo";

import CookieContent from "./CookieContent";

const currYear = new Date().getFullYear();

const getSEOData = () => {
    const title = `Cookie-Einstellungen ${currYear} | Datenschutz & Tracking | Systemica Ambulanz`;
    const description =
        "Cookie-Einstellungen der Systemica Ambulanz. Verwalten Sie Ihre Cookie-Präferenzen für essenzielle und externe Cookies. DSGVO-konform ✓ Jederzeit änderbar ✓";
    const canonical = `${seoConfig.siteUrl}/cookie`;

    return createSEO({
        title,
        description,
        canonical,
        openGraph: {
            title,
            description,
            type: "website",
            url: canonical,
            locale: "de_DE",
            siteName: seoConfig.siteName,
        },
        twitter: {
            card: "summary",
            title,
            description,
        },
        structuredData: [
            // WebPage Schema
            {
                "@context": "https://schema.org",
                "@type": "WebPage",
                "@id": `${canonical}#webpage`,
                url: canonical,
                name: title,
                description: description,
                inLanguage: "de-DE",
                isPartOf: {
                    "@type": "WebSite",
                    "@id": `${seoConfig.siteUrl}#website`,
                    name: seoConfig.siteName,
                    url: seoConfig.siteUrl,
                },
                about: [
                    {
                        "@type": "Thing",
                        name: "Cookie-Einstellungen",
                        description: "Verwaltung von Website-Cookies und Tracking-Präferenzen",
                    },
                    {
                        "@type": "Thing",
                        name: "Datenschutz",
                        description: "DSGVO-konforme Cookie-Verwaltung",
                    },
                ],
                mainEntity: {
                    "@type": "WebApplication",
                    "@id": `${canonical}#cookie-manager`,
                    name: "Cookie-Manager",
                    description: "Tool zur Verwaltung von Cookie-Einstellungen",
                    applicationCategory: "PrivacyTool",
                    operatingSystem: "Web Browser",
                },
                datePublished: "2024-01-01",
                dateModified: new Date().toISOString().split("T")[0],
                author: {
                    "@type": "Organization",
                    "@id": `${seoConfig.siteUrl}#organization`,
                },
            },
            // WebApplication for Cookie Manager
            {
                "@context": "https://schema.org",
                "@type": "WebApplication",
                "@id": `${canonical}#cookie-manager`,
                name: "Systemica Ambulanz Cookie-Manager",
                description: "DSGVO-konforme Cookie-Verwaltung für Systemica Ambulanz",
                url: canonical,
                applicationCategory: "PrivacyApplication",
                operatingSystem: "Web Browser",
                permissions: "Cookie Management",
                offers: {
                    "@type": "Offer",
                    price: "0",
                    priceCurrency: "EUR",
                },
                featureList: [
                    "Essenzielle Cookies verwalten",
                    "Externe Cookies kontrollieren",
                    "Google Analytics Ein/Aus",
                    "Jederzeit änderbar",
                    "DSGVO-konform",
                ],
                provider: {
                    "@type": "Organization",
                    "@id": `${seoConfig.siteUrl}#organization`,
                },
            },
            // BreadcrumbList
            {
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                itemListElement: [
                    {
                        "@type": "ListItem",
                        position: 1,
                        name: "Home",
                        item: seoConfig.siteUrl,
                    },
                    {
                        "@type": "ListItem",
                        position: 2,
                        name: "Cookie-Einstellungen",
                        item: canonical,
                    },
                ],
            },
            // FAQ for Cookie Questions
            {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: [
                    {
                        "@type": "Question",
                        name: "Was sind essenzielle Cookies?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Essenzielle Cookies ermöglichen grundlegende Funktionen und sind für die einwandfreie Funktion der Website erforderlich. Sie sind dauerhaft aktiv und können nicht abgelehnt werden.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Was sind externe Cookies?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Externe Cookies stammen von Drittanbietern wie Google Analytics. Diese können Sie individuell akzeptieren oder ablehnen und jederzeit in den Einstellungen ändern.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Kann ich meine Cookie-Einstellungen später ändern?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Ja, Sie können Ihre Cookie-Einstellungen jederzeit über diese Seite oder den Link im Footer ändern.",
                        },
                    },
                ],
            },
        ],
    });
};

const seoData = getSEOData();
export const metadata = seoData.metadata;

const Cookie = () => (
    <>
        {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
        <CookieContent />
    </>
);

export default Cookie;
