import { generateMetadataFactory } from "@rrfo/seo/nextjs";
import { seoConfig } from "@/utils/seo";
import type { Metadata } from "next";

import MainSection from "@/components/custom/MainSection";
import { heroSection, workingHours } from "./data";
import SectionFooter from "@/components/custom/SectionFooter";
import Heading from "@/components/custom/Heading";
import NavLink from "@/components/custom/NavLink";
import IconLink from "./IconLink";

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
    const title = "Psychotherapieambulanz Ulm | Münsterplatz & Einsteinstraße | Systemica";
    const description =
        "Psychotherapieambulanz Ulm mit zwei Standorten: Münsterplatz 40 und Einsteinstraße 35. Systemische Einzel- und Gruppenpsychotherapie, kassenärztlich anerkannt. Ebenerdig und barrierefrei zugänglich.";
    const canonical = `${seoConfig.siteUrl}/psychotherapie-ambulanz-ulm`;

    // Ulm location info (dual locations)
    const ulmLocations = [
        {
            name: "Münsterplatz",
            address: {
                "@type": "PostalAddress",
                streetAddress: "Münsterplatz 40",
                postalCode: "89073",
                addressLocality: "Ulm",
                addressRegion: "Baden-Württemberg",
                addressCountry: "DE",
            },
            coordinates: {
                latitude: "48.3976",
                longitude: "9.9910",
            },
        },
        {
            name: "Einsteinstraße",
            address: {
                "@type": "PostalAddress",
                streetAddress: "Einsteinstraße 35",
                postalCode: "89077",
                addressLocality: "Ulm",
                addressRegion: "Baden-Württemberg",
                addressCountry: "DE",
            },
            coordinates: {
                latitude: "48.3962",
                longitude: "9.9625",
            },
        },
    ];

    const ulmLocation = {
        name: "Ulm",
        telephone: "0731 7188 6242",
        description:
            "Psychotherapieambulanz Ulm mit zwei Standorten, ebenerdig und barrierefrei zugänglich, kostenfreie Parkmöglichkeiten",
        coordinates: {
            latitude: "48.3974",
            longitude: "9.9934",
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
            // Medical Business for Ulm locations
            {
                "@context": "https://schema.org",
                "@type": "MedicalBusiness",
                "@id": `${canonical}#medical-business`,
                name: `${seoConfig.businessInfo.name} - Ambulanz Ulm`,
                description: ulmLocation.description,
                url: canonical,
                address: ulmLocations.map((loc) => loc.address),
                telephone: ulmLocation.telephone,
                geo: ulmLocations.map((loc) => ({
                    "@type": "GeoCoordinates",
                    latitude: loc.coordinates.latitude,
                    longitude: loc.coordinates.longitude,
                })),
                areaServed: [
                    {
                        "@type": "City",
                        name: "Ulm",
                        addressRegion: "Baden-Württemberg",
                        addressCountry: "DE",
                    },
                    {
                        "@type": "AdministrativeArea",
                        name: "Alb-Donau-Kreis",
                        addressRegion: "Baden-Württemberg",
                        addressCountry: "DE",
                    },
                    {
                        "@type": "City",
                        name: "Neu-Ulm",
                        addressRegion: "Bayern",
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
                hasMap: ulmLocations.map(
                    (loc) =>
                        `https://maps.google.com/?q=${encodeURIComponent(
                            `${loc.address.streetAddress}, ${loc.address.postalCode} ${loc.address.addressLocality}`
                        )}`
                ),
                amenityFeature: [
                    {
                        "@type": "LocationFeatureSpecification",
                        name: "Barrier-Free Access",
                        value: "Ebenerdig und barrierefrei zugänglich",
                    },
                    {
                        "@type": "LocationFeatureSpecification",
                        name: "Free Parking",
                        value: "Kostenfreie Parkmöglichkeiten fußläufig verfügbar",
                    },
                    {
                        "@type": "LocationFeatureSpecification",
                        name: "Central Location",
                        value: "Zentrumsnah in Ulm gelegen",
                    },
                    {
                        "@type": "LocationFeatureSpecification",
                        name: "Multiple Treatment Rooms",
                        value: "Mehrere Behandlungsräume an beiden Standorten",
                    },
                ],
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
                                    "Systemische Therapie im Einzelformat für schwieriges psychisches Erleben und Verhalten",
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
                                description: "Systemische Therapie im Gruppenformat",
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
                                description: "Beratung oder Therapie für Paare und Familien",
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
                location: ulmLocations.map((loc) => ({
                    "@type": "Place",
                    name: `Standort ${loc.name}`,
                    address: loc.address,
                    geo: {
                        "@type": "GeoCoordinates",
                        latitude: loc.coordinates.latitude,
                        longitude: loc.coordinates.longitude,
                    },
                })),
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
                        name: "Schwieriges psychisches Erleben und Verhalten",
                        description: "Behandlung verschiedener psychischer Belastungen in Ulm",
                    },
                    {
                        "@type": "Place",
                        name: "Psychotherapie Ambulanz Ulm",
                        address: ulmLocations.map((loc) => loc.address),
                        description: "Zwei Standorte in Ulm - ebenerdig, barrierefrei, kostenfreie Parkplätze",
                        amenityFeature: [
                            "Ebenerdig und barrierefrei zugänglich",
                            "Kostenfreie Parkmöglichkeiten fußläufig",
                            "Mehrere Behandlungsräume",
                            "Zentrumsnah gelegen",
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
                        name: "Ambulanz Ulm",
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
                        name: "Wo befinden sich die Psychotherapieambulanz Standorte in Ulm?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Wir haben zwei Standorte in Ulm: Münsterplatz 40, 89073 Ulm und Einsteinstraße 35, 89077 Ulm (Söflingen). Beide Ambulanzen sind zentrumsnah gelegen und verfügen über mehrere Behandlungsräume.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Sind die Ambulanzen in Ulm barrierefrei?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Ja, beide Standorte befinden sich ebenerdig und können daher auch von gehmobil eingeschränkten Patient:innen und Klient:innen gut erreicht werden.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Welche Parkmöglichkeiten gibt es in Ulm?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Kostenfreie Parkmöglichkeiten sind in der unmittelbaren Umgebung beider Standorte fußläufig verfügbar.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Welche Öffnungszeiten hat die Ambulanz Ulm?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Montag bis Freitag von 07:00 bis 20:00 Uhr. Termine am Samstag und Sonntag sind nach Absprache möglich.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Wie vereinbare ich einen Termin in der Ambulanz Ulm?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Sie können uns telefonisch unter 0731 7188 6242 kontaktieren oder eine Anfrage über unser digitales Patientinnenportal stellen. Eine Überweisung ist nicht erforderlich.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Welche Therapieformen werden in Ulm angeboten?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Wir bieten systemische Therapie im Einzel- und Gruppenformat an, die von allen gesetzlichen und privaten Krankenkassen anerkannt wird. Zusätzlich können Paare und Familien eine Beratung oder Therapie auf Selbstzahlerbasis anfragen.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Was behandelt die Ambulanz Ulm?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Unsere Ambulanz bietet systemische Therapie bei schwierigem psychischem Erleben und Verhalten, sowohl einzeln als auch in Gruppen. Die Behandlung wird durch alle gesetzlichen und privaten Krankenkassen anerkannt.",
                        },
                    },
                ],
            },
            // LocalBusiness
            {
                "@context": "https://schema.org",
                "@type": "LocalBusiness",
                "@id": `${canonical}#local-business`,
                name: "Systemica Ambulanz Ulm",
                description: "Psychotherapeutische Ambulanz in Ulm mit systemischer Behandlung an zwei Standorten",
                telephone: ulmLocation.telephone,
                url: canonical,
                address: ulmLocations.map((loc) => loc.address),
                geo: ulmLocations.map((loc) => ({
                    "@type": "GeoCoordinates",
                    latitude: loc.coordinates.latitude,
                    longitude: loc.coordinates.longitude,
                })),
                priceRange: "€€",
                openingHours: "Mo-Fr 07:00-20:00",
                areaServed: ["Ulm", "Neu-Ulm", "Alb-Donau-Kreis", "Baden-Württemberg", "Bayern"],
                hasMap: ulmLocations.map(
                    (loc) =>
                        `https://maps.google.com/?q=${encodeURIComponent(
                            `${loc.address.streetAddress}, ${loc.address.postalCode} ${loc.address.addressLocality}`
                        )}`
                ),
            },
            // Individual Location Schemas
            ...ulmLocations.map((location, index) => ({
                "@context": "https://schema.org",
                "@type": "Place",
                "@id": `${canonical}#location-${index + 1}`,
                name: `Systemica Ambulanz Ulm - ${location.name}`,
                address: location.address,
                geo: {
                    "@type": "GeoCoordinates",
                    latitude: location.coordinates.latitude,
                    longitude: location.coordinates.longitude,
                },
                telephone: ulmLocation.telephone,
                hasMap: `https://maps.google.com/?q=${encodeURIComponent(
                    `${location.address.streetAddress}, ${location.address.postalCode} ${location.address.addressLocality}`
                )}`,
            })),
            // Organization (for parent company)
            {
                "@context": "https://schema.org",
                "@type": "MedicalOrganization",
                "@id": `${seoConfig.siteUrl}#medical-organization`,
                name: seoConfig.businessInfo.name,
                description: "Systemisch fundierte Psychotherapie mit Ambulanzen in Baden-Württemberg",
                url: seoConfig.siteUrl,
                telephone: seoConfig.businessInfo.telephone,
                location: ulmLocations.map((loc) => ({
                    "@type": "Place",
                    "@id": `${canonical}#location`,
                    name: `Ambulanz Ulm - ${loc.name}`,
                    address: loc.address,
                })),
                medicalSpecialty: ["Systemische Psychotherapie", "Mental Health", "Clinical Psychology"],
            },
        ],
        additionalMetaTags: [
            {
                name: "keywords",
                content: [
                    "Psychotherapie Ulm",
                    "Psychotherapieambulanz Ulm",
                    "Systemische Psychotherapie Ulm",
                    "Münsterplatz 40 Ulm",
                    "Einsteinstraße 35 Ulm",
                    "Psychologe Ulm",
                    "Psychotherapeut Ulm",
                    "Ambulanz Ulm",
                    "Institutsambulanz Ulm",
                    "Kassenärztlich anerkannt Ulm",
                    "Systemische Therapie Ulm",
                    "Gruppentherapie Ulm",
                    "Einzeltherapie Ulm",
                    "Paartherapie Ulm",
                    "Familientherapie Ulm",
                    "89073 Ulm",
                    "89077 Ulm",
                    "Söflingen Ulm",
                    "Baden-Württemberg",
                    "Barrierefrei Ulm",
                    "Kostenfreie Parkplätze",
                    "Neu-Ulm",
                    "Alb-Donau-Kreis",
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
                content: `${ulmLocation.coordinates.latitude},${ulmLocation.coordinates.longitude}`,
            },
            {
                name: "ICBM",
                content: `${ulmLocation.coordinates.latitude}, ${ulmLocation.coordinates.longitude}`,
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
                    "Systemische Therapie",
                    "Münsterplatz",
                    "Einsteinstraße",
                ].join(", "),
            },
            {
                name: "format-detection",
                content: "telephone=yes",
            },
            {
                property: "business:contact_data:street_address",
                content: "Münsterplatz 40 / Einsteinstraße 35",
            },
            {
                property: "business:contact_data:locality",
                content: "Ulm",
            },
            {
                property: "business:contact_data:region",
                content: "Baden-Württemberg",
            },
            {
                property: "business:contact_data:postal_code",
                content: "89073 / 89077",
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

const PsychotherapieAmbulanzUlm = () => {
    return (
        <div className="grid gap-2 bg-[#fff]">
            <MainSection section={heroSection} wide={2} index={0} ctaType={2} customClass="md:pb-10" />

            <section className="mx-auto mb-10 mt-5 flex w-screen max-w-6xl flex-col gap-8 p-4 md:-mt-8 md:mb-24 md:flex-row lg:pr-64">
                <div className="flex w-full flex-col items-start gap-5 md:text-lg">
                    <Heading text={"Psychotherapieambulanz Ulm"} size="text-lg" mdSize="md:text-xl" />

                    <div className="-mt-5 grid md:gap-1">
                        <span>Systemica Ambulanz</span>
                        <span>Münsterplatz 40</span>
                        <span>89073 Ulm</span>
                    </div>

                    <NavLink
                        href="https://www.google.com/maps/place/M%C3%BCnsterplatz+40,+89073+Ulm,+Deutschland/@48.3976551,9.9861332,17z/data=!3m1!4b1!4m10!1m2!2m1!1sM%C3%BCnsterplatz+40+Systemica!3m6!1s0x479966850be63ced:0xb0342dcffe0d6cca!8m2!3d48.3976516!4d9.9910041!15sChpNw7xuc3RlcnBsYXR6IDQwIFN5c3RlbWljYZIBEWNvbXBvdW5kX2J1aWxkaW5n4AEA!16s%2Fg%2F11c1kpw6yr?entry=ttu"
                        inline
                    />

                    <div className="mt-5 grid md:mt-8 md:gap-1">
                        <span>Systemica Ambulanz</span>
                        <span>Einsteinstraße 35</span>
                        <span>89077 Ulm</span>
                    </div>

                    <NavLink
                        href="https://www.google.com/maps/place/Einsteinstra%C3%9Fe+35,+89077+Ulm,+Deutschland/@48.3962049,9.9603039,17z/data=!3m1!4b1!4m6!3m5!1s0x4799643a44e9dd6f:0x30bb9607a70206fe!8m2!3d48.3962049!4d9.9624926!16s%2Fg%2F11cpjjz2gc"
                        inline
                    />

                    <Heading text={"Kontaktdaten"} size="text-lg" mdSize="md:text-xl mt-9 md:mt-0" />

                    <div className="-mt-6 grid gap-2 font-semibold">
                        <IconLink
                            href="tel:073171886242"
                            text="0731 7188 6242"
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

                <div className="mt-8 flex w-full flex-col items-start gap-5 md:mt-0 md:text-lg">
                    <Heading text={"Öffnungszeiten"} size="text-lg" mdSize="md:text-xl" />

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

export default PsychotherapieAmbulanzUlm;
