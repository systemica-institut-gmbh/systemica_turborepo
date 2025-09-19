import { Metadata } from "next";
import { generateMetadataFactory } from "@rrfo/seo/nextjs";
import { seoConfig } from "@/utils/seo";

import CookieContent from "./CookieContent";

const currYear = new Date().getFullYear();

// Moderate SEO Metadata Generation for Cookie Settings Page
export const generateMetadata: (
    props: {
        params: { [key: string]: string | string[] };
        searchParams: { [key: string]: string | string[] | undefined };
    },
    parent: any
) => Promise<Metadata> = generateMetadataFactory(async ({ params, searchParams }) => {
    const title = `Cookie-Einstellungen ${currYear} | Datenschutz & Tracking | Systemica Ambulanz`;
    const description =
        "Cookie-Einstellungen der Systemica Ambulanz. Verwalten Sie Ihre Cookie-Präferenzen für essenzielle und externe Cookies. DSGVO-konform ✓ Jederzeit änderbar ✓";
    const canonical = `${seoConfig.siteUrl}/cookie`;

    return {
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
        additionalMetaTags: [
            {
                name: "keywords",
                content: [
                    "Cookie-Einstellungen",
                    "Cookie-Manager",
                    "Datenschutz Cookies",
                    "DSGVO Cookies",
                    "Google Analytics Cookies",
                    "Essenzielle Cookies",
                    "Externe Cookies",
                    "Cookie Präferenzen",
                    "Tracking Einstellungen",
                    "Systemica Ambulanz Cookies",
                    "Website Cookies verwalten",
                    "Cookie Consent",
                    "Privacy Settings",
                    `Cookie Einstellungen ${currYear}`,
                ].join(", "),
            },
            {
                name: "author",
                content: seoConfig.businessInfo.name,
            },
            {
                name: "robots",
                content: "index, follow",
            },
            {
                name: "theme-color",
                content: "#005859",
            },
            {
                property: "og:type",
                content: "website",
            },
            {
                name: "application:category",
                content: "Privacy Tool",
            },
            {
                name: "privacy:compliance",
                content: "GDPR, DSGVO",
            },
            {
                name: "format-detection",
                content: "telephone=no, email=no",
            },
        ],
        alternates: {
            canonical: canonical,
        },
        other: {
            "application-type": "Privacy Manager",
            "gdpr-compliant": "true",
            "cookie-management": "enabled",
        },
    };
});

const Cookie = () => <CookieContent />;

export default Cookie;
