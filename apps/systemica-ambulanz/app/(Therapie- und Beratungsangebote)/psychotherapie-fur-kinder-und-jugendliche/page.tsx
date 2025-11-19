import React from "react";
import { generateMetadataFactory } from "@rrfo/seo/nextjs";
import { seoConfig } from "@/utils/seo";
import type { Metadata } from "next";

import MainSection from "@/components/custom/MainSection";
import { gridSectionsData, heroSection } from "./data";
import SectionComponentSwitch from "@/components/custom/SectionComponentSwitch";

// SEO Metadata Generation
export const generateMetadata: (
    props: {
        params: { [key: string]: string | string[] };
        searchParams: { [key: string]: string | string[] | undefined };
    },
    parent: any
) => Promise<Metadata> = generateMetadataFactory(async ({ params, searchParams }) => {
    const title = "Psychotherapie für Kinder und Jugendliche | Systemische Therapie | Systemica Ambulanz";
    const description =
        "Systemische Psychotherapie für Kinder und Jugendliche bei Systemica Ambulanz. Ambulante Behandlung von Kindern und Jugendlichen mit systemischen Therapiemethoden. Bald verfügbar in Ulm, Stuttgart und Karlsruhe.";
    const canonical = `${seoConfig.siteUrl}/psychotherapie-fur-kinder-und-jugendliche`;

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
            // Medical Business for Service Offerings
            {
                "@context": "https://schema.org",
                "@type": "MedicalBusiness",
                "@id": `${canonical}#medical-business`,
                name: `${seoConfig.businessInfo.name} - Psychotherapie für Kinder und Jugendliche`,
                description:
                    "Ambulante systemische Psychotherapie für Kinder und Jugendliche zur Behandlung verschiedener psychischer Belastungen und Entwicklungsprobleme",
                url: canonical,
                telephone: "0731 718 862 42",
                areaServed: [
                    {
                        "@type": "City",
                        name: "Ulm",
                        addressRegion: "Baden-Württemberg",
                        addressCountry: "DE",
                    },
                    {
                        "@type": "City",
                        name: "Stuttgart",
                        addressRegion: "Baden-Württemberg",
                        addressCountry: "DE",
                    },
                    {
                        "@type": "City",
                        name: "Karlsruhe",
                        addressRegion: "Baden-Württemberg",
                        addressCountry: "DE",
                    },
                ],
                medicalSpecialty: [
                    "Child Psychotherapy",
                    "Adolescent Psychotherapy",
                    "Systemic Family Therapy",
                    "Child and Adolescent Mental Health",
                    "Developmental Psychology",
                    "Family Systems Therapy",
                ],
                paymentAccepted: [
                    "Gesetzliche Krankenversicherung",
                    "Private Krankenversicherung",
                    "Statutory Health Insurance",
                    "Private Health Insurance",
                ],
                isAcceptingNewPatients: false, // Currently in approval process
                hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Psychotherapie für Kinder und Jugendliche Services",
                    itemListElement: [
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Systemische Psychotherapie für Kinder und Jugendliche",
                                description:
                                    "Ambulante psychotherapeutische Behandlung von Kindern und Jugendlichen mit systemischen Therapiemethoden",
                                medicalSpecialty: "Child and Adolescent Psychotherapy",
                                procedure: [
                                    "Entwicklungsgerechte Diagnostik",
                                    "Spieltherapeutische Methoden",
                                    "Familiensystemische Interventionen",
                                    "Entwicklungspsychologische Ansätze",
                                    "Mehrgenerationale Therapieansätze",
                                    "Schulbezogene Interventionen",
                                    "Peer-Group Integration",
                                ],
                                treatedCondition: [
                                    "Entwicklungsstörungen",
                                    "Verhaltensauffälligkeiten",
                                    "Schulprobleme",
                                    "Familiäre Konflikte",
                                    "Traumafolgestörungen bei Kindern",
                                    "Angststörungen bei Kindern",
                                    "Depression bei Jugendlichen",
                                    "Aufmerksamkeitsdefizit-Hyperaktivitätsstörung",
                                    "Anpassungsstörungen",
                                    "Soziale Probleme",
                                ],
                            },
                            priceSpecification: {
                                "@type": "PriceSpecification",
                                priceCurrency: "EUR",
                                description:
                                    "Kostenübernahme durch gesetzliche und private Krankenkassen (nach Bewilligung 2025)",
                            },
                            availability: "https://schema.org/PreOrder", // Service in approval process
                        },
                    ],
                },
            },
            // Service schema
            {
                "@context": "https://schema.org",
                "@type": "Service",
                "@id": `${canonical}#service`,
                name: "Systemische Psychotherapie für Kinder und Jugendliche",
                description:
                    "Professionelle ambulante Psychotherapie für Kinder und Jugendliche mit systemisch-therapeutischem Ansatz",
                provider: {
                    "@type": "MedicalBusiness",
                    "@id": `${canonical}#medical-business`,
                },
                serviceType: "Healthcare",
                category: "Child and Adolescent Mental Health Services",
                hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Child and Adolescent Psychotherapy Services",
                    itemListElement: [
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "Service",
                                name: "Einzeltherapie für Kinder",
                                description: "Individuelle systemische Psychotherapie für Kinder",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "Service",
                                name: "Jugendlichentherapie",
                                description: "Systemische Psychotherapie speziell für Jugendliche",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "Service",
                                name: "Familiensystemische Therapie",
                                description: "Familientherapie unter Einbeziehung des gesamten Familiensystems",
                            },
                        },
                    ],
                },
                areaServed: ["Ulm", "Stuttgart", "Karlsruhe", "Baden-Württemberg"],
                availableChannel: [
                    {
                        "@type": "ServiceChannel",
                        name: "Telefon",
                        servicePhone: "0731 718 862 42",
                    },
                    {
                        "@type": "ServiceChannel",
                        name: "Online-Portal",
                        serviceUrl: `${seoConfig.siteUrl}/patientinnenportal`,
                    },
                ],
                additionalProperty: {
                    "@type": "PropertyValue",
                    name: "Status",
                    value: "Im Bewilligungsprozess - Verfügbar ab 2025",
                },
            },
            // WebPage schema
            {
                "@context": "https://schema.org",
                "@type": "WebPage",
                "@id": `${canonical}#webpage`,
                url: canonical,
                name: title,
                description: description,
                isPartOf: {
                    "@type": "WebSite",
                    "@id": `${seoConfig.siteUrl}#website`,
                    name: seoConfig.siteName,
                    url: seoConfig.siteUrl,
                },
                about: [
                    {
                        "@type": "MedicalCondition",
                        name: "Entwicklungsstörungen",
                        description:
                            "Behandlung von entwicklungsbedingten Herausforderungen bei Kindern und Jugendlichen",
                    },
                    {
                        "@type": "MedicalCondition",
                        name: "Verhaltensauffälligkeiten",
                        description: "Therapie von problematischen Verhaltensmustern bei Kindern und Jugendlichen",
                    },
                    {
                        "@type": "MedicalCondition",
                        name: "Familiäre Konflikte",
                        description: "Bearbeitung von Konflikten im Familiensystem mit Auswirkung auf Kinder",
                    },
                    {
                        "@type": "Service",
                        name: "Systemische Kinder- und Jugendlichentherapie",
                        description: "Entwicklungsgerechte systemische Therapieansätze für junge Patienten",
                    },
                ],
                mainEntity: {
                    "@type": "Service",
                    "@id": `${canonical}#service`,
                },
                specialty: [
                    "Child Psychotherapy",
                    "Adolescent Psychotherapy",
                    "Systemic Family Therapy",
                    "Developmental Psychology",
                    "Child Mental Health",
                ],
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
                        name: "Therapie- und Beratungsangebote",
                        item: `${seoConfig.siteUrl}/therapie-und-beratungsangebote`,
                    },
                    {
                        "@type": "ListItem",
                        position: 3,
                        name: "Psychotherapie für Kinder und Jugendliche",
                        item: canonical,
                    },
                ],
            },
            // FAQ Page
            {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: [
                    {
                        "@type": "Question",
                        name: "Ist systemische Psychotherapie für Kinder und Jugendliche verfügbar?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Die Systemische Therapie wurde wissenschaftlich anerkannt (2008) und hat mittlerweile auch die sozialrechtliche Anerkennung für Kinder und Jugendliche erhalten. Wir befinden uns aktuell im Bewilligungsprozess und freuen uns, im Verlauf von 2025 weitere Informationen bereitstellen zu können.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Was ist der Unterschied zwischen systemischer Therapie für Kinder und Erwachsene?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Systemische Therapie für Kinder und Jugendliche berücksichtigt entwicklungspsychologische Aspekte und bezieht das Familiensystem stärker mit ein. Die Therapiemethoden sind altersgerecht angepasst und können spieltherapeutische Elemente enthalten.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Benötigen Kinder eine Überweisung für die Psychotherapie?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Nein, wie bei Erwachsenen benötigen auch Kinder und Jugendliche keine ärztliche Überweisung für eine ambulante Psychotherapie. Sie können direkt in die psychotherapeutische Ambulanz kommen.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Werden die Kosten der Kinder- und Jugendlichenpsychotherapie übernommen?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Ja, nach der vollständigen Bewilligung werden die Kosten einer ambulanten systemischen Psychotherapie für Kinder und Jugendliche von den gesetzlichen und privaten Krankenkassen übernommen.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "An welchen Standorten wird Kinder- und Jugendlichenpsychotherapie angeboten?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Die systemische Psychotherapie für Kinder und Jugendliche wird nach der Bewilligung an allen drei Standorten verfügbar sein: Ulm, Stuttgart und Karlsruhe.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Wie können Eltern einen Termin für ihr Kind vereinbaren?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Eltern können uns telefonisch unter 0731 718 862 42 kontaktieren oder eine Anfrage über unser digitales Patientinnenportal stellen. Wir informieren über die Verfügbarkeit der Termine für 2025.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Was sind häufige Behandlungsanlässe in der Kinder- und Jugendlichenpsychotherapie?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Häufige Behandlungsanlässe sind Entwicklungsstörungen, Verhaltensauffälligkeiten, Schulprobleme, familiäre Konflikte, Angststörungen, depressive Verstimmungen bei Jugendlichen und Traumafolgestörungen.",
                        },
                    },
                ],
            },
            // Professional Service
            {
                "@context": "https://schema.org",
                "@type": "ProfessionalService",
                "@id": `${canonical}#professional-service`,
                name: "Systemica Ambulanz - Psychotherapie für Kinder und Jugendliche",
                description: "Professionelle ambulante systemische Psychotherapie für Kinder und Jugendliche",
                url: canonical,
                telephone: "0731 718 862 42",
                priceRange: "€€",
                serviceType: "Child and Adolescent Mental Health Services",
                areaServed: ["Ulm", "Stuttgart", "Karlsruhe", "Baden-Württemberg"],
                hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Child and Adolescent Therapy Services",
                    itemListElement: [
                        "Einzeltherapie für Kinder",
                        "Jugendlichentherapie",
                        "Familiensystemische Therapie",
                        "Entwicklungspsychologische Beratung",
                        "Spieltherapeutische Methoden",
                        "Schulbezogene Interventionen",
                    ],
                },
                additionalProperty: {
                    "@type": "PropertyValue",
                    name: "Verfügbarkeit",
                    value: "Bewilligungsprozess läuft - Start 2025",
                },
            },
            // Organization
            {
                "@context": "https://schema.org",
                "@type": "MedicalOrganization",
                "@id": `${seoConfig.siteUrl}#medical-organization`,
                name: seoConfig.businessInfo.name,
                description: "Systemisch fundierte Psychotherapie und Beratung in Baden-Württemberg",
                url: seoConfig.siteUrl,
                telephone: seoConfig.businessInfo.telephone,
                medicalSpecialty: [
                    "Child Psychotherapy",
                    "Adolescent Psychotherapy",
                    "Systemic Family Therapy",
                    "Child Mental Health Treatment",
                ],
            },
        ],
        additionalMetaTags: [
            {
                name: "keywords",
                content: [
                    "Psychotherapie Kinder Jugendliche",
                    "Systemische Kinder Jugendlichentherapie",
                    "Kinderpsychotherapie Ulm",
                    "Kinderpsychotherapie Stuttgart",
                    "Kinderpsychotherapie Karlsruhe",
                    "Jugendlichenpsychotherapie",
                    "Kinderpsychologe",
                    "Jugendpsychologe",
                    "Systemische Familientherapie",
                    "Entwicklungsstörungen",
                    "Verhaltensauffälligkeiten Kinder",
                    "ADHS Therapie",
                    "Angststörungen Kinder",
                    "Depression Jugendliche",
                    "Schulprobleme Therapie",
                    "Familiäre Konflikte",
                    "Systemica Ambulanz",
                    "Baden-Württemberg",
                    "Ambulante Kindertherapie",
                    "Spieltherapie",
                    "Entwicklungspsychologie",
                    "Familiensystem",
                    "Mehrgenerational Therapie",
                    "Peer Group Integration",
                    "Soziale Probleme Kinder",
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
                content: "Ulm, Stuttgart, Karlsruhe",
            },
            {
                property: "article:section",
                content: "Therapie- und Beratungsangebote",
            },
            {
                property: "article:tag",
                content: [
                    "Kinderpsychotherapie",
                    "Jugendlichentherapie",
                    "Systemische Therapie",
                    "Familientherapie",
                    "Entwicklungspsychologie",
                    "Kindertherapie",
                    "Bewilligungsprozess 2025",
                ].join(", "),
            },
            {
                name: "format-detection",
                content: "telephone=yes",
            },
            {
                property: "business:contact_data:telephone",
                content: "0731 718 862 42",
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
                property: "og:image:alt",
                content: "Systemische Psychotherapie für Kinder und Jugendliche bei Systemica Ambulanz",
            },
            {
                name: "twitter:image:alt",
                content: "Systemische Psychotherapie für Kinder und Jugendliche bei Systemica Ambulanz",
            },
        ],
        alternates: {
            canonical: canonical,
        },
    };
});

const PsychotherapieFurKinderUndJugendliche = () => {
    return (
        <div className="bg-[#fff]">
            <MainSection section={heroSection} wide={2} index={0} customClass="mb-20 md:mb-10" />

            <SectionComponentSwitch gridSectionsData={gridSectionsData} />
        </div>
    );
};

export default PsychotherapieFurKinderUndJugendliche;
