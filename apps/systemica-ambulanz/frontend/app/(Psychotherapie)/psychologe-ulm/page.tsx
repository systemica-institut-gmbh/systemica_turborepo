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
    const title = "Psychologe Ulm - Kassenärztlich anerkannte systemische Therapie | Systemica Ambulanz";
    const description =
        "Psychologe Ulm: Kassenärztlich anerkannte systemische Psychotherapie als Kassenleistung. Behandlung von psychischen Störungen in unserer barrierefreien Ambulanz. Gesetzlich und privat versicherte Patienten willkommen.";
    const canonical = `${seoConfig.siteUrl}/psychologe-ulm`;

    // Get Ulm location info
    const ulmLocation = seoConfig.businessInfo.locations.find((loc) => loc.name.toLowerCase() === "ulm");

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
                name: `${seoConfig.businessInfo.name} - Ulm`,
                description: description,
                url: canonical,
                medicalSpecialty: [
                    "Psychology",
                    "Psychotherapy",
                    "Systemische Therapie",
                    "Mental Health",
                    "Clinical Psychology",
                ],
                address: ulmLocation?.address,
                telephone: ulmLocation?.telephone,
                paymentAccepted: [
                    "Insurance",
                    "Gesetzliche Krankenversicherung",
                    "Private Krankenversicherung",
                    "Selbstzahler",
                ],
                geo: {
                    "@type": "GeoCoordinates",
                    latitude: "48.3984",
                    longitude: "9.9916",
                },
                areaServed: {
                    "@type": "City",
                    name: "Ulm",
                    addressRegion: "Baden-Württemberg",
                    addressCountry: "DE",
                },
                hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Psychologie Services Ulm",
                    itemListElement: [
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Systemische Therapie als Kassenleistung",
                                description:
                                    "Kassenärztlich anerkannte systemische Psychotherapie für gesetzlich Versicherte",
                                medicalSpecialty: "Psychology",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Systemische Einzeltherapie",
                                description: "Individuelle systemische Psychotherapie",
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
                accessibilityFeature: ["Ground floor access", "Wheelchair accessible", "Free parking nearby"],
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
                        name: "Depressive und manische Störungen",
                        description: "Behandlung von depressiven Verstimmungen und manischen Episoden",
                    },
                    {
                        "@type": "MedicalCondition",
                        name: "Angst- und Panikstörungen",
                        description: "Therapie von Ängsten und Panikattacken",
                    },
                    {
                        "@type": "MedicalCondition",
                        name: "Traumastörungen",
                        description: "PTBS-Behandlung und Traumareaktionen",
                    },
                    {
                        "@type": "MedicalCondition",
                        name: "Trauerbewältigungsstörungen",
                        description: "Behandlung von Anpassungsstörungen und Trauerprozessen",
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
                    {
                        "@type": "MedicalCondition",
                        name: "Chronisches Erschöpfungssyndrom",
                        description: "Behandlung von chronischer Erschöpfung und Burnout",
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
                        name: "Psychologe Ulm",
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
                        name: "Ist systemische Therapie in Ulm eine Kassenleistung?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Ja, in unserer kassenärztlich anerkannten Ambulanz bieten wir gesetzlich versicherten Patienten systemische Therapie als Kassenleistung an. Privat versicherte Patienten sollten die Kostenübernahme vor Beginn mit ihrer Versicherung prüfen.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Bei welchen psychischen Störungen kann ein Psychologe in Ulm helfen?",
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
                        name: "Wie erfolgt die Patientenaufnahme in Ulm?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Sie können sowohl online als auch telefonisch die Patientenaufnahme beantragen. Nach einer zweistündigen Eingangsdiagnostik werden Sie auf die Warteliste aufgenommen und erhalten zeitnah einen Termin für probatorische Sitzungen.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Ist die Ambulanz in Ulm barrierefrei zugänglich?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Ja, unsere Ambulanz in Ulm befindet sich ebenerdig in der Einsteinstraße 35 und kann daher auch von gehmobil eingeschränkten Patienten gut erreicht werden. Kostenfreie Parkmöglichkeiten sind in der unmittelbaren Umgebung verfügbar.",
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
                name: `Systemica Ambulanz Ulm`,
                description: `Kassenärztlich anerkannte Ambulanz für systemische Psychotherapie in Ulm`,
                address: ulmLocation?.address,
                telephone: ulmLocation?.telephone,
                url: canonical,
                priceRange: "€€",
                openingHours: "Mo-Fr 08:00-18:00",
                areaServed: "Ulm",
                hasMap: `https://maps.google.com/?q=${encodeURIComponent(
                    `${ulmLocation?.address.streetAddress}, ${ulmLocation?.address.postalCode} ${ulmLocation?.address.addressLocality}`
                )}`,
                accessibilityFeature: "Wheelchair accessible, ground floor, free parking",
                smokingAllowed: false,
            },
        ],
        additionalMetaTags: [
            {
                name: "keywords",
                content: [
                    "Psychologe Ulm",
                    "Psychotherapie Ulm",
                    "Systemische Therapie",
                    "Kassenleistung",
                    "Kassenärztlich anerkannt",
                    "Depression Behandlung",
                    "Angst Therapie",
                    "Trauma Behandlung",
                    "Paarberatung",
                    "Familientherapie",
                    "Ambulante Psychotherapie",
                    "Systemica Ambulanz",
                    "Einsteinstraße 35",
                    "Baden-Württemberg",
                    "Barrierefrei",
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
                content: "Ulm",
            },
            {
                name: "geo.position",
                content: "48.3984;9.9916",
            },
            {
                name: "ICBM",
                content: "48.3984, 9.9916",
            },
            {
                property: "article:section",
                content: "Psychotherapie",
            },
            {
                property: "article:tag",
                content: ["Psychologe", "Ulm", "Systemische Therapie", "Kassenleistung", "Barrierefrei"].join(", "),
            },
        ],
    };
});

const PsychologeUlm = () => {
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

export default PsychologeUlm;
