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
    const title = `Allgemeine Behandlungsbedingungen ${currYear} | AGB Psychotherapie | Systemica Ambulanz`;
    const description =
        "Allgemeine Behandlungsbedingungen der Systemica Ambulanz. Informationen zu Behandlungsverträgen, Kosten, Ausfallhonoraren, Schweigepflicht und rechtlichen Bestimmungen für Psychotherapie.";
    const canonical = `${seoConfig.siteUrl}/allgemeine-behandlungsbedingungen`;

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
                name: "Allgemeine Behandlungsbedingungen",
                description:
                    "Allgemeine Behandlungsbedingungen der Systemica Institut GmbH für Psychotherapie und Beratung",
                url: canonical,
                dateCreated: "2023-05-01",
                dateModified: new Date().toISOString().split("T")[0],
                datePublished: "2023-05-01",
                inLanguage: "de-DE",
                isBasedOn: [
                    {
                        "@type": "Legislation",
                        name: "Bürgerliches Gesetzbuch (BGB)",
                        jurisdiction: "DE",
                    },
                    {
                        "@type": "Legislation",
                        name: "Patientenrechtegesetz",
                        jurisdiction: "DE",
                    },
                ],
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
                        name: "Behandlungsvertrag",
                        description: "Rechtliche Grundlagen für Psychotherapie-Behandlungen",
                    },
                    {
                        "@type": "Thing",
                        name: "Behandlungskosten",
                        description: "Abrechnung mit gesetzlichen und privaten Krankenversicherungen",
                    },
                    {
                        "@type": "Thing",
                        name: "Ausfallhonorar",
                        description: "Regelungen bei Terminabsagen und -versäumnissen",
                    },
                    {
                        "@type": "Thing",
                        name: "Schweigepflicht",
                        description: "Vertraulichkeit in der therapeutischen Beziehung",
                    },
                    {
                        "@type": "Thing",
                        name: "Kinder- und Jugendtherapie",
                        description: "Besondere Bestimmungen für minderjährige Patienten",
                    },
                ],
                legislationApplies: [
                    {
                        "@type": "Legislation",
                        name: "BGB",
                        jurisdiction: "DE",
                    },
                    {
                        "@type": "Legislation",
                        name: "DSGVO",
                        jurisdiction: "EU",
                    },
                ],
            },
            // Organization schema with medical focus
            {
                "@context": "https://schema.org",
                "@type": "MedicalOrganization",
                "@id": `${seoConfig.siteUrl}#organization`,
                name: seoConfig.businessInfo.name,
                description: "Systemisch fundierte Psychotherapie mit transparenten Behandlungsbedingungen",
                url: seoConfig.siteUrl,
                telephone: seoConfig.businessInfo.telephone,
                email: "info@systemica-ambulanz.de",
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
                        contactType: "Patientenanfragen",
                        email: "info@systemica-ambulanz.de",
                        telephone: "+49 731 718 862 42",
                        availableLanguage: ["de"],
                    },
                ],
                areaServed: ["Ulm", "Stuttgart", "Karlsruhe", "Baden-Württemberg"],
                medicalSpecialty: [
                    "Adult Psychotherapy",
                    "Child Psychotherapy",
                    "Systemic Therapy",
                    "Family Therapy",
                    "Couple Therapy",
                ],
                hasTermsOfService: canonical,
                termsOfServiceUrl: canonical,
                paymentAccepted: ["GKV", "PKV", "Selbstzahler", "Heilfürsorge"],
                priceRange: "€€",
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
                        name: "Psychotherapie AGB",
                        description: "Allgemeine Geschäftsbedingungen für psychotherapeutische Behandlungen",
                    },
                    {
                        "@type": "Thing",
                        name: "Behandlungsvertrag Psychotherapie",
                        description: "Rechtliche Rahmenbedingungen der therapeutischen Behandlung",
                    },
                    {
                        "@type": "Thing",
                        name: "Krankenversicherung Abrechnung",
                        description: "Kostenabrechnung mit gesetzlichen und privaten Versicherungen",
                    },
                ],
                mainEntity: {
                    "@type": "LegalDocument",
                    "@id": `${canonical}#legal-document`,
                },
                datePublished: "2023-05-01",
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
                        name: "Allgemeine Behandlungsbedingungen",
                        item: canonical,
                    },
                ],
            },
            // FAQ Page for treatment conditions
            {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: [
                    {
                        "@type": "Question",
                        name: "Wie kommt ein Behandlungsvertrag zustande?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Ein Behandlungsvertrag kommt konkludent zustande, beispielsweise durch eine Terminvereinbarung oder die Abgabe der Krankenversicherungskarte. In jedem Fall jedoch durch die Akzeptierung der Allgemeinen Behandlungsbedingungen im Patientenportal.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Wie werden die Behandlungskosten abgerechnet?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Für GKV-Versicherte erfolgt die Abrechnung als Sachleistung mit der Krankenkasse. Privatversicherte erhalten eine direkte Rechnung nach GOP. Selbstzahlerleistungen werden nach Vergütungsvereinbarung abgerechnet.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Wann fällt ein Ausfallhonorar an?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Ein Ausfallhonorar von 85,00 € (Therapie) bzw. 65,00 € (Probatorik) zzgl. MwSt. wird bei Terminversäumnissen oder Absagen weniger als 48 Stunden vor dem Termin erhoben.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Wie ist die Schweigepflicht geregelt?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Behandler unterliegen der Schweigepflicht und geben nur mit schriftlicher Entbindung Auskunft an Dritte. Patienten und Angehörige verpflichten sich zur Verschwiegenheit über patientenbezogene Informationen.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Welche besonderen Regelungen gelten für Minderjährige?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Bei Minderjährigen ist regelhaft das Einverständnis beider Elternteile erforderlich. Sorgeberechtigte sind für die Erfüllung der Vertragspflichten und die Wahrnehmung der Patientenrechte verantwortlich.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Können die Behandlungsbedingungen geändert werden?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Nebenabreden und Änderungen des Vertrags bedürfen zu ihrer Wirksamkeit der Schriftform. Auf dieses Erfordernis kann nur schriftlich verzichtet werden.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Kann der Behandlungsvertrag gekündigt werden?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Laufende Behandlungsverträge können jederzeit beendet werden. Die Verpflichtung zur Zahlung ausstehender Gebühren entfällt hierdurch nicht.",
                        },
                    },
                ],
            },
            // Service for psychotherapy treatment
            {
                "@context": "https://schema.org",
                "@type": "MedicalService",
                "@id": `${canonical}#treatment-service`,
                name: "Psychotherapeutische Behandlung",
                description: "Systemisch fundierte Psychotherapie mit transparenten Behandlungsbedingungen",
                provider: {
                    "@type": "MedicalOrganization",
                    "@id": `${seoConfig.siteUrl}#organization`,
                },
                serviceType: "Psychotherapy",
                areaServed: ["Ulm", "Stuttgart", "Karlsruhe", "Baden-Württemberg"],
                availableService: [
                    {
                        "@type": "MedicalTherapy",
                        name: "Systemische Therapie für Erwachsene",
                        description: "Einzeltherapie mit systemisch-konstruktivistischem Ansatz",
                    },
                    {
                        "@type": "MedicalTherapy",
                        name: "Kinder- und Jugendpsychotherapie",
                        description: "Altersgerechte systemische Therapie für junge Patienten",
                    },
                    {
                        "@type": "MedicalTherapy",
                        name: "Paar- und Familientherapie",
                        description: "Systemische Beratung und Therapie für Familien und Paare",
                    },
                ],
                hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Psychotherapie Angebote",
                    itemListElement: [
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalService",
                                name: "GKV-Abrechnung",
                                description: "Kostenübernahme durch gesetzliche Krankenversicherung",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalService",
                                name: "PKV-Abrechnung",
                                description: "Direktabrechnung mit privaten Krankenversicherungen nach GOP",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalService",
                                name: "Selbstzahlerleistungen",
                                description: "Flexible Behandlungsoptionen für Selbstzahler",
                            },
                        },
                    ],
                },
            },
            // ContactPoint for patient inquiries
            {
                "@context": "https://schema.org",
                "@type": "ContactPoint",
                contactType: "Patientenbetreuung",
                email: "info@systemica-ambulanz.de",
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
            // GovernmentService for healthcare regulation compliance
            {
                "@context": "https://schema.org",
                "@type": "GovernmentService",
                "@id": `${canonical}#healthcare-compliance`,
                name: "Psychotherapie nach Heilmittelkatalog",
                description: "Rechtskonforme psychotherapeutische Behandlung nach deutschen Gesundheitsgesetzen",
                provider: {
                    "@type": "MedicalOrganization",
                    "@id": `${seoConfig.siteUrl}#organization`,
                },
                serviceArea: {
                    "@type": "State",
                    name: "Baden-Württemberg",
                },
                availableChannel: [
                    {
                        "@type": "ServiceChannel",
                        name: "Ambulante Behandlung",
                        availableLanguage: ["de"],
                        serviceLocation: {
                            "@type": "Place",
                            address: {
                                "@type": "PostalAddress",
                                addressLocality: "Ulm",
                                addressRegion: "Baden-Württemberg",
                                addressCountry: "DE",
                            },
                        },
                    },
                ],
            },
        ],
        additionalMetaTags: [
            {
                name: "keywords",
                content: [
                    "Allgemeine Behandlungsbedingungen",
                    "AGB Psychotherapie",
                    "Behandlungsvertrag",
                    "Psychotherapie Bedingungen",
                    "Behandlungskosten",
                    "Ausfallhonorar",
                    "Schweigepflicht Psychotherapie",
                    "GKV Abrechnung Psychotherapie",
                    "PKV Psychotherapie",
                    "Systemica Ambulanz AGB",
                    "Patientenrechte Psychotherapie",
                    "Kinder Jugend Psychotherapie AGB",
                    "Datenschutz Psychotherapie",
                    "Terminabsage Psychotherapie",
                    "Behandlungsvertrag Psychotherapie",
                    "Krankenversicherung Psychotherapie",
                    "Selbstzahler Psychotherapie",
                    "Systemische Therapie AGB",
                    "Psychotherapeut Schweigepflicht",
                    "Therapie Kosten Abrechnung",
                    "Ulm Psychotherapie Bedingungen",
                    "Stuttgart Psychotherapie AGB",
                    "Karlsruhe Therapie Bedingungen",
                    "Forschungsklausel Psychotherapie",
                    `Behandlungsbedingungen ${currYear}`,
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
                content: [
                    "AGB",
                    "Behandlungsbedingungen",
                    "Legal",
                    "Terms of Service",
                    "Psychotherapy",
                    "Medical Law",
                ].join(", "),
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
                content: "info@systemica-ambulanz.de",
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
                content: "Terms of Service",
            },
            {
                name: "legal:jurisdiction",
                content: "Germany",
            },
            {
                name: "legal:compliance",
                content: "BGB, PatientenRG, DSGVO",
            },
            {
                property: "og:type",
                content: "website",
            },
            {
                property: "og:image:alt",
                content: "Allgemeine Behandlungsbedingungen Systemica Ambulanz - Transparente Psychotherapie",
            },
            {
                name: "twitter:image:alt",
                content: "Allgemeine Behandlungsbedingungen Systemica Ambulanz - Transparente Psychotherapie",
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
                name: "document:effective_date",
                content: "2023-05-01",
            },
            {
                name: "last-modified",
                content: new Date().toISOString().split("T")[0],
            },
            {
                name: "medical:service_type",
                content: "Psychotherapy",
            },
            {
                name: "medical:specialty",
                content: "Systemic Therapy",
            },
            {
                name: "medical:payment_methods",
                content: "GKV, PKV, Selbstzahler",
            },
        ],
        alternates: {
            canonical: canonical,
        },
        other: {
            "legal-document-type": "Terms of Service",
            "healthcare-compliance": "German Healthcare Law",
            "document-version": "Mai 2023",
            "service-area": "Baden-Württemberg",
        },
    };
});

const AllgemeineBehandlungsbedingungen = () => {
    return (
        <div className="bg-[#fff] md:-mt-20 md:pt-20">
            <div className="mx-auto mt-8 w-screen max-w-6xl px-4 pt-2 md:mt-5">
                <div className="mb-16 max-w-xl md:mb-0">
                    <Heading
                        text={"Allgemeine Behandlungsbedingungen"}
                        size="text-2xl"
                        mdSize="md:text-[2.6rem] md:leading-[3rem]"
                    />
                </div>
            </div>

            <div className="-mt-10 [&_h2]:mb-3 md:[&_h2]:leading-[2rem]">
                <SectionComponentSwitch gridSectionsData={gridSectionsData} />
            </div>
        </div>
    );
};

export default AllgemeineBehandlungsbedingungen;
