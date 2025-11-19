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
    const title = "Psychotherapie Ulm - Systemische Institutsambulanz | Systemica";
    const description =
        "Psychotherapie Ulm: Systemisch fundierte Institutsambulanz, anerkannt durch kassenärztliche Vereinigung zur Abrechnung mit allen gesetzlichen Krankenkassen. Behandlung von Depression, Angst, Trauma, Burnout und weiteren psychischen Belastungen.";
    const canonical = `${seoConfig.siteUrl}/psychotherapie-ulm`;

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
                    "Psychotherapy",
                    "Systemische Psychotherapie",
                    "Mental Health",
                    "Clinical Psychology",
                    "Institutsambulanz",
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
                    latitude: "48.3974",
                    longitude: "9.9934",
                },
                areaServed: {
                    "@type": "City",
                    name: "Ulm",
                    addressRegion: "Baden-Württemberg",
                    addressCountry: "DE",
                },
                hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Psychotherapie Services Ulm",
                    itemListElement: [
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Systemische Einzelpsychotherapie",
                                description:
                                    "Systemisch fundierte Einzeltherapie anerkannt durch kassenärztliche Vereinigung",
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
                                description: "Systemische Behandlung von Depressionen",
                                medicalSpecialty: "Psychotherapy",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Angst- und Panikbehandlung",
                                description: "Therapie von Ängsten, Sorgen und wiederkehrenden Panikattacken",
                                medicalSpecialty: "Psychotherapy",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Traumatherapie und PTBS-Behandlung",
                                description: "Behandlung von Trauma und Traumabewältigung, PTBS",
                                medicalSpecialty: "Psychotherapy",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Burnout und Erschöpfungsbehandlung",
                                description: "Behandlung von Erschöpfungs- oder Burnoutsyndrom",
                                medicalSpecialty: "Psychotherapy",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Essstörungsbehandlung",
                                description: "Therapie von anorektischem oder bulimischem Essverhalten",
                                medicalSpecialty: "Psychotherapy",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Suchttherapie",
                                description: "Behandlung von Sucht- und Abhängigkeitserkrankungen",
                                medicalSpecialty: "Psychotherapy",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Zwangsstörungsbehandlung",
                                description: "Therapie von Zwangsstörungen, Zwangsgedanken und Zwangshandlungen",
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
                    description: "Anerkennung zur Abrechnung mit allen gesetzlichen Krankenkassen",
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
                        description: "Behandlung von Depressionen",
                    },
                    {
                        "@type": "MedicalCondition",
                        name: "Trauerbewältigung",
                        description: "Unterstützung bei Trauer und verzögerter Trauerbewältigung",
                    },
                    {
                        "@type": "MedicalCondition",
                        name: "Angststörungen",
                        description: "Therapie von Ängsten, Sorgen und wiederkehrenden Panikattacken",
                    },
                    {
                        "@type": "MedicalCondition",
                        name: "Burnout-Syndrom",
                        description: "Behandlung von Erschöpfungs- oder Burnoutsyndrom",
                    },
                    {
                        "@type": "MedicalCondition",
                        name: "Essstörungen",
                        description: "Behandlung von anorektischem oder bulimischem Essverhalten",
                    },
                    {
                        "@type": "MedicalCondition",
                        name: "Suchterkrankungen",
                        description: "Behandlung von Sucht- und Abhängigkeitserkrankungen",
                    },
                    {
                        "@type": "MedicalCondition",
                        name: "Posttraumatische Belastungsstörung",
                        description: "Behandlung von Trauma und Traumabewältigung, PTBS",
                    },
                    {
                        "@type": "MedicalCondition",
                        name: "Zwangsstörungen",
                        description: "Therapie von Zwangsstörungen, Zwangsgedanken und Zwangshandlungen",
                    },
                    {
                        "@type": "MedicalCondition",
                        name: "Schlafstörungen",
                        description: "Behandlung von Schlafstörungen und -problemen",
                    },
                    {
                        "@type": "MedicalCondition",
                        name: "Sexuelle Funktionsstörungen",
                        description: "Therapie sexueller Funktionsstörungen",
                    },
                    {
                        "@type": "MedicalCondition",
                        name: "Persönlichkeitsstörungen",
                        description: "Behandlung von Persönlichkeitsproblematiken und -störungen",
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
                        name: "Psychotherapie Ulm",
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
                        name: "Ist die Ambulanz für Psychotherapie in Ulm kassenärztlich anerkannt?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Ja, unsere systemisch fundierte Institutsambulanz in Ulm ist durch die kassenärztliche Vereinigung zur Abrechnung mit allen gesetzlichen Krankenkassen anerkannt. Privat versicherte Patient:innen können unsere Leistungen ebenfalls in Anspruch nehmen.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Bei welchen Beschwerden kann die Ambulanz für Psychotherapie Ulm helfen?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Wir behandeln Depressionen, Trauer und Trauerbewältigung, Ängste und Panikattacken, Burnout, Essstörungen, Sucht- und Abhängigkeitserkrankungen, Trauma und PTBS, Zwangsstörungen, Schlafstörungen, sexuelle Funktionsstörungen und Persönlichkeitsstörungen.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Was ist systemisch fundierte Psychotherapie?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Systemische Psychotherapie ist ein ressourcen- und lösungsorientiertes psychotherapeutisches Verfahren, das andere Sichtweisen auf Schwierigkeiten ermöglicht und Erlebens- und Handlungsspielräume erweitert und dynamisiert.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Wie erfolgt die Aufnahme in der Ambulanz für Psychotherapie Ulm?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Sie können sowohl online als auch telefonisch die Aufnahme beantragen. Nach einer ausführlichen digitalen Eingangsdiagnostik (ca. 2 Stunden von Zuhause) werden Sie auf die Warteliste aufgenommen. Es folgen probatorische Sitzungen zur weiterführenden Diagnostik.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Können Angehörige in die Therapie einbezogen werden?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Ja, im Rahmen des Mehrpersonensettings können Angehörige oder andere Sozialpartner:innen miteinbezogen werden, um Interaktions- und Kommunikationsmuster positiv zu verändern.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Welche Selbstzahlerleistungen werden angeboten?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Wir bieten systemische Beratung und Therapie für Paare und Familien auf Selbstzahlerbasis an, zusätzlich zu den kassenfinanzierten Einzel- und Gruppenpsychotherapien.",
                        },
                    },
                ],
            },
            {
                "@context": "https://schema.org",
                "@type": "LocalBusiness",
                "@id": `${canonical}#local-business`,
                name: `Systemica Ambulanz Ulm - Psychotherapie`,
                description: `Systemisch fundierte Institutsambulanz für Psychotherapie in Ulm`,
                address: ulmLocation?.address,
                telephone: ulmLocation?.telephone,
                url: canonical,
                priceRange: "€€",
                openingHours: "Mo-Fr 08:00-18:00",
                areaServed: "Ulm",
                hasMap: `https://maps.google.com/?q=${encodeURIComponent(
                    `${ulmLocation?.address.streetAddress}, ${ulmLocation?.address.postalCode} ${ulmLocation?.address.addressLocality}`
                )}`,
                accreditation: "Kassenärztliche Vereinigung Baden-Württemberg",
            },
            {
                "@context": "https://schema.org",
                "@type": "GovernmentService",
                "@id": `${canonical}#government-service`,
                name: "Kassenärztlich anerkannte Psychotherapie",
                description: "Systemische Psychotherapie anerkannt durch kassenärztliche Vereinigung",
                provider: {
                    "@type": "MedicalBusiness",
                    "@id": `${canonical}#medical-business`,
                },
                serviceType: "Healthcare",
                areaServed: "Ulm",
                availableChannel: {
                    "@type": "ServiceChannel",
                    serviceLocation: ulmLocation?.address,
                    servicePhone: ulmLocation?.telephone,
                },
            },
        ],
        additionalMetaTags: [
            {
                name: "keywords",
                content: [
                    "Psychotherapie Ulm",
                    "Systemische Psychotherapie",
                    "Institutsambulanz",
                    "Kassenärztlich anerkannt",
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
                    "Suchttherapie",
                    "Zwangsstörung Behandlung",
                    "Einsteinstraße 35",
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
                content: "Ulm",
            },
            {
                name: "geo.position",
                content: "48.3974;9.9934",
            },
            {
                name: "ICBM",
                content: "48.3974, 9.9934",
            },
            {
                property: "article:section",
                content: "Psychotherapie",
            },
            {
                property: "article:tag",
                content: [
                    "Psychotherapie",
                    "Ulm",
                    "Systemische Therapie",
                    "Institutsambulanz",
                    "Kassenärztlich anerkannt",
                ].join(", "),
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
