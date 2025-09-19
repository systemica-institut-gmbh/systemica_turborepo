import React from "react";
import { generateMetadataFactory } from "@rrfo/seo/nextjs";
import { seoConfig } from "@/utils/seo";
import type { Metadata } from "next";

import SectionComponentSwitch from "@/components/custom/SectionComponentSwitch";
import { gridSectionsData } from "./data";
import Heading from "@/components/custom/Heading";

// SEO Metadata Generation
export const generateMetadata: (
    props: {
        params: { [key: string]: string | string[] };
        searchParams: { [key: string]: string | string[] | undefined };
    },
    parent: any
) => Promise<Metadata> = generateMetadataFactory(async ({ params, searchParams }) => {
    const title = "Impressum | Systemica Ambulanz | Rechtliche Informationen & Kontakt";
    const description =
        "Impressum der Systemica Institut GmbH - Ambulante Psychotherapie. Rechtliche Informationen, Kontaktdaten, Aufsichtsbehörden und Berufskammer. Staatlich anerkannte Ausbildungsstätte in Ulm, Stuttgart, Karlsruhe.";
    const canonical = `${seoConfig.siteUrl}/impressum`;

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
            // Organization with detailed legal information
            {
                "@context": "https://schema.org",
                "@type": "MedicalOrganization",
                "@id": `${seoConfig.siteUrl}#organization`,
                name: "Systemica Institut GmbH",
                legalName: "Systemica Institut GmbH",
                description:
                    "Staatlich anerkannte Ausbildungsstätte für Systemische Psychotherapie mit kassenärztlich ermächtigten Ambulanzen",
                url: seoConfig.siteUrl,
                foundingDate: "2020",
                email: "kontakt@systemica-ambulanz.de",
                telephone: "+49 731 718 862 42",
                vatID: "DE328932264",
                taxID: "DE328932264",
                leiCode: "739461",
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
                        contactType: "customer service",
                        telephone: "+49 731 718 862 42",
                        email: "kontakt@systemica-ambulanz.de",
                        availableLanguage: ["de"],
                        areaServed: "DE",
                    },
                    {
                        "@type": "ContactPoint",
                        contactType: "legal",
                        email: "kontakt@systemica-ambulanz.de",
                        availableLanguage: ["de"],
                        areaServed: "DE",
                    },
                ],
                founder: {
                    "@type": "Person",
                    name: "Patrick Rotter",
                    jobTitle: "Geschäftsführer",
                },
                employee: {
                    "@type": "Person",
                    name: "Patrick Rotter",
                    jobTitle: "Geschäftsführer",
                },
                medicalSpecialty: [
                    "Systemic Psychotherapy",
                    "Adult Psychotherapy",
                    "Child and Adolescent Psychotherapy",
                    "Training and Education",
                ],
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
                hasCredential: [
                    {
                        "@type": "EducationalOccupationalCredential",
                        name: "Staatliche Anerkennung als Ausbildungsstätte",
                        credentialCategory: "Psychotherapie Ausbildung",
                        recognizedBy: {
                            "@type": "Organization",
                            name: "Regierungspräsidium Stuttgart",
                        },
                    },
                    {
                        "@type": "EducationalOccupationalCredential",
                        name: "Kassenärztliche Ermächtigung",
                        credentialCategory: "Healthcare Provider",
                        recognizedBy: {
                            "@type": "Organization",
                            name: "Kassenärztliche Vereinigung Baden-Württemberg",
                        },
                    },
                ],
                memberOf: [
                    {
                        "@type": "Organization",
                        name: "Landespsychotherapeutenkammer Baden-Württemberg",
                        url: "https://www.lpk-bw.de",
                    },
                    {
                        "@type": "Organization",
                        name: "Kassenärztliche Vereinigung Baden-Württemberg",
                    },
                ],
                governmentBenefitsInfo: {
                    "@type": "GovernmentBenefitsType",
                    name: "Kassenärztliche Abrechnung",
                },
                isAccreditedBy: [
                    {
                        "@type": "Organization",
                        name: "Regierungspräsidium Stuttgart",
                        url: "https://rp.baden-wuerttemberg.de/rps/",
                    },
                ],
                bankAccountInformation: {
                    "@type": "BankAccount",
                    bankAccountType: "Business",
                    accountId: "DE36 1001 0123 6698 6915 65",
                },
            },
            // Legal Document schema for Impressum
            {
                "@context": "https://schema.org",
                "@type": "LegalDocument",
                "@id": `${canonical}#legal-document`,
                name: "Impressum",
                description: "Rechtliches Impressum der Systemica Institut GmbH gemäß deutschen Gesetzen",
                url: canonical,
                dateCreated: "2024-01-01",
                dateModified: new Date().toISOString().split("T")[0],
                datePublished: "2024-01-01",
                inLanguage: "de-DE",
                isBasedOn: [
                    {
                        "@type": "Legislation",
                        name: "Telemediengesetz (TMG)",
                        jurisdiction: "DE",
                    },
                    {
                        "@type": "Legislation",
                        name: "Heilberufe-Kammergesetz Baden-Württemberg",
                        jurisdiction: "DE-BW",
                    },
                    {
                        "@type": "Legislation",
                        name: "Psychotherapeutengesetz (PsychThG)",
                        jurisdiction: "DE",
                    },
                ],
                author: {
                    "@type": "Organization",
                    "@id": `${seoConfig.siteUrl}#organization`,
                },
                publisher: {
                    "@type": "Organization",
                    "@id": `${seoConfig.siteUrl}#organization`,
                },
                about: [
                    {
                        "@type": "Thing",
                        name: "Unternehmensangaben",
                        description: "Offizielle Geschäftsinformationen und Registrierungsdetails",
                    },
                    {
                        "@type": "Thing",
                        name: "Aufsichtsbehörden",
                        description: "Zuständige Behörden und Regulierungsinstanzen",
                    },
                    {
                        "@type": "Thing",
                        name: "Berufskammer",
                        description: "Mitgliedschaft in der Landespsychotherapeutenkammer",
                    },
                    {
                        "@type": "Thing",
                        name: "Berufsrechtliche Regelungen",
                        description: "Anwendbare Gesetze und Verordnungen",
                    },
                ],
                legislationApplies: [
                    {
                        "@type": "Legislation",
                        name: "TMG",
                        jurisdiction: "DE",
                    },
                    {
                        "@type": "Legislation",
                        name: "PsychThG",
                        jurisdiction: "DE",
                    },
                ],
            },
            // Professional Service for legal compliance
            {
                "@context": "https://schema.org",
                "@type": "ProfessionalService",
                "@id": `${canonical}#professional-service`,
                name: "Systemica Institut GmbH - Rechtliche Informationen",
                description:
                    "Vollständige rechtliche und geschäftliche Informationen der staatlich anerkannten Psychotherapie-Ausbildungsstätte",
                url: canonical,
                provider: {
                    "@type": "Organization",
                    "@id": `${seoConfig.siteUrl}#organization`,
                },
                serviceType: "Legal Information",
                areaServed: ["Baden-Württemberg", "Deutschland"],
                hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Legal Compliance Services",
                    itemListElement: [
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "Service",
                                name: "Rechtliche Transparenz",
                                description:
                                    "Vollständige Offenlegung aller rechtlich erforderlichen Unternehmensinformationen",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "Service",
                                name: "Regulatorische Compliance",
                                description: "Einhaltung aller behördlichen Auflagen und Berufsstandards",
                            },
                        },
                    ],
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
                        name: "Impressumspflicht",
                        description: "Gesetzlich vorgeschriebene Anbieterkennzeichnung für deutsche Websites",
                    },
                    {
                        "@type": "Thing",
                        name: "Geschäftsinformationen",
                        description: "Vollständige Firmen- und Kontaktangaben",
                    },
                    {
                        "@type": "Thing",
                        name: "Rechtliche Hinweise",
                        description: "Haftungsausschlüsse und urheberrechtliche Informationen",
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
                specialty: ["Legal Information", "Business Registration", "Professional Licensing"],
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
                        name: "Impressum",
                        item: canonical,
                    },
                ],
            },
            // FAQ for common legal questions
            {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: [
                    {
                        "@type": "Question",
                        name: "Wer ist der Betreiber dieser Website?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Die Website wird von der Systemica Institut GmbH betrieben, einer staatlich anerkannten Ausbildungsstätte für Psychotherapie mit Sitz in der Einsteinstraße 35, 89077 Ulm.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Ist Systemica eine staatlich anerkannte Einrichtung?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Ja, Systemica ist eine staatlich anerkannte Ausbildungsstätte nach § 6 des Psychotherapeutengesetzes (PsychThG) und durch die Kassenärztliche Vereinigung Baden-Württemberg zur Abrechnung mit Krankenversicherten ermächtigt.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Welche Aufsichtsbehörde ist zuständig?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Die staatliche Anerkennung erfolgte durch das Regierungspräsidium Stuttgart, Landesprüfungsamt für Medizin und Pharmazie, Referat 95, Ruppmannstr. 21, 70565 Stuttgart.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Wer ist der Geschäftsführer?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Die Geschäftsführung liegt bei Patrick Rotter. Das Unternehmen ist im Handelsregister Ulm unter HRB: 739461 eingetragen.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Welcher Berufskammer gehört Systemica an?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Systemica gehört zur Landeskammer für Psychologische Psychotherapeuten und Kinder- und Jugendlichenpsychotherapeuten Baden-Württemberg (Landespsychotherapeutenkammer).",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Werden Behandlungen von den Krankenkassen übernommen?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Ja, die Systemica Ambulanzen sind durch die Kassenärztliche Vereinigung Baden-Württemberg zur Abrechnung mit gesetzlich und privat Krankenversicherten ermächtigt.",
                        },
                    },
                ],
            },
            // Government Service for regulatory information
            {
                "@context": "https://schema.org",
                "@type": "GovernmentService",
                name: "Staatliche Anerkennung Psychotherapie-Ausbildung",
                description: "Regulatorische Anerkennung für Psychotherapie-Ausbildungsstätten",
                provider: {
                    "@type": "GovernmentOrganization",
                    name: "Regierungspräsidium Stuttgart",
                    address: {
                        "@type": "PostalAddress",
                        streetAddress: "Ruppmannstr. 21",
                        addressLocality: "Stuttgart",
                        postalCode: "70565",
                        addressCountry: "DE",
                    },
                },
                serviceArea: "Baden-Württemberg",
                jurisdiction: "DE-BW",
            },
        ],
        additionalMetaTags: [
            {
                name: "keywords",
                content: [
                    "Impressum",
                    "Systemica Institut GmbH",
                    "Rechtliche Informationen",
                    "Anbieterkennzeichnung",
                    "Geschäftsführer Patrick Rotter",
                    "Staatlich anerkannte Ausbildungsstätte",
                    "Kassenärztliche Ermächtigung",
                    "Regierungspräsidium Stuttgart",
                    "Landespsychotherapeutenkammer",
                    "Psychotherapeutengesetz",
                    "Baden-Württemberg",
                    "Ulm Einsteinstraße",
                    "HRB 739461",
                    "DE328932264",
                    "Handelsregister Ulm",
                    "Aufsichtsbehörde",
                    "Berufskammer",
                    "Telemediengesetz TMG",
                    "Haftungsausschluss",
                    "Urheberrecht",
                    "Psychotherapie Ambulanz",
                    "Systemische Therapie",
                    "Kontaktdaten",
                    "Bankverbindung",
                    "Umsatzsteuer-ID",
                ].join(", "),
            },
            {
                name: "author",
                content: "Systemica Institut GmbH",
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
                    "Impressum",
                    "Legal",
                    "Business Information",
                    "Contact",
                    "Regulatory Compliance",
                    "German Law",
                ].join(", "),
            },
            {
                name: "format-detection",
                content: "telephone=yes, email=yes",
            },
            {
                property: "business:contact_data:street_address",
                content: "Einsteinstraße 35",
            },
            {
                property: "business:contact_data:locality",
                content: "Ulm",
            },
            {
                property: "business:contact_data:postal_code",
                content: "89077",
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
                property: "business:contact_data:telephone",
                content: "+49 731 718 862 42",
            },
            {
                property: "business:contact_data:email",
                content: "kontakt@systemica-ambulanz.de",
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
                content: "Impressum",
            },
            {
                name: "legal:jurisdiction",
                content: "Germany, Baden-Württemberg",
            },
            {
                name: "legal:compliance",
                content: "TMG, PsychThG, Impressumspflicht",
            },
            {
                name: "business:legal_name",
                content: "Systemica Institut GmbH",
            },
            {
                name: "business:registration_number",
                content: "HRB 739461",
            },
            {
                name: "business:vat_id",
                content: "DE328932264",
            },
            {
                name: "business:ceo",
                content: "Patrick Rotter",
            },
            {
                property: "og:type",
                content: "website",
            },
            {
                property: "og:image:alt",
                content: "Impressum Systemica Institut GmbH - Rechtliche Informationen",
            },
            {
                name: "twitter:image:alt",
                content: "Impressum Systemica Institut GmbH - Rechtliche Informationen",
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
                name: "regulatory:authority",
                content: "Regierungspräsidium Stuttgart",
            },
            {
                name: "professional:chamber",
                content: "Landespsychotherapeutenkammer Baden-Württemberg",
            },
        ],
        alternates: {
            canonical: canonical,
        },
        other: {
            "legal-document-type": "Impressum",
            "business-registration": "HRB 739461",
            "regulatory-status": "State Approved",
            "professional-accreditation": "Licensed Healthcare Provider",
        },
    };
});

const Impressum = () => {
    return (
        <div className="bg-[#fff] md:-mt-20 md:pt-20">
            <div className="mx-auto mt-5 w-screen max-w-6xl px-4 pt-2">
                <div className="mb-6 mt-4 max-w-xl md:-mb-2 md:mt-0">
                    <Heading text={"Impressum"} size="text-3xl" mdSize="md:text-5xl md:leading-[4rem]" />
                </div>
            </div>

            <div className="[&_h2]:mb-1 md:[&_h2]:mb-3 md:[&_h2]:pt-3 md:[&_h2]:leading-7 lg:[&_h2]:mb-3">
                <SectionComponentSwitch gridSectionsData={gridSectionsData} />
            </div>
        </div>
    );
};

export default Impressum;
