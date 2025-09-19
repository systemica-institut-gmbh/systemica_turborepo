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
    const title = "Psychologe Stuttgart - Systemische Psychotherapie | Systemica Ambulanz";
    const description =
        "Psychologe Stuttgart: Kassenärztlich anerkannte systemische Psychotherapie in unserer Ambulanz. Behandlung von Depressionen, Ängsten, Traumata und anderen psychischen Störungen. Gesetzlich und privat versicherte Patienten.";
    const canonical = `${seoConfig.siteUrl}/psychologe-stuttgart`;

    // Get Stuttgart location info
    const stuttgartLocation = seoConfig.businessInfo.locations.find((loc) => loc.name.toLowerCase() === "stuttgart");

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
                name: `${seoConfig.businessInfo.name} - Stuttgart`,
                description: description,
                url: canonical,
                medicalSpecialty: [
                    "Psychology",
                    "Psychotherapy",
                    "Systemische Therapie",
                    "Mental Health",
                    "Clinical Psychology",
                ],
                address: stuttgartLocation?.address,
                telephone: stuttgartLocation?.telephone,
                paymentAccepted: [
                    "Insurance",
                    "Gesetzliche Krankenversicherung",
                    "Private Krankenversicherung",
                    "Selbstzahler",
                ],
                geo: {
                    "@type": "GeoCoordinates",
                    latitude: "48.7758",
                    longitude: "9.1829",
                },
                areaServed: {
                    "@type": "City",
                    name: "Stuttgart",
                    addressRegion: "Baden-Württemberg",
                    addressCountry: "DE",
                },
                hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Psychologie Services Stuttgart",
                    itemListElement: [
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Systemische Einzeltherapie",
                                description: "Individuelle systemische Psychotherapie als Kassenleistung",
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
                                name: "Familien- und Paarberatung",
                                description: "Systemische Beratung für Paare und Familien als Selbstzahlerleistung",
                                medicalSpecialty: "Psychology",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Behandlung depressiver Störungen",
                                description: "Spezialisierte Behandlung depressiver und manischer Störungen",
                                medicalSpecialty: "Psychology",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Angst- und Paniktherapie",
                                description: "Professionelle Behandlung von Angst- und Panikstörungen",
                                medicalSpecialty: "Psychology",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Traumatherapie",
                                description: "PTBS-Behandlung und Bewältigung von Traumastörungen",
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
                isAcceptingNewPatients: true,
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
                        name: "Depressive Störungen",
                        description: "Behandlung von depressiven und manischen Störungen",
                    },
                    {
                        "@type": "MedicalCondition",
                        name: "Angst- und Panikstörungen",
                        description: "Therapie von Angststörungen und Panikattacken",
                    },
                    {
                        "@type": "MedicalCondition",
                        name: "Traumastörungen",
                        description: "PTBS-Behandlung und Traumareaktionen",
                    },
                    {
                        "@type": "MedicalCondition",
                        name: "Essstörungen",
                        description: "Behandlung von Anorexie und Bulimie",
                    },
                    {
                        "@type": "MedicalCondition",
                        name: "Abhängigkeitsstörungen",
                        description: "Therapie von Suchterkrankungen",
                    },
                    {
                        "@type": "MedicalCondition",
                        name: "Zwangsstörungen",
                        description: "Behandlung von Zwangsgedanken und Zwangshandlungen",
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
                        name: "Psychologe Stuttgart",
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
                        name: "Bei welchen psychischen Störungen kann ein Psychologe in Stuttgart helfen?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Psychotherapie kann bei allen psychischen Störungen mit Krankheitswert helfen, einschließlich depressiver und manischer Störungen, Angst- und Panikstörungen, Traumastörungen, Essstörungen, Abhängigkeitsstörungen, Zwangsstörungen und Persönlichkeitsstörungen.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Was ist systemisch-integrative Therapie?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Systemische Therapie ist ein ressourcen- und lösungsorientiertes Psychotherapieverfahren, das andere Sichtweisen auf Schwierigkeiten erlaubt und darauf abzielt, Erlebens- und Handlungsspielräume zu erweitern.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Wie erfolgt die Patientenaufnahme in Stuttgart?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Sie können sowohl online als auch telefonisch die Patientenaufnahme beantragen. Nach einer zweistündigen Eingangsdiagnostik werden Sie auf die Warteliste aufgenommen und erhalten zeitnah einen Termin für probatorische Sitzungen.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Werden die Kosten von der Krankenkasse übernommen?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Ja, wir bieten gesetzlich versicherten Patienten systemische Therapie als Kassenleistung an. Privat versicherte Patienten sollten die Kostenübernahme vor Beginn mit ihrer Versicherung prüfen.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Können Angehörige in die Behandlung einbezogen werden?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Ja, im Rahmen des Mehrpersonensettings können Angehörige oder andere wichtige Bezugspersonen in die systemische Behandlung miteinbezogen werden, um positive Veränderungen zu fördern.",
                        },
                    },
                ],
            },
            {
                "@context": "https://schema.org",
                "@type": "LocalBusiness",
                "@id": `${canonical}#local-business`,
                name: `Systemica Ambulanz Stuttgart`,
                description: `Kassenärztlich anerkannte Ambulanz für systemische Psychotherapie in Stuttgart`,
                address: stuttgartLocation?.address,
                telephone: stuttgartLocation?.telephone,
                url: canonical,
                priceRange: "€€",
                openingHours: "Mo-Fr 08:00-18:00",
                areaServed: "Stuttgart",
                hasMap: `https://maps.google.com/?q=${encodeURIComponent(
                    `${stuttgartLocation?.address.streetAddress}, ${stuttgartLocation?.address.postalCode} ${stuttgartLocation?.address.addressLocality}`
                )}`,
                accessibilityFeature: "Ground floor access with steps",
            },
        ],
        additionalMetaTags: [
            {
                name: "keywords",
                content: [
                    "Psychologe Stuttgart",
                    "Psychotherapie Stuttgart",
                    "Systemische Therapie",
                    "Kassenleistung",
                    "Depression Behandlung",
                    "Angst Therapie",
                    "Trauma Behandlung",
                    "Paarberatung",
                    "Familientherapie",
                    "Ambulante Psychotherapie",
                    "Systemica Ambulanz",
                    "Martin-Luther-Straße 22",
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
                content: "Stuttgart",
            },
            {
                name: "geo.position",
                content: "48.7758;9.1829",
            },
            {
                name: "ICBM",
                content: "48.7758, 9.1829",
            },
            {
                property: "article:section",
                content: "Psychotherapie",
            },
            {
                property: "article:tag",
                content: ["Psychologe", "Stuttgart", "Systemische Therapie", "Kassenleistung"].join(", "),
            },
        ],
    };
});

const PsychotherapieUlm = () => {
    return (
        <div className="bg-[#fff]">
            <MainSection section={heroSection} wide={2} index={0} customClass="mb-16 md:mb-10" />

            <SectionComponentSwitch gridSectionsData={gridSectionsData} />

            <MainBlueSection section={blueSectionData} customClass="md:-mt-20" />

            <SectionComponentSwitch gridSectionsData={gridSectionsData2} />

            <div className="mt-10 md:mt-0">
                <SectionFooter {...sectionFooterData} />
            </div>
        </div>
    );
};

export default PsychotherapieUlm;
