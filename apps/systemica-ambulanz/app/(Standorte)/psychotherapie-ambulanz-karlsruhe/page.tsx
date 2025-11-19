import { generateMetadataFactory } from "@rrfo/seo/nextjs";
import { seoConfig } from "@/utils/seo";
import type { Metadata } from "next";

import Heading from "@/components/custom/Heading";
import MainSection from "@/components/custom/MainSection";
import { heroSection, workingHours } from "./data";
import NavLink from "@/components/custom/NavLink";
import IconLink from "../psychotherapie-ambulanz-ulm/IconLink";
import SectionFooter from "@/components/custom/SectionFooter";

import phoneIcon from "@/public/images/icons/phone-blue.svg";
import mailIcon from "@/public/images/icons/mail-blue.svg";

// SEO Metadata Generation
export const generateMetadata: (
    props: {
        params: { [key: string]: string | string[] };
        searchParams: { [key: string]: string | string[] | undefined };
    },
    parent: any
) => Promise<Metadata> = generateMetadataFactory(async ({ params, searchParams }) => {
    const title = "Psychotherapieambulanz Karlsruhe | Ettlingerstraße 59 | Systemica";
    const description =
        "Psychotherapieambulanz Karlsruhe in der Ettlingerstraße 59. Systemisch fundierte Einzel- und Gruppenpsychotherapie, kassenärztlich anerkannt. Nähe Hauptbahnhof, Blick auf Zoologischen Stadtgarten.";
    const canonical = `${seoConfig.siteUrl}/psychotherapie-ambulanz-karlsruhe`;

    // Karlsruhe location info
    const karlsruheLocation = {
        name: "Karlsruhe",
        address: {
            "@type": "PostalAddress",
            streetAddress: "Ettlingerstraße 59",
            postalCode: "76137",
            addressLocality: "Karlsruhe",
            addressRegion: "Baden-Württemberg",
            addressCountry: "DE",
        },
        telephone: "0731 718 862 42",
        description:
            "Psychotherapieambulanz Karlsruhe mit Blick auf den Zoologischen Stadtgarten, unweit des Hauptbahnhofs",
        coordinates: {
            latitude: "49.0069",
            longitude: "8.4037",
        },
    };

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
            // Medical Business for Karlsruhe location
            {
                "@context": "https://schema.org",
                "@type": "MedicalBusiness",
                "@id": `${canonical}#medical-business`,
                name: `${seoConfig.businessInfo.name} - Ambulanz Karlsruhe`,
                description: karlsruheLocation.description,
                url: canonical,
                address: karlsruheLocation.address,
                telephone: karlsruheLocation.telephone,
                geo: {
                    "@type": "GeoCoordinates",
                    latitude: karlsruheLocation.coordinates.latitude,
                    longitude: karlsruheLocation.coordinates.longitude,
                },
                areaServed: [
                    {
                        "@type": "City",
                        name: "Karlsruhe",
                        addressRegion: "Baden-Württemberg",
                        addressCountry: "DE",
                    },
                    {
                        "@type": "AdministrativeArea",
                        name: "Landkreis Karlsruhe",
                        addressRegion: "Baden-Württemberg",
                        addressCountry: "DE",
                    },
                ],
                medicalSpecialty: [
                    "Psychotherapy",
                    "Systemische Psychotherapie",
                    "Mental Health",
                    "Clinical Psychology",
                    "Institutsambulanz",
                ],
                paymentAccepted: [
                    "Insurance",
                    "Gesetzliche Krankenversicherung",
                    "Private Krankenversicherung",
                    "Selbstzahler",
                ],
                openingHours: ["Mo-Fr 07:00-20:00", "Sa-Su By appointment"],
                isAcceptingNewPatients: true,
                hasMap: `https://maps.google.com/?q=${encodeURIComponent("Ettlingerstraße 59, 76137 Karlsruhe")}`,
                amenityFeature: [
                    {
                        "@type": "LocationFeatureSpecification",
                        name: "Zoologischer Stadtgarten View",
                        value: "Uneingeschränkter Blick auf den Zoologischen Stadtgarten",
                    },
                    {
                        "@type": "LocationFeatureSpecification",
                        name: "Central Location",
                        value: "Unweit des Karlsruher Hauptbahnhofs",
                    },
                    {
                        "@type": "LocationFeatureSpecification",
                        name: "Parking",
                        value: "Parkhäuser fußläufig erreichbar",
                    },
                ],
                hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Psychotherapie Services Karlsruhe",
                    itemListElement: [
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Systemische Einzelpsychotherapie",
                                description: "Individuelle systemisch fundierte Psychotherapie",
                                medicalSpecialty: "Psychotherapy",
                            },
                            priceSpecification: {
                                "@type": "PriceSpecification",
                                priceCurrency: "EUR",
                                price: "0",
                                description: "Kostenübernahme durch gesetzliche und private Krankenkassen",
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
                            priceSpecification: {
                                "@type": "PriceSpecification",
                                priceCurrency: "EUR",
                                price: "0",
                                description: "Kostenübernahme durch gesetzliche und private Krankenkassen",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Paartherapie und Familientherapie",
                                description: "Systemische Beratung und Therapie für Paare und Familien",
                                medicalSpecialty: "Psychotherapy",
                            },
                            priceSpecification: {
                                "@type": "PriceSpecification",
                                priceCurrency: "EUR",
                                description: "Selbstzahlerleistung",
                            },
                        },
                    ],
                },
                accreditation: {
                    "@type": "Accreditation",
                    name: "Kassenärztliche Vereinigung Baden-Württemberg",
                    description: "Anerkennung zur Abrechnung mit allen gesetzlichen Krankenkassen",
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
                        name: "Psychische Belastungen",
                        description: "Behandlung verschiedener psychischer Belastungen in Karlsruhe",
                    },
                    {
                        "@type": "Place",
                        name: "Psychotherapie Ambulanz Karlsruhe",
                        address: karlsruheLocation.address,
                        description: "3. Stock mit Blick auf Zoologischen Stadtgarten, nahe Hauptbahnhof",
                        amenityFeature: [
                            "Mehrere hochwertig ausgestattete Behandlungsräume",
                            "Zentrale Lage unweit des Hauptbahnhofs",
                            "Uneingeschränkter Blick auf den Zoologischen Stadtgarten",
                        ],
                    },
                ],
                mainEntity: {
                    "@type": "MedicalBusiness",
                    "@id": `${canonical}#medical-business`,
                },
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
                        name: "Standorte",
                        item: `${seoConfig.siteUrl}/ambulanz-ulm-karlsruhe-stuttgart`,
                    },
                    {
                        "@type": "ListItem",
                        position: 3,
                        name: "Ambulanz Karlsruhe",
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
                        name: "Wo befindet sich die Psychotherapieambulanz Karlsruhe?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Unsere Ambulanz in Karlsruhe befindet sich in der Ettlingerstraße 59, 76137 Karlsruhe, unweit des Hauptbahnhofs. Die Ambulanz ist im 3. Stock gelegen mit uneingeschränktem Blick auf den Zoologischen Stadtgarten.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Ist die Ambulanz Karlsruhe barrierefrei?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Die Ambulanz befindet sich im 3. Stock und ist derzeit nur über die Treppe erreichbar, da der Aufzug außer Betrieb ist. Sie ist daher leider nicht barrierefrei zugänglich.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Welche Parkmöglichkeiten gibt es in Karlsruhe?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Parkmöglichkeiten sind in den unmittelbar in der Nähe verfügbaren Parkhäusern fußläufig gegeben. Die zentrale Lage unweit des Hauptbahnhofs bietet auch eine gute Anbindung an öffentliche Verkehrsmittel.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Welche Öffnungszeiten hat die Ambulanz Karlsruhe?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Montag bis Freitag von 07:00 bis 20:00 Uhr. Termine am Samstag und Sonntag sind nach Absprache möglich.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Wie vereinbare ich einen Termin in der Ambulanz Karlsruhe?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Sie können uns telefonisch unter 0731 718 862 42 kontaktieren oder eine Anfrage über unser digitales Patientinnenportal stellen. Eine Überweisung ist nicht erforderlich.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Welche Therapieformen werden in Karlsruhe angeboten?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Wir bieten systemisch fundierte Einzel- und Gruppenpsychotherapie an, die von allen gesetzlichen und privaten Krankenkassen anerkannt wird. Zusätzlich können Paare und Familien eine Beratung oder Therapie auf Selbstzahlerbasis anfragen.",
                        },
                    },
                ],
            },
            // LocalBusiness
            {
                "@context": "https://schema.org",
                "@type": "LocalBusiness",
                "@id": `${canonical}#local-business`,
                name: "Systemica Ambulanz Karlsruhe",
                description: "Psychotherapeutische Ambulanz in Karlsruhe mit systemisch fundierter Behandlung",
                telephone: karlsruheLocation.telephone,
                url: canonical,
                address: karlsruheLocation.address,
                geo: {
                    "@type": "GeoCoordinates",
                    latitude: karlsruheLocation.coordinates.latitude,
                    longitude: karlsruheLocation.coordinates.longitude,
                },
                priceRange: "€€",
                openingHours: "Mo-Fr 07:00-20:00",
                areaServed: ["Karlsruhe", "Landkreis Karlsruhe", "Baden-Württemberg"],
                hasMap: `https://maps.google.com/?q=${encodeURIComponent("Ettlingerstraße 59, 76137 Karlsruhe")}`,
            },
            // Organization (for parent company)
            {
                "@context": "https://schema.org",
                "@type": "MedicalOrganization",
                "@id": `${seoConfig.siteUrl}#medical-organization`,
                name: seoConfig.businessInfo.name,
                description: "Systemisch fundierte Psychotherapie mit Ambulanzen in Baden-Württemberg",
                url: seoConfig.siteUrl,
                telephone: seoConfig.businessInfo.telephone,
                location: {
                    "@type": "Place",
                    "@id": `${canonical}#location`,
                    name: "Ambulanz Karlsruhe",
                    address: karlsruheLocation.address,
                },
                medicalSpecialty: ["Systemische Psychotherapie", "Mental Health", "Clinical Psychology"],
            },
        ],
        additionalMetaTags: [
            {
                name: "keywords",
                content: [
                    "Psychotherapie Karlsruhe",
                    "Psychotherapieambulanz Karlsruhe",
                    "Systemische Psychotherapie Karlsruhe",
                    "Ettlingerstraße 59 Karlsruhe",
                    "Psychologe Karlsruhe",
                    "Psychotherapeut Karlsruhe",
                    "Ambulanz Karlsruhe",
                    "Institutsambulanz Karlsruhe",
                    "Kassenärztlich anerkannt Karlsruhe",
                    "Systemische Therapie Karlsruhe",
                    "Gruppentherapie Karlsruhe",
                    "Einzeltherapie Karlsruhe",
                    "Paartherapie Karlsruhe",
                    "Familientherapie Karlsruhe",
                    "Hauptbahnhof Karlsruhe",
                    "Zoologischer Stadtgarten",
                    "76137 Karlsruhe",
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
                content: `${karlsruheLocation.coordinates.latitude},${karlsruheLocation.coordinates.longitude}`,
            },
            {
                name: "ICBM",
                content: `${karlsruheLocation.coordinates.latitude}, ${karlsruheLocation.coordinates.longitude}`,
            },
            {
                property: "article:section",
                content: "Standorte",
            },
            {
                property: "article:tag",
                content: ["Psychotherapie", "Ambulanz", "Karlsruhe", "Systemische Therapie", "Ettlingerstraße"].join(
                    ", "
                ),
            },
            {
                name: "format-detection",
                content: "telephone=yes",
            },
            {
                property: "business:contact_data:street_address",
                content: "Ettlingerstraße 59",
            },
            {
                property: "business:contact_data:locality",
                content: "Karlsruhe",
            },
            {
                property: "business:contact_data:region",
                content: "Baden-Württemberg",
            },
            {
                property: "business:contact_data:postal_code",
                content: "76137",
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

const PsychotherapieAmbulanzKarlsruhe = () => {
    return (
        <div className="grid gap-2 bg-[#fff]">
            <MainSection section={heroSection} wide={2} index={0} ctaType={2} customClass="md:pb-10" />

            <section className="mx-auto mb-10 mt-5 flex w-screen max-w-6xl flex-col gap-8 p-4 md:-mt-8 md:mb-24 md:flex-row lg:pr-64">
                <div className="flex w-full flex-col items-start gap-4 md:text-lg">
                    <Heading text={"Psychotherapieambulanz Karlsruhe"} size="text-lg" mdSize="md:text-xl" />

                    <div className="-mt-5 grid md:gap-1">
                        <span>Systemica Ambulanz</span>
                        <span>Ettlinger Straße 59</span>
                        <span>76137 Karlsruhe</span>
                    </div>

                    <NavLink
                        href="https://www.google.com/maps/place/Systemica+Institut/@48.9962344,8.4025039,17z/data=!3m1!4b1!4m6!3m5!1s0x47970732569b377b:0x7f35346f10672d89!8m2!3d48.9962344!4d8.4046926!16s%2Fg%2F11jz3xg3hl"
                        inline
                    />

                    <Heading text={"Kontaktdaten"} size="text-lg mt-8" mdSize="md:text-xl" />

                    <div className="-mt-6 grid gap-2 font-semibold">
                        <IconLink
                            href="tel:073171886242"
                            text="0731 718 862 42"
                            icon={phoneIcon}
                            color="text-[#1e9091]"
                        />
                        <IconLink
                            href="mailto:kontakt@systemica-ambulanz.de"
                            text="kontakt@systemica-ambulanz.de"
                            icon={mailIcon}
                            color="text-[#1e9091]"
                        />
                    </div>
                </div>

                <div className="flex w-full flex-col items-start gap-5 md:text-lg">
                    <Heading text={"Öffnungszeiten"} size="text-lg mt-5 md:mt-0" mdSize="md:text-xl" />

                    <div className="-mt-5 flex w-full flex-col gap-1">
                        {workingHours.map((time, index) => (
                            <div key={index} className="flex w-full items-center justify-between text-left">
                                <span>{time.day}</span>
                                <span className="w-[60%]">{time.hours}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <div className="mt-20 md:mt-10">
                <SectionFooter />
            </div>
        </div>
    );
};

export default PsychotherapieAmbulanzKarlsruhe;
