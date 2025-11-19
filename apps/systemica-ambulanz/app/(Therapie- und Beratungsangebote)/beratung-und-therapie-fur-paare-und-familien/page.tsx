import { generateMetadataFactory } from "@rrfo/seo/nextjs";
import { seoConfig } from "@/utils/seo";
import type { Metadata } from "next";

import MainSection from "@/components/custom/MainSection";
import { gridSectionsData, heroSection } from "./data";
import SectionFooter from "@/components/custom/SectionFooter";
import SectionComponentSwitch from "@/components/custom/SectionComponentSwitch";

// SEO Metadata Generation
export const generateMetadata: (
    props: {
        params: { [key: string]: string | string[] };
        searchParams: { [key: string]: string | string[] | undefined };
    },
    parent: any
) => Promise<Metadata> = generateMetadataFactory(async ({ params, searchParams }) => {
    const title = "Paartherapie & Familientherapie | Systemische Beratung | Systemica Ambulanz";
    const description =
        "Systemische Paartherapie und Familientherapie bei Systemica Ambulanz. Lösung konfliktbehafteter Beziehungsmuster, Verbesserung der Kommunikation. Selbstzahlerleistung in Ulm, Stuttgart und Karlsruhe.";
    const canonical = `${seoConfig.siteUrl}/beratung-und-therapie-fur-paare-und-familien`;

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
                name: `${seoConfig.businessInfo.name} - Paartherapie & Familientherapie`,
                description:
                    "Systemische Beratung und Therapie für Paare und Familien zur Lösung konfliktbehafteter Beziehungsmuster",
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
                    "Couples Therapy",
                    "Family Therapy",
                    "Systemic Therapy",
                    "Relationship Counseling",
                    "Communication Therapy",
                ],
                paymentAccepted: ["Selbstzahler", "Private Pay", "Cash Payment", "Bank Transfer"],
                isAcceptingNewPatients: true,
                hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Paartherapie & Familientherapie Services",
                    itemListElement: [
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Systemische Paartherapie",
                                description:
                                    "Beratung und Therapie für Paare zur Auflösung konfliktbehafteter Beziehungsmuster",
                                medicalSpecialty: "Couples Therapy",
                                procedure: [
                                    "Analyse von Kommunikations- und Interaktionsmustern",
                                    "Wiederentdeckung des Paarcharakters",
                                    "Aufbau von Liebe, Intimität und Vertrauen",
                                    "Ergänzende Einzelsitzungen",
                                ],
                            },
                            priceSpecification: {
                                "@type": "PriceSpecification",
                                priceCurrency: "EUR",
                                description: "Selbstzahlerleistung - keine Kostenübernahme durch Krankenkassen",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Systemische Familientherapie",
                                description:
                                    "Familienberatung und -therapie im familiären Kontext mit Einbeziehung aller Familienmitglieder",
                                medicalSpecialty: "Family Therapy",
                                procedure: [
                                    "Analyse von Familienstrukturen und -regeln",
                                    "Bearbeitung transgenerationaler Einflüsse",
                                    "Verbesserung der Familienkommunikation",
                                    "Ergänzende Einzelsitzungen mit Bezugspersonen",
                                ],
                            },
                            priceSpecification: {
                                "@type": "PriceSpecification",
                                priceCurrency: "EUR",
                                description: "Selbstzahlerleistung - keine Kostenübernahme durch Krankenkassen",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "Service",
                                name: "Betriebspsychotherapeutische Gespräche",
                                description:
                                    "Individuelle betriebspsychotherapeutische Interventionen und Notfallpsychologie",
                                serviceType: "Professional Consultation",
                            },
                            priceSpecification: {
                                "@type": "PriceSpecification",
                                priceCurrency: "EUR",
                                description: "Individuelle Preisgestaltung nach Anfrage",
                            },
                        },
                    ],
                },
            },
            // Service schema
            {
                "@context": "https://schema.org",
                "@type": "Service",
                "@id": `${canonical}#service`,
                name: "Systemische Paartherapie und Familientherapie",
                description:
                    "Professionelle systemische Beratung und Therapie für Paare und Familien zur Lösung von Beziehungsproblemen",
                provider: {
                    "@type": "MedicalBusiness",
                    "@id": `${canonical}#medical-business`,
                },
                serviceType: "Healthcare",
                category: "Mental Health Services",
                hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Therapeutic Services for Couples and Families",
                    itemListElement: [
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "Service",
                                name: "Paarberatung",
                                description: "Systemische Beratung für Paare mit Kommunikationsproblemen",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "Service",
                                name: "Familienberatung",
                                description: "Systemische Familientherapie mit Einbeziehung aller Familienmitglieder",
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
                        name: "Online-Anfrage",
                        serviceUrl: `${seoConfig.siteUrl}/patientinnenportal`,
                    },
                ],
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
                        name: "Beziehungsprobleme",
                        description: "Behandlung von Kommunikations- und Interaktionsproblemen in Partnerschaften",
                    },
                    {
                        "@type": "MedicalCondition",
                        name: "Familienprobleme",
                        description: "Bearbeitung von familiären Konflikten und Strukturproblemen",
                    },
                    {
                        "@type": "Service",
                        name: "Systemische Therapie",
                        description: "Systemisch-integrative Therapieansätze für Paare und Familien",
                    },
                ],
                mainEntity: {
                    "@type": "Service",
                    "@id": `${canonical}#service`,
                },
                specialty: ["Couples Therapy", "Family Therapy", "Systemic Therapy"],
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
                        name: "Paartherapie & Familientherapie",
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
                        name: "Was ist systemische Paartherapie?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Systemische Paartherapie konzentriert sich auf die Fühl-, Denk- und Verhaltensmuster in partnerschaftlichen Lebensmodellen. Sie hilft dabei, konfliktbehaftete Beziehungsmuster aufzulösen und den Paarcharakter wiederzuentdecken.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Werden die Kosten für Paartherapie von der Krankenkasse übernommen?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Nein, Beratung und Therapie für Paare und Familien sind keine Leistungen der gesetzlichen und privaten Krankenkassen. Es handelt sich um Selbstzahlerleistungen.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Wie läuft eine Familientherapie ab?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "In der Familientherapie wird typischerweise die ganze Familie eingeladen. Der Fokus liegt auf Kommunikations- und Interaktionsmustern, Familienregeln und -strukturen sowie transgenerationalen Einflüssen. Einzelsitzungen durch Bezugspersonen können ergänzend stattfinden.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "An welchen Standorten wird Paartherapie angeboten?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Paartherapie und Familientherapie werden an allen drei Standorten angeboten: Ulm (Einsteinstraße 35 und Münsterplatz 40), Stuttgart (Martin-Luther-Straße 22) und Karlsruhe (Ettlingerstraße 59).",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Wie kann ich einen Termin für Paartherapie vereinbaren?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Sie können uns telefonisch unter 0731 718 862 42 kontaktieren oder eine Anfrage über unser digitales Patientinnenportal stellen. Kontaktperson für Fragen ist Frau Haase.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Welche individuellen Angebote gibt es?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Wir bieten auch betriebspsychotherapeutische Gespräche und Interventionen im Bereich der Notfallpsychologie nach Betriebsunfällen an. Für individuelle und auf Ihre Bedürfnisse zugeschnittene Angebote können Sie uns gerne kontaktieren.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Was wird in der Paartherapie behandelt?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Paartherapie behandelt wiederkehrende problematische Kommunikations- und Interaktionsmuster, die Liebe, Intimität und gegenseitiges Vertrauen untergraben. Ziel ist die Wiederentdeckung des Paarcharakters und die Auflösung von Konflikten.",
                        },
                    },
                ],
            },
            // Professional Service
            {
                "@context": "https://schema.org",
                "@type": "ProfessionalService",
                "@id": `${canonical}#professional-service`,
                name: "Systemica Ambulanz - Paartherapie & Familientherapie",
                description: "Professionelle systemische Beratung und Therapie für Paare und Familien",
                url: canonical,
                telephone: "0731 718 862 42",
                priceRange: "€€€",
                serviceType: "Mental Health Services",
                areaServed: ["Ulm", "Stuttgart", "Karlsruhe", "Baden-Württemberg"],
                hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Therapeutic Services",
                    itemListElement: [
                        "Paarberatung und -therapie",
                        "Familienberatung und -therapie",
                        "Systemische Interventionen",
                        "Betriebspsychotherapeutische Gespräche",
                    ],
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
                medicalSpecialty: ["Couples Therapy", "Family Therapy", "Systemic Therapy"],
            },
        ],
        additionalMetaTags: [
            {
                name: "keywords",
                content: [
                    "Paartherapie",
                    "Familientherapie",
                    "Paarberatung",
                    "Familienberatung",
                    "Systemische Paartherapie",
                    "Systemische Familientherapie",
                    "Systemische Beratung",
                    "Beziehungsprobleme",
                    "Kommunikationsprobleme",
                    "Beziehungsberatung",
                    "Eheberatung",
                    "Paartherapie Ulm",
                    "Paartherapie Stuttgart",
                    "Paartherapie Karlsruhe",
                    "Familientherapie Ulm",
                    "Familientherapie Stuttgart",
                    "Familientherapie Karlsruhe",
                    "Systemica Ambulanz",
                    "Selbstzahler",
                    "Privattherapie",
                    "Baden-Württemberg",
                    "Betriebspsychotherapie",
                    "Notfallpsychologie",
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
                    "Paartherapie",
                    "Familientherapie",
                    "Systemische Beratung",
                    "Selbstzahler",
                    "Beziehungstherapie",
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
        ],
        alternates: {
            canonical: canonical,
        },
    };
});

const BeratungUndTherapieFurPaareUndFamilien = () => {
    return (
        <div className="grid gap-2 bg-[#fff]">
            <MainSection section={heroSection} wide={2} index={0} customClass="-mb-4 md:mb-4" />

            <SectionComponentSwitch gridSectionsData={gridSectionsData} />

            <div className="mt-20 md:mt-0">
                <SectionFooter />
            </div>
        </div>
    );
};

export default BeratungUndTherapieFurPaareUndFamilien;
