import { generateMetadataFactory } from "@rrfo/seo/nextjs";
import { seoConfig } from "@/utils/seo";
import type { Metadata } from "next";

import MainSection from "@/components/custom/MainSection";
import { gridSectionsData, heroSection } from "./data";
import SectionFooter from "@/components/custom/SectionFooter";
import SectionComponentSwitch from "@/components/custom/SectionComponentSwitch";

// Create the metadata generator using the factory
export const generateMetadata: (
    props: {
        params: { [key: string]: string | string[] };
        searchParams: { [key: string]: string | string[] | undefined };
    },
    parent: any
) => Promise<Metadata> = generateMetadataFactory(async ({ params, searchParams }) => {
    const title = "Psychotherapie Ambulanz Standorte: Ulm, Karlsruhe & Stuttgart | Systemica";
    const description =
        "Unsere Psychotherapie Ambulanzen in Ulm (Einsteinstraße 35), Karlsruhe (Ettlingerstraße 59) und Stuttgart (Martin-Luther-Straße 22). Systemisch fundierte Behandlung, kassenärztlich anerkannt, alle drei Standorte zentral gelegen.";
    const canonical = `${seoConfig.siteUrl}/ambulanz-ulm-karlsruhe-stuttgart`;

    // Get all location info
    const locations = seoConfig.businessInfo.locations;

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
            // Medical Organization covering all locations
            {
                "@context": "https://schema.org",
                "@type": "MedicalOrganization",
                "@id": `${canonical}#medical-organization`,
                name: `${seoConfig.businessInfo.name} - Alle Standorte`,
                description: description,
                url: canonical,
                medicalSpecialty: [
                    "Psychotherapy",
                    "Systemische Psychotherapie",
                    "Mental Health",
                    "Clinical Psychology",
                    "Institutsambulanz",
                ],
                telephone: seoConfig.businessInfo.telephone,
                hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Psychotherapie Services - Alle Standorte",
                    itemListElement: [
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Systemische Einzelpsychotherapie",
                                description: "Systemisch fundierte Einzeltherapie an allen drei Standorten",
                                medicalSpecialty: "Psychotherapy",
                            },
                            availableAtOrFrom: locations.map((loc) => ({
                                "@type": "Place",
                                name: `Ambulanz ${loc.name}`,
                                address: loc.address,
                            })),
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Systemische Gruppenpsychotherapie",
                                description: "Gruppenbasierte systemische Psychotherapie",
                                medicalSpecialty: "Psychotherapy",
                            },
                            availableAtOrFrom: locations.map((loc) => ({
                                "@type": "Place",
                                name: `Ambulanz ${loc.name}`,
                                address: loc.address,
                            })),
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
                            availableAtOrFrom: locations.map((loc) => ({
                                "@type": "Place",
                                name: `Ambulanz ${loc.name}`,
                                address: loc.address,
                            })),
                        },
                    ],
                },
                location: locations.map((loc) => ({
                    "@type": "MedicalBusiness",
                    name: `${seoConfig.businessInfo.name} - ${loc.name}`,
                    address: loc.address,
                    telephone: loc.telephone,
                    description: loc.description,
                    openingHours: "Mo-Fr 08:00-18:00",
                    isAcceptingNewPatients: true,
                })),
                openingHours: "Mo-Fr 08:00-18:00",
                isAcceptingNewPatients: true,
                accreditation: {
                    "@type": "Accreditation",
                    name: "Kassenärztliche Vereinigung Baden-Württemberg",
                    description: "Anerkennung zur Abrechnung mit allen gesetzlichen Krankenkassen",
                },
            },
            // Individual location schemas
            ...locations.map((location, index) => ({
                "@context": "https://schema.org",
                "@type": "MedicalBusiness",
                "@id": `${canonical}#medical-business-${location.name.toLowerCase()}`,
                name: `${seoConfig.businessInfo.name} - ${location.name}`,
                description: location.description,
                url: `${seoConfig.siteUrl}/psychotherapie-ambulanz-${location.name.toLowerCase()}`,
                address: location.address,
                telephone: location.telephone,
                geo: {
                    "@type": "GeoCoordinates",
                    latitude:
                        location.name === "Ulm" ? "48.3974" : location.name === "Stuttgart" ? "48.7758" : "49.0069",
                    longitude: location.name === "Ulm" ? "9.9934" : location.name === "Stuttgart" ? "9.1829" : "8.4037",
                },
                areaServed: {
                    "@type": "City",
                    name: location.name,
                    addressRegion: "Baden-Württemberg",
                    addressCountry: "DE",
                },
                medicalSpecialty: [
                    "Psychotherapy",
                    "Systemische Psychotherapie",
                    "Mental Health",
                    "Clinical Psychology",
                ],
                paymentAccepted: [
                    "Insurance",
                    "Gesetzliche Krankenversicherung",
                    "Private Krankenversicherung",
                    "Selbstzahler",
                ],
                openingHours: "Mo-Fr 08:00-18:00",
                isAcceptingNewPatients: true,
                hasMap: `https://maps.google.com/?q=${encodeURIComponent(
                    `${location.address.streetAddress}, ${location.address.postalCode} ${location.address.addressLocality}`
                )}`,
            })),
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
                        name: "Psychische Belastungen",
                        description: "Behandlung verschiedener psychischer Belastungen an allen Standorten",
                    },
                    {
                        "@type": "Place",
                        name: "Psychotherapie Ambulanz Ulm",
                        address: locations.find((loc) => loc.name === "Ulm")?.address,
                        description: "Ambulanz ebenerdig, barrierefrei, kostenfreie Parkmöglichkeiten",
                    },
                    {
                        "@type": "Place",
                        name: "Psychotherapie Ambulanz Stuttgart",
                        address: locations.find((loc) => loc.name === "Stuttgart")?.address,
                        description: "Erdgeschoss mit wenigen Stufen, moderne Behandlungsräume",
                    },
                    {
                        "@type": "Place",
                        name: "Psychotherapie Ambulanz Karlsruhe",
                        address: locations.find((loc) => loc.name === "Karlsruhe")?.address,
                        description: "3. Stock, Blick auf Zoologischen Stadtgarten, nahe Hauptbahnhof",
                    },
                ],
                mainEntity: {
                    "@type": "MedicalOrganization",
                    "@id": `${canonical}#medical-organization`,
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
                        name: "Standorte",
                        item: `${seoConfig.siteUrl}/standorte`,
                    },
                    {
                        "@type": "ListItem",
                        position: 3,
                        name: "Ambulanz Ulm, Karlsruhe & Stuttgart",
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
                        name: "Welche Standorte hat die Systemica Ambulanz?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Wir haben drei Standorte: Ulm (Einsteinstraße 35), Stuttgart (Martin-Luther-Straße 22) und Karlsruhe (Ettlingerstraße 59). Alle Ambulanzen bieten systemisch fundierte Psychotherapie.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Brauche ich eine Überweisung für die Ambulanz?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Nein, Sie dürfen ohne Überweisung in unsere psychotherapeutische Ambulanz kommen. Sie benötigen nur Ihre elektronische Gesundheitskarte, die einmal im Quartal eingelesen werden muss.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Sind alle Standorte barrierefrei?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Ulm ist vollständig barrierefrei (ebenerdig). Stuttgart ist im Erdgeschoss mit wenigen Stufen weitestgehend barrierefrei. Karlsruhe befindet sich im 3. Stock ohne funktionierenden Aufzug und ist daher nur über die Treppe erreichbar.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Wie sind die Parkmöglichkeiten an den Standorten?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Ulm: Kostenfreie Parkmöglichkeiten fußläufig. Stuttgart: Parkmöglichkeiten in der Umgebung und nahegelegene Parkhäuser. Karlsruhe: Parkhäuser in unmittelbarer Nähe fußläufig erreichbar.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Werden die Kosten von den Krankenkassen übernommen?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Ja, die Kosten einer ambulanten Psychotherapie werden in der Regel von allen gesetzlichen und privaten Krankenkassen übernommen. Wir sind kassenärztlich anerkannt.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Wie kann ich einen Termin vereinbaren?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Sie können uns telefonisch unter 0731 718 862 42 kontaktieren oder eine Anfrage über unser digitales Patientinnenportal stellen.",
                        },
                    },
                ],
            },
            {
                "@context": "https://schema.org",
                "@type": "LocalBusiness",
                "@id": `${canonical}#local-business`,
                name: "Systemica Ambulanz - Ulm, Karlsruhe & Stuttgart",
                description: "Psychotherapeutische Ambulanzen an drei Standorten in Baden-Württemberg",
                telephone: seoConfig.businessInfo.telephone,
                url: canonical,
                priceRange: "€€",
                openingHours: "Mo-Fr 08:00-18:00",
                areaServed: ["Ulm", "Stuttgart", "Karlsruhe", "Baden-Württemberg"],
                accreditation: "Kassenärztliche Vereinigung Baden-Württemberg",
                location: locations.map((loc) => ({
                    "@type": "Place",
                    name: `Ambulanz ${loc.name}`,
                    address: loc.address,
                    telephone: loc.telephone,
                })),
            },
            {
                "@context": "https://schema.org",
                "@type": "GovernmentService",
                "@id": `${canonical}#government-service`,
                name: "Kassenärztlich anerkannte Psychotherapie - Alle Standorte",
                description: "Systemische Psychotherapie kassenärztlich anerkannt an drei Standorten",
                provider: {
                    "@type": "MedicalOrganization",
                    "@id": `${canonical}#medical-organization`,
                },
                serviceType: "Healthcare",
                areaServed: ["Ulm", "Stuttgart", "Karlsruhe"],
                availableChannel: locations.map((loc) => ({
                    "@type": "ServiceChannel",
                    serviceLocation: loc.address,
                    servicePhone: loc.telephone,
                })),
            },
        ],
        additionalMetaTags: [
            {
                name: "keywords",
                content: [
                    "Psychotherapie Ambulanz Ulm",
                    "Psychotherapie Ambulanz Stuttgart",
                    "Psychotherapie Ambulanz Karlsruhe",
                    "Systemische Psychotherapie",
                    "Institutsambulanz",
                    "Kassenärztlich anerkannt",
                    "Baden-Württemberg",
                    "Einsteinstraße 35 Ulm",
                    "Martin-Luther-Straße 22 Stuttgart",
                    "Ettlingerstraße 59 Karlsruhe",
                    "Psychotherapie Standorte",
                    "Systemisch fundiert",
                    "Ohne Überweisung",
                    "Gesetzliche Krankenkasse",
                    "Private Krankenkasse",
                    "Patientinnenportal",
                    "Terminvereinbarung",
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
                name: "geo.position",
                content: "48.3974,9.9934;48.7758,9.1829;49.0069,8.4037",
            },
            {
                name: "ICBM",
                content: "48.3974, 9.9934; 48.7758, 9.1829; 49.0069, 8.4037",
            },
            {
                property: "article:section",
                content: "Standorte",
            },
            {
                property: "article:tag",
                content: [
                    "Psychotherapie",
                    "Ambulanz",
                    "Ulm",
                    "Stuttgart",
                    "Karlsruhe",
                    "Systemische Therapie",
                    "Standorte",
                ].join(", "),
            },
        ],
    };
});

const AmbulanzUlmKarlsruhe = () => {
    return (
        <div className="grid gap-2 bg-[#fff]">
            <MainSection section={heroSection} wide={2} index={0} customClass="md:[&_.image-div]:mt-2 md:mb-3" />

            <SectionComponentSwitch gridSectionsData={gridSectionsData} />

            <div className="mt-10 md:mt-32">
                <SectionFooter />
            </div>
        </div>
    );
};

export default AmbulanzUlmKarlsruhe;
