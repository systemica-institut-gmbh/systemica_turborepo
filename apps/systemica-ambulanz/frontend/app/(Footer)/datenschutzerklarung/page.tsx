import React from "react";
import { generateMetadataFactory } from "@rrfo/seo/nextjs";
import { seoConfig } from "@/utils/seo";
import type { Metadata } from "next";

import SectionComponentSwitch from "@/components/custom/SectionComponentSwitch";
import { gridSectionsData } from "./data";
import Heading from "@/components/custom/Heading";

const currYear = new Date().getFullYear();

// SEO Metadata Generation
export const generateMetadata: (
    props: {
        params: { [key: string]: string | string[] };
        searchParams: { [key: string]: string | string[] | undefined };
    },
    parent: any
) => Promise<Metadata> = generateMetadataFactory(async ({ params, searchParams }) => {
    const title = `Datenschutzerklärung ${currYear} | Datenschutz & DSGVO | Systemica Ambulanz`;
    const description =
        "Datenschutzerklärung der Systemica Ambulanz. Informationen zur DSGVO-konformen Verarbeitung Ihrer personenbezogenen Daten, Cookies, Patientenportal und Ihre Rechte als Betroffene/r.";
    const canonical = `${seoConfig.siteUrl}/datenschutzerklarung`;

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
            card: "summary_large_image",
            title,
            description,
        },
        structuredData: [
            // Legal Document schema
            {
                "@context": "https://schema.org",
                "@type": "LegalDocument",
                "@id": `${canonical}#legal-document`,
                name: "Datenschutzerklärung",
                description: "Datenschutzerklärung der Systemica Institut GmbH gemäß DSGVO",
                url: canonical,
                dateCreated: "2024-01-01",
                dateModified: new Date().toISOString().split("T")[0],
                datePublished: "2024-01-01",
                inLanguage: "de-DE",
                isBasedOn: {
                    "@type": "Legislation",
                    name: "Datenschutz-Grundverordnung (DSGVO)",
                    jurisdiction: "EU",
                },
                author: {
                    "@type": "Organization",
                    "@id": `${seoConfig.siteUrl}#organization`,
                    name: seoConfig.businessInfo.name,
                },
                publisher: {
                    "@type": "Organization",
                    "@id": `${seoConfig.siteUrl}#organization`,
                },
                about: [
                    {
                        "@type": "Thing",
                        name: "Personenbezogene Daten",
                        description: "Verarbeitung personenbezogener Daten gemäß DSGVO",
                    },
                    {
                        "@type": "Thing",
                        name: "Patientenportal",
                        description: "Datenschutz im Rahmen des digitalen Patientenportals",
                    },
                    {
                        "@type": "Thing",
                        name: "Cookies",
                        description: "Verwendung von Cookies und Tracking-Technologien",
                    },
                    {
                        "@type": "Thing",
                        name: "Betroffenenrechte",
                        description: "Rechte der betroffenen Personen nach DSGVO",
                    },
                ],
                legislationApplies: {
                    "@type": "Legislation",
                    name: "DSGVO",
                    jurisdiction: "EU",
                },
            },
            // Organization schema with privacy focus
            {
                "@context": "https://schema.org",
                "@type": "MedicalOrganization",
                "@id": `${seoConfig.siteUrl}#organization`,
                name: seoConfig.businessInfo.name,
                description: "Systemisch fundierte Psychotherapie mit höchsten Datenschutzstandards",
                url: seoConfig.siteUrl,
                telephone: seoConfig.businessInfo.telephone,
                email: "datenschutz@systemica-ambulanz.de",
                address: {
                    "@type": "PostalAddress",
                    streetAddress: "Einsteinstraße 35",
                    addressLocality: "Ulm",
                    postalCode: "89077",
                    addressRegion: "Baden-Württemberg",
                    addressCountry: "DE",
                },
                contactPoint: [
                    {
                        "@type": "ContactPoint",
                        contactType: "Datenschutz",
                        email: "datenschutz@systemica-ambulanz.de",
                        telephone: "+49 731 718 862 42",
                        availableLanguage: ["de"],
                    },
                ],
                areaServed: ["Ulm", "Stuttgart", "Karlsruhe", "Baden-Württemberg"],
                medicalSpecialty: ["Adult Psychotherapy", "Child Psychotherapy", "Systemic Therapy"],
                hasPrivacyPolicy: canonical,
                privacyPolicyUrl: canonical,
                dataProtectionRegime: "GDPR",
            },
            // WebPage schema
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
                        name: "Datenschutz-Grundverordnung",
                        description: "DSGVO-konforme Datenverarbeitung in der Psychotherapie",
                    },
                    {
                        "@type": "Thing",
                        name: "Patientendatenschutz",
                        description: "Schutz von Gesundheitsdaten und persönlichen Informationen",
                    },
                    {
                        "@type": "Thing",
                        name: "Cookie-Policy",
                        description: "Verwendung und Verwaltung von Cookies und Tracking",
                    },
                ],
                mainEntity: {
                    "@type": "LegalDocument",
                    "@id": `${canonical}#legal-document`,
                },
                datePublished: "2024-01-01",
                dateModified: new Date().toISOString().split("T")[0],
                author: {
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
                        name: "Footer",
                        item: `${seoConfig.siteUrl}/footer`,
                    },
                    {
                        "@type": "ListItem",
                        position: 3,
                        name: "Datenschutzerklärung",
                        item: canonical,
                    },
                ],
            },
            // FAQ Page for privacy-related questions
            {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: [
                    {
                        "@type": "Question",
                        name: "Welche personenbezogenen Daten werden erhoben?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Wir erheben verschiedene Kategorien personenbezogener Daten, darunter persönliche Daten (Name, Adresse, E-Mail), Gesundheitsdaten im Rahmen der Behandlung, Kontaktdaten und technische Daten beim Websitebesuch.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Werden Cookies verwendet?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Ja, wir verwenden Cookies zur Verbesserung der Website-Funktionalität. Die meisten sind Session-Cookies, die nach Ihrem Besuch automatisch gelöscht werden. Sie können Cookies in Ihren Browser-Einstellungen verwalten.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Wie wird Google Analytics verwendet?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Wir nutzen Google Analytics mit IP-Anonymisierung. Die Daten werden maximal 2 Jahre gespeichert. Sie können die Erfassung durch ein Browser-Plugin verhindern oder der Nutzung widersprechen.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Welche Rechte haben Betroffene?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Sie können auch Ihre Einwilligung jederzeit widerrufen.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Wie lange werden Daten gespeichert?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Die Speicherdauer hängt vom Zweck ab. Abrechnungsdaten müssen 10 Jahre aufbewahrt werden, andere Daten werden gelöscht, sobald sie nicht mehr benötigt werden oder gesetzliche Aufbewahrungsfristen ablaufen.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "An wen kann ich mich bei Datenschutzfragen wenden?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Für Datenschutzfragen kontaktieren Sie uns unter datenschutz@systemica-ambulanz.de oder telefonisch unter +49 731 718 862 42. Bei Beschwerden können Sie sich an die zuständige Datenschutzbehörde wenden.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Wird das Patientenportal DSGVO-konform betrieben?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Ja, unser Patientenportal entspricht allen DSGVO-Anforderungen. Für dessen Nutzung gelten separate, detaillierte Datenschutzinformationen, die wir Ihnen bei der Anmeldung zur Verfügung stellen.",
                        },
                    },
                ],
            },
            // ContactPoint for privacy inquiries
            {
                "@context": "https://schema.org",
                "@type": "ContactPoint",
                contactType: "Datenschutz",
                email: "datenschutz@systemica-ambulanz.de",
                telephone: "+49 731 718 862 42",
                availableLanguage: ["de"],
                areaServed: "DE",
                contactOption: "TollFree",
                hoursAvailable: {
                    "@type": "OpeningHoursSpecification",
                    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                    opens: "08:00",
                    closes: "18:00",
                },
            },
            // Service for data protection compliance
            {
                "@context": "https://schema.org",
                "@type": "Service",
                "@id": `${canonical}#privacy-service`,
                name: "DSGVO-konforme Datenverarbeitung",
                description: "Datenschutzkonforme Behandlung und Verwaltung von Patientendaten",
                provider: {
                    "@type": "Organization",
                    "@id": `${seoConfig.siteUrl}#organization`,
                },
                serviceType: "Data Protection Compliance",
                areaServed: ["Baden-Württemberg", "Deutschland"],
                hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Datenschutz Services",
                    itemListElement: [
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "Service",
                                name: "Patientendatenschutz",
                                description: "Sicherer Umgang mit Gesundheitsdaten",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "Service",
                                name: "Cookie-Management",
                                description: "Transparente Cookie-Verwendung und -Kontrolle",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "Service",
                                name: "Betroffenenrechte",
                                description: "Unterstützung bei der Wahrnehmung von DSGVO-Rechten",
                            },
                        },
                    ],
                },
            },
        ],
        additionalMetaTags: [
            {
                name: "keywords",
                content: [
                    "Datenschutzerklärung",
                    "DSGVO",
                    "Datenschutz-Grundverordnung",
                    "Personenbezogene Daten",
                    "Patientendatenschutz",
                    "Gesundheitsdaten",
                    "Cookie Policy",
                    "Betroffenenrechte",
                    "Datenschutz Psychotherapie",
                    "Systemica Ambulanz Datenschutz",
                    "Patientenportal Datenschutz",
                    "Google Analytics Datenschutz",
                    "IP Anonymisierung",
                    "Datenverarbeitung",
                    "Aufbewahrungsfristen",
                    "Auskunftsrecht",
                    "Löschungsrecht",
                    "Widerspruchsrecht",
                    "Einwilligung widerrufen",
                    "Datenschutzbehörde",
                    "Server-Log-Dateien",
                    "Kontaktformular Datenschutz",
                    "Email Datenschutz",
                    "Hetzner Online GmbH",
                    "Auftragsdatenverarbeitung",
                    `Datenschutz ${currYear}`,
                ].join(", "),
            },
            {
                name: "author",
                content: seoConfig.businessInfo.name,
            },
            {
                name: "robots",
                content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
            },
            {
                name: "geo.region",
                content: "DE-BW",
            },
            {
                name: "geo.placename",
                content: "Ulm, Baden-Württemberg",
            },
            {
                property: "article:section",
                content: "Legal",
            },
            {
                property: "article:tag",
                content: ["Datenschutz", "DSGVO", "Legal", "Privacy Policy", "Data Protection", "Patient Privacy"].join(
                    ", "
                ),
            },
            {
                name: "format-detection",
                content: "telephone=yes, email=yes",
            },
            {
                property: "business:contact_data:telephone",
                content: "+49 731 718 862 42",
            },
            {
                property: "business:contact_data:email",
                content: "datenschutz@systemica-ambulanz.de",
            },
            {
                property: "business:contact_data:region",
                content: "Baden-Württemberg",
            },
            {
                property: "business:contact_data:country_name",
                content: "Deutschland",
            },
            {
                name: "theme-color",
                content: "#005859",
            },
            {
                name: "msapplication-TileColor",
                content: "#005859",
            },
            {
                name: "legal:document_type",
                content: "Privacy Policy",
            },
            {
                name: "legal:jurisdiction",
                content: "Germany, European Union",
            },
            {
                name: "legal:compliance",
                content: "GDPR, DSGVO",
            },
            {
                property: "og:type",
                content: "website",
            },
            {
                property: "og:image:alt",
                content: "Datenschutzerklärung Systemica Ambulanz - DSGVO-konform",
            },
            {
                name: "twitter:image:alt",
                content: "Datenschutzerklärung Systemica Ambulanz - DSGVO-konform",
            },
            {
                name: "document:type",
                content: "Legal Document",
            },
            {
                name: "document:language",
                content: "German",
            },
            {
                name: "last-modified",
                content: new Date().toISOString().split("T")[0],
            },
        ],
        alternates: {
            canonical: canonical,
        },
        other: {
            "legal-document-type": "Privacy Policy",
            "data-protection-regime": "GDPR",
            "document-version": currYear.toString(),
        },
    };
});

const Datenschutzerklarung = () => {
    return (
        <div className="bg-[#fff] md:-mt-20 md:pt-20">
            <div className="mx-auto mt-5 w-screen max-w-6xl px-4 pt-2">
                <div className="mb-6 mt-4 max-w-xl md:-mb-2 md:mt-0">
                    <Heading text={"Datenschutzerklärung"} size="text-3xl" mdSize="md:text-5xl md:leading-[4rem]" />
                </div>
            </div>

            <div className="[&_h2]:mb-1 md:[&_h2]:mb-3 md:[&_h2]:pt-3 md:[&_h2]:leading-7 lg:[&_h2]:mb-3">
                <SectionComponentSwitch gridSectionsData={gridSectionsData} />
            </div>
        </div>
    );
};

export default Datenschutzerklarung;
