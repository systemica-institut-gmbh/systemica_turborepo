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
    const title = "Psychotherapie Karlsruhe - Systemische Institutsambulanz | Systemica";
    const description =
        "Psychotherapie Karlsruhe: Systemisch fundierte Institutsambulanz, ermächtigt durch kassenärztliche Vereinigung gemäß SGB V § 117. Behandlung von Depression, Angst, Trauma und weiteren psychischen Belastungen. Alle Krankenkassen anerkannt.";
    const canonical = `${seoConfig.siteUrl}/psychotherapie-karlsruhe`;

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
                    "Psychotherapy",
                    "Systemische Psychotherapie",
                    "Mental Health",
                    "Clinical Psychology",
                    "Institutsambulanz",
                ],
                address: karlsruheLocation?.address,
                telephone: karlsruheLocation?.telephone,
                paymentAccepted: [
                    "Insurance",
                    "Gesetzliche Krankenversicherung",
                    "Private Krankenversicherung",
                    "Selbstzahler",
                ],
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
                    name: "Psychotherapie Services Karlsruhe",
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
                                description: "Systemische Behandlung depressiver und gedrückter Stimmung",
                                medicalSpecialty: "Psychotherapy",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Angst- und Panikbehandlung",
                                description: "Therapie von Ängsten, Panikattacken und wiederkehrenden Sorgen",
                                medicalSpecialty: "Psychotherapy",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Traumatherapie",
                                description: "Umgang und Integration erlebter Traumata in Gegenwart und Vergangenheit",
                                medicalSpecialty: "Psychotherapy",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Burnout und Erschöpfungsbehandlung",
                                description: "Behandlung von Erschöpfung und Burnout-Symptomatik",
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
                        description: "Behandlung depressiver und gedrückter Stimmung",
                    },
                    {
                        "@type": "MedicalCondition",
                        name: "Angststörungen",
                        description: "Therapie von Ängsten, Panikattacken und wiederkehrenden Sorgen",
                    },
                    {
                        "@type": "MedicalCondition",
                        name: "Traumafolgestörungen",
                        description: "Umgang und Integration erlebter Traumata",
                    },
                    {
                        "@type": "MedicalCondition",
                        name: "Trauerbewältigung",
                        description: "Unterstützung bei Trauer und Trauerbewältigung",
                    },
                    {
                        "@type": "MedicalCondition",
                        name: "Essstörungen",
                        description: "Behandlung von bulimischem oder anorektischem Essverhalten",
                    },
                    {
                        "@type": "MedicalCondition",
                        name: "Abhängigkeitserkrankungen",
                        description: "Behandlung abhängigen Erlebens und Verhaltens, Suchtbewältigung",
                    },
                    {
                        "@type": "MedicalCondition",
                        name: "Zwangsstörungen",
                        description: "Therapie von Zwangserleben in Form von Gedanken und Verhalten",
                    },
                    {
                        "@type": "MedicalCondition",
                        name: "Burnout-Syndrom",
                        description: "Behandlung von Erschöpfung und Burnout-Symptomatik",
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
                        name: "Psychotherapie Karlsruhe",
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
                        name: "Ist die Ambulanz für Psychotherapie in Karlsruhe kassenärztlich anerkannt?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Ja, unsere systemisch fundierte Institutsambulanz in Karlsruhe ist durch die kassenärztliche Vereinigung gemäß SGB V § 117 zur Abrechnung mit allen gesetzlichen Krankenkassen ermächtigt. Privat versicherte Patienten können ebenfalls behandelt werden.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Bei welchen Beschwerden kann die Ambulanz für Psychotherapie Karlsruhe helfen?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Wir behandeln alle psychisch motivierten Schwierigkeiten, einschließlich depressiver Stimmung, Ängste und Panikattacken, Traumata, Erschöpfung und Burnout, Essstörungen, Abhängigkeitserkrankungen, Zwangsstörungen und Interaktionsschwierigkeiten.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Was ist systemisch fundierte Psychotherapie?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Systemische Psychotherapie ist ein ressourcen- und lösungsorientiertes Verfahren, das andere Sichtweisen auf Probleme ermöglicht und darauf abzielt, Erlebens- und Handlungsspielräume zu erweitern und zu flexibilisieren.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Wie erfolgt die Aufnahme in der Ambulanz für Psychotherapie Karlsruhe?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Sie können sowohl online als auch telefonisch die Aufnahme beantragen. Nach einer 2-stündigen Testung von zuhause aus werden Sie auf die Warteliste aufgenommen. Es folgen probatorische Sitzungen zur Diagnostik und zum Beziehungsaufbau.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Können Angehörige in die Therapie einbezogen werden?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Ja, im Rahmen des Mehrpersonensettings können bedeutungsvolle andere in die systemische Therapie miteinbezogen werden, um Interaktions- und Kommunikationsmuster zu einer positiven Veränderung anzuregen.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Welche Selbstzahlerleistungen werden angeboten?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Wir bieten systemische Beratung und Therapie für Paare und Familien als Selbstzahlerleistungen an, zusätzlich zu den kassenfinanzierten Einzel- und Gruppenpsychotherapien.",
                        },
                    },
                ],
            },
            {
                "@context": "https://schema.org",
                "@type": "LocalBusiness",
                "@id": `${canonical}#local-business`,
                name: `Systemica Ambulanz Karlsruhe - Psychotherapie`,
                description: `Systemisch fundierte Institutsambulanz für Psychotherapie in Karlsruhe`,
                address: karlsruheLocation?.address,
                telephone: karlsruheLocation?.telephone,
                url: canonical,
                priceRange: "€€",
                openingHours: "Mo-Fr 08:00-18:00",
                areaServed: "Karlsruhe",
                hasMap: `https://maps.google.com/?q=${encodeURIComponent(
                    `${karlsruheLocation?.address.streetAddress}, ${karlsruheLocation?.address.postalCode} ${karlsruheLocation?.address.addressLocality}`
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
                areaServed: "Karlsruhe",
                availableChannel: {
                    "@type": "ServiceChannel",
                    serviceLocation: karlsruheLocation?.address,
                    servicePhone: karlsruheLocation?.telephone,
                },
            },
        ],
        additionalMetaTags: [
            {
                name: "keywords",
                content: [
                    "Psychotherapie Karlsruhe",
                    "Systemische Psychotherapie",
                    "Institutsambulanz",
                    "SGB V § 117",
                    "Kassenärztlich ermächtigt",
                    "Systemisch fundiert",
                    "Depression Behandlung",
                    "Angst Therapie",
                    "Trauma Behandlung",
                    "Paartherapie",
                    "Familientherapie",
                    "Gruppenpsychotherapie",
                    "Burnout Behandlung",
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
                content: ["Psychotherapie", "Karlsruhe", "Systemische Therapie", "Institutsambulanz", "SGB V"].join(
                    ", "
                ),
            },
        ],
    };
});

const PsychotherapieKarlsruhe = () => {
    return (
        <div className="bg-[#fff]">
            <MainSection section={heroSection} index={0} customClass="mb-16 md:mb-10" />

            <SectionComponentSwitch gridSectionsData={gridSectionsData} />

            <MainBlueSection section={blueSectionData} />

            <SectionComponentSwitch gridSectionsData={gridSectionsData2} />

            <div className="mt-10 md:mt-0">
                <SectionFooter {...sectionFooterData} />
            </div>
        </div>
    );
};

export default PsychotherapieKarlsruhe;
