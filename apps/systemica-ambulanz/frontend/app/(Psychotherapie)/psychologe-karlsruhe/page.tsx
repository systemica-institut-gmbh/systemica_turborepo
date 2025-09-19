import { generateMetadataFactory } from "@rrfo/seo/nextjs";
import { seoConfig } from "@/utils/seo";
import type { Metadata } from "next";

import MainSection from "@/components/custom/MainSection";
import { blueSectionData, gridSectionsData, gridSectionsData2, heroSection, sectionFooterData } from "./data";
import SectionFooter from "@/components/custom/SectionFooter";
import MainBlueSection from "@/components/custom/MainBlueSection";
import SectionComponentSwitch from "@/components/custom/SectionComponentSwitch";

// Create the metadata generator using the factory
export const generateMetadata: (
    props: {
        params: { [key: string]: string | string[] };
        searchParams: { [key: string]: string | string[] | undefined };
    },
    parent: any
) => Promise<Metadata> = generateMetadataFactory(async ({ params, searchParams }) => {
    const title = "Psychologe Karlsruhe - Systemische Psychotherapie | Systemica Ambulanz";
    const description =
        "Psychologe Karlsruhe: Professionelle systemische Psychotherapie in unserer Ambulanz. Behandlung von Depressionen, Ängsten, Traumata und weiteren psychischen Belastungen. Gesetzlich und privat versicherte Patienten willkommen.";
    const canonical = `${seoConfig.siteUrl}/psychologe-karlsruhe`;

    // Get Karlsruhe location info
    const karlsruheLocation = seoConfig.businessInfo.locations.find((loc) => loc.name.toLowerCase() === "karlsruhe");

    return {
        title,
        description,
        canonical,
        openGraph: {
            title,
            description,
            type: "website",
            url: canonical,
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
        },
        structuredData: [
            {
                "@context": "https://schema.org",
                "@type": "MedicalBusiness",
                "@id": `${canonical}#medical-business`,
                name: `${seoConfig.businessInfo.name} - Karlsruhe`,
                description: description,
                url: canonical,
                medicalSpecialty: [
                    "Psychology",
                    "Psychotherapy",
                    "Systemische Therapie",
                    "Mental Health",
                    "Clinical Psychology",
                ],
                address: karlsruheLocation?.address,
                telephone: karlsruheLocation?.telephone,
                paymentAccepted: ["Insurance", "Gesetzliche Krankenversicherung", "Private Krankenversicherung"],
                geo: {
                    "@type": "GeoCoordinates",
                    latitude: "49.0069",
                    longitude: "8.4037",
                },
                areaServed: {
                    "@type": "City",
                    name: "Karlsruhe",
                    addressRegion: "Baden-Württemberg",
                    addressCountry: "DE",
                },
                hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Psychologie Services Karlsruhe",
                    itemListElement: [
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Systemische Einzeltherapie",
                                description: "Individuelle systemische Psychotherapie für Erwachsene",
                                medicalSpecialty: "Psychology",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Systemische Gruppentherapie",
                                description: "Gruppenbasierte systemische Psychotherapie",
                                medicalSpecialty: "Psychology",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Behandlung von Depressionen",
                                description: "Spezialisierte Behandlung depressiver und manischer Verstimmungen",
                                medicalSpecialty: "Psychology",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Angst- und Panikbehandlung",
                                description: "Professionelle Behandlung von Ängsten, Sorgen und Panikattacken",
                                medicalSpecialty: "Psychology",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Traumatherapie",
                                description: "PTBS-Behandlung und Bewältigung von erlittenen Traumata",
                                medicalSpecialty: "Psychology",
                            },
                        },
                    ],
                },
                openingHoursSpecification: {
                    "@type": "OpeningHoursSpecification",
                    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                    opens: "08:00",
                    closes: "18:00",
                },
            },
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
                        name: "Depression",
                        description: "Behandlung von depressiven Verstimmungen und manischen Episoden",
                    },
                    {
                        "@type": "MedicalCondition",
                        name: "Angststörungen",
                        description: "Therapie von Ängsten, Sorgen und Panikattacken",
                    },
                    {
                        "@type": "MedicalCondition",
                        name: "Posttraumatische Belastungsstörung",
                        description: "PTBS-Behandlung und Traumabewältigung",
                    },
                    {
                        "@type": "MedicalCondition",
                        name: "Essstörungen",
                        description: "Behandlung von Anorexie, Bulimie und anderen Essstörungen",
                    },
                ],
                mainEntity: {
                    "@type": "MedicalBusiness",
                    "@id": `${canonical}#medical-business`,
                },
            },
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
                        name: "Psychotherapie",
                        item: `${seoConfig.siteUrl}/psychotherapie`,
                    },
                    {
                        "@type": "ListItem",
                        position: 3,
                        name: "Psychologe Karlsruhe",
                        item: canonical,
                    },
                ],
            },
            {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: [
                    {
                        "@type": "Question",
                        name: "Bei welchen Beschwerden kann ein Psychologe in Karlsruhe helfen?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Psychotherapie kann bei allen psychischen Störungen mit Krankheitswert helfen, einschließlich depressiver Verstimmungen, Ängsten, Traumata, Essstörungen, Abhängigkeitserkrankungen, Zwangsstörungen und Persönlichkeitsstörungen.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Was ist systemisch-integrative Therapie?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Systemische Psychotherapie ist ein ressourcen- und lösungsorientiertes Verfahren, das andere Sichtweisen auf Schwierigkeiten erlaubt und darauf abzielt, Erlebens- und Verhaltensmuster zu erweitern und zu flexibilisieren.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Wie erfolgt die Patientenaufnahme in Karlsruhe?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Sie können sowohl online als auch telefonisch die Patientenaufnahme beantragen. Nach einer Übergangsdiagnostik werden Sie auf die Warteliste aufgenommen und erhalten zeitnah einen Termin für probatorische Sitzungen.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Werden die Kosten von der Krankenkasse übernommen?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Ja, wir bieten gesetzlich und privat krankenversicherten Patienten hochwirksame Psychotherapie an. Nach den probatorischen Sitzungen stellen wir einen Antrag auf Kostenübernahme bei Ihrer Krankenkasse.",
                        },
                    },
                ],
            },
            {
                "@context": "https://schema.org",
                "@type": "LocalBusiness",
                "@id": `${canonical}#local-business`,
                name: `Systemica Ambulanz Karlsruhe`,
                description: `Psychotherapeutische Ambulanz für systemische Therapie in Karlsruhe`,
                address: karlsruheLocation?.address,
                telephone: karlsruheLocation?.telephone,
                url: canonical,
                priceRange: "€€",
                openingHours: "Mo-Fr 08:00-18:00",
                areaServed: "Karlsruhe",
                hasMap: `https://maps.google.com/?q=${encodeURIComponent(
                    `${karlsruheLocation?.address.streetAddress}, ${karlsruheLocation?.address.postalCode} ${karlsruheLocation?.address.addressLocality}`
                )}`,
            },
        ],
        additionalMetaTags: [
            {
                name: "keywords",
                content: [
                    "Psychologe Karlsruhe",
                    "Psychotherapie Karlsruhe",
                    "Systemische Therapie",
                    "Depression Behandlung",
                    "Angst Therapie",
                    "Trauma Behandlung",
                    "Psychologische Beratung",
                    "Ambulante Psychotherapie",
                    "Systemica Ambulanz",
                    "Ettlingerstraße 59",
                    "Baden-Württemberg",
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
                content: "Karlsruhe",
            },
            {
                name: "geo.position",
                content: "49.0069;8.4037",
            },
            {
                name: "ICBM",
                content: "49.0069, 8.4037",
            },
            {
                property: "article:section",
                content: "Psychotherapie",
            },
            {
                property: "article:tag",
                content: ["Psychologe", "Karlsruhe", "Systemische Therapie", "Ambulante Behandlung"].join(", "),
            },
        ],
    };
});

const PsychologeKarlsruhe = () => {
    return (
        <div className="bg-[#fff]">
            <MainSection section={heroSection} index={0} customClass="mb-16 md:mb-10" />

            <SectionComponentSwitch gridSectionsData={gridSectionsData} />

            <div className="-mt-6 md:-mt-14">
                <MainBlueSection section={blueSectionData} />
            </div>

            <SectionComponentSwitch gridSectionsData={gridSectionsData2} />

            <div className="mt-10 md:mt-0">
                <SectionFooter {...sectionFooterData} />
            </div>
        </div>
    );
};

export default PsychologeKarlsruhe;
