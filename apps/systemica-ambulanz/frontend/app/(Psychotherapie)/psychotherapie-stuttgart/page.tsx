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
    const title = "Psychotherapie Stuttgart - Systemische Institutsambulanz | Systemica";
    const description =
        "Psychotherapie Stuttgart: Systemisch fundierte Institutsambulanz, ermächtigt durch kassenärztliche Vereinigung gemäß SGB V § 117. Behandlung von Depression, Angst, Trauma und weiteren psychischen Belastungen. Alle Krankenkassen anerkannt.";
    const canonical = `${seoConfig.siteUrl}/psychotherapie-stuttgart`;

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
                    "Psychotherapy",
                    "Systemische Psychotherapie",
                    "Mental Health",
                    "Clinical Psychology",
                    "Institutsambulanz",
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
                    name: "Psychotherapie Services Stuttgart",
                    itemListElement: [
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Systemische Einzelpsychotherapie",
                                description: "Systemisch fundierte Einzeltherapie nach SGB V § 117",
                                medicalSpecialty: "Psychotherapy",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Systemische Gruppenpsychotherapie",
                                description: "Gruppenbasierte systemische Psychotherapie",
                                medicalSpecialty: "Psychotherapy",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Paartherapie und Familientherapie",
                                description:
                                    "Systemische Beratung und Therapie für Paare und Familien als Selbstzahlerleistung",
                                medicalSpecialty: "Psychotherapy",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Depressionsbehandlung",
                                description: "Systemische Behandlung depressiver Verstimmungen und Depressionen",
                                medicalSpecialty: "Psychotherapy",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Angst- und Panikbehandlung",
                                description: "Therapie von Angststörungen, wiederkehrenden Sorgen und Panikattacken",
                                medicalSpecialty: "Psychotherapy",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Traumatherapie",
                                description: "Behandlung posttraumatischer Belastungsstörungen und Traumaverarbeitung",
                                medicalSpecialty: "Psychotherapy",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Burnout und Erschöpfungsbehandlung",
                                description: "Behandlung von Erschöpfungssyndrom und Burnout-Symptomatik",
                                medicalSpecialty: "Psychotherapy",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Essstörungsbehandlung",
                                description: "Therapie von Anorexie, Bulimie und anderen Essstörungen",
                                medicalSpecialty: "Psychotherapy",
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
                accreditation: {
                    "@type": "Accreditation",
                    name: "Kassenärztliche Vereinigung Baden-Württemberg",
                    description: "Ermächtigung gemäß SGB V § 117 zur Abrechnung mit allen gesetzlichen Krankenkassen",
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
                        description: "Behandlung depressiver Verstimmungen und Depressionen",
                    },
                    {
                        "@type": "MedicalCondition",
                        name: "Angststörungen",
                        description: "Therapie von Angststörungen, wiederkehrenden Sorgen und Panikattacken",
                    },
                    {
                        "@type": "MedicalCondition",
                        name: "Posttraumatische Belastungsstörung",
                        description: "Behandlung von PTBS und Traumaverarbeitung",
                    },
                    {
                        "@type": "MedicalCondition",
                        name: "Trauerbewältigung",
                        description: "Unterstützung bei Schwierigkeiten in der Trauerbewältigung",
                    },
                    {
                        "@type": "MedicalCondition",
                        name: "Essstörungen",
                        description: "Behandlung von Anorexie, Bulimie und anderen Essstörungen",
                    },
                    {
                        "@type": "MedicalCondition",
                        name: "Suchterkrankungen",
                        description: "Behandlung von Suchterkrankungen und Abhängigkeiten",
                    },
                    {
                        "@type": "MedicalCondition",
                        name: "Zwangsstörungen",
                        description: "Therapie von Zwangsgedanken und Zwangshandlungen",
                    },
                    {
                        "@type": "MedicalCondition",
                        name: "Burnout-Syndrom",
                        description: "Behandlung von Erschöpfungssyndrom und Burnout",
                    },
                    {
                        "@type": "MedicalCondition",
                        name: "Schlafstörungen",
                        description: "Behandlung von Schlafproblemen und Schlafstörungen",
                    },
                    {
                        "@type": "MedicalCondition",
                        name: "Persönlichkeitsstörungen",
                        description: "Therapie bei Persönlichkeitsproblematiken und Persönlichkeitsstörungen",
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
                        name: "Psychotherapie Stuttgart",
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
                        name: "Ist die Ambulanz für Psychotherapie in Stuttgart kassenärztlich anerkannt?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Ja, unsere systemisch fundierte Institutsambulanz in Stuttgart ist von der Kassenärztlichen Vereinigung zugelassen, sodass alle gesetzlichen Krankenkassen die Kosten übernehmen. Privat versicherte Patient:innen können unser Angebot ebenfalls nutzen.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Bei welchen Beschwerden kann die Ambulanz für Psychotherapie Stuttgart helfen?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Wir behandeln depressive Verstimmungen, Angststörungen, PTBS und Traumaverarbeitung, Erschöpfungssyndrom und Burnout, Essstörungen, Suchterkrankungen, Zwangsstörungen, Schlafstörungen, sexuelle Funktionsstörungen und Persönlichkeitsproblematiken.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Was ist systemisch fundierte Psychotherapie?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Die systemische Psychotherapie ist ein anerkanntes ressourcen- und lösungsorientiertes Psychotherapieverfahren, das dabei hilft, neue Perspektiven und Lösungen für Herausforderungen zu entwickeln und Handlungs- und Erlebensmöglichkeiten zu erweitern.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Wie erfolgt die Aufnahme in der Ambulanz für Psychotherapie Stuttgart?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Sie können sich sowohl online als auch telefonisch als Neupatient:in registrieren. Nach einer ausführlichen digitalen Eingangsdiagnostik (ca. 2 Stunden von zu Hause) werden Sie auf die Warteliste aufgenommen. Es folgen probatorische Sitzungen zur Diagnostik und zum Beziehungsaufbau.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Können Angehörige in die Therapie einbezogen werden?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Ja, in unserer systemisch fundierten Ambulanz kann ein Mehrpersonensetting erfolgen – Angehörige oder wichtige Bezugspersonen können mit in die Behandlung einbezogen werden, um förderliche Kommunikations- und Interaktionsmuster zu stärken.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Welche Selbstzahlerleistungen werden angeboten?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Wir bieten Beratung und Therapie für Paare und Familien auf Selbstzahlerbasis an, zusätzlich zu den kassenfinanzierten systemischen Einzel- und Gruppenpsychotherapien.",
                        },
                    },
                ],
            },
            {
                "@context": "https://schema.org",
                "@type": "LocalBusiness",
                "@id": `${canonical}#local-business`,
                name: `Systemica Ambulanz Stuttgart - Psychotherapie`,
                description: `Systemisch fundierte Institutsambulanz für Psychotherapie in Stuttgart`,
                address: stuttgartLocation?.address,
                telephone: stuttgartLocation?.telephone,
                url: canonical,
                priceRange: "€€",
                openingHours: "Mo-Fr 08:00-18:00",
                areaServed: "Stuttgart",
                hasMap: `https://maps.google.com/?q=${encodeURIComponent(
                    `${stuttgartLocation?.address.streetAddress}, ${stuttgartLocation?.address.postalCode} ${stuttgartLocation?.address.addressLocality}`
                )}`,
                accreditation: "Kassenärztliche Vereinigung Baden-Württemberg (SGB V § 117)",
            },
            {
                "@context": "https://schema.org",
                "@type": "GovernmentService",
                "@id": `${canonical}#government-service`,
                name: "Kassenärztlich ermächtigte Psychotherapie",
                description: "Systemische Psychotherapie ermächtigt gemäß SGB V § 117",
                provider: {
                    "@type": "MedicalBusiness",
                    "@id": `${canonical}#medical-business`,
                },
                serviceType: "Healthcare",
                areaServed: "Stuttgart",
                availableChannel: {
                    "@type": "ServiceChannel",
                    serviceLocation: stuttgartLocation?.address,
                    servicePhone: stuttgartLocation?.telephone,
                },
            },
        ],
        additionalMetaTags: [
            {
                name: "keywords",
                content: [
                    "Psychotherapie Stuttgart",
                    "Systemische Psychotherapie",
                    "Institutsambulanz",
                    "SGB V § 117",
                    "Kassenärztlich ermächtigt",
                    "Systemisch fundiert",
                    "Depression Behandlung",
                    "Angst Therapie",
                    "Trauma Behandlung",
                    "PTBS Behandlung",
                    "Paartherapie",
                    "Familientherapie",
                    "Gruppenpsychotherapie",
                    "Burnout Behandlung",
                    "Essstörung Therapie",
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
                content: ["Psychotherapie", "Stuttgart", "Systemische Therapie", "Institutsambulanz", "SGB V"].join(
                    ", "
                ),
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
