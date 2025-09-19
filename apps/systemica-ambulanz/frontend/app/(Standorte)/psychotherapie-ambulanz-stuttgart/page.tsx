import { generateMetadataFactory } from "@rrfo/seo/nextjs";
import { seoConfig } from "@/utils/seo";
import type { Metadata } from "next";

import Heading from "@/components/custom/Heading";
import MainSection from "@/components/custom/MainSection";
import { heroSection, workingHours } from "./data";
import NavLink from "@/components/custom/NavLink";
import IconLink from "@/app/(Standorte)/psychotherapie-ambulanz-ulm/IconLink";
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
    const title = "Psychotherapieambulanz Stuttgart | Martin-Luther-Straße 22 | Systemica";
    const description =
        "Psychotherapieambulanz Stuttgart in der Martin-Luther-Straße 22. Systemisch fundierte Einzel- und Gruppenpsychotherapie, kassenärztlich anerkannt. Zentral gelegen, moderne Behandlungsräume, weitestgehend barrierefrei.";
    const canonical = `${seoConfig.siteUrl}/psychotherapie-ambulanz-stuttgart`;

    // Stuttgart location info
    const stuttgartLocation = {
        name: "Stuttgart",
        address: {
            "@type": "PostalAddress",
            streetAddress: "Martin-Luther-Straße 22",
            postalCode: "70372",
            addressLocality: "Stuttgart",
            addressRegion: "Baden-Württemberg",
            addressCountry: "DE",
        },
        telephone: "0731 718 862 42",
        description:
            "Psychotherapieambulanz Stuttgart mit modernen Behandlungsräumen, zentral gelegen und gut erreichbar",
        coordinates: {
            latitude: "48.7758",
            longitude: "9.1829",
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
            // Medical Business for Stuttgart location
            {
                "@context": "https://schema.org",
                "@type": "MedicalBusiness",
                "@id": `${canonical}#medical-business`,
                name: `${seoConfig.businessInfo.name} - Ambulanz Stuttgart`,
                description: stuttgartLocation.description,
                url: canonical,
                address: stuttgartLocation.address,
                telephone: stuttgartLocation.telephone,
                geo: {
                    "@type": "GeoCoordinates",
                    latitude: stuttgartLocation.coordinates.latitude,
                    longitude: stuttgartLocation.coordinates.longitude,
                },
                areaServed: [
                    {
                        "@type": "City",
                        name: "Stuttgart",
                        addressRegion: "Baden-Württemberg",
                        addressCountry: "DE",
                    },
                    {
                        "@type": "AdministrativeArea",
                        name: "Region Stuttgart",
                        addressRegion: "Baden-Württemberg",
                        addressCountry: "DE",
                    },
                    {
                        "@type": "AdministrativeArea",
                        name: "Landkreis Esslingen",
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
                hasMap: `https://maps.google.com/?q=${encodeURIComponent("Martin-Luther-Straße 22, 70372 Stuttgart")}`,
                amenityFeature: [
                    {
                        "@type": "LocationFeatureSpecification",
                        name: "Central Location",
                        value: "Zentral gelegen und gut erreichbar",
                    },
                    {
                        "@type": "LocationFeatureSpecification",
                        name: "Modern Treatment Rooms",
                        value: "Ruhige und modern ausgestattete Behandlungsräume",
                    },
                    {
                        "@type": "LocationFeatureSpecification",
                        name: "Accessibility",
                        value: "Erdgeschoss, weitestgehend barrierefrei mit wenigen Stufen",
                    },
                    {
                        "@type": "LocationFeatureSpecification",
                        name: "Parking",
                        value: "Parkmöglichkeiten in der Umgebung und nahegelegene Parkhäuser",
                    },
                ],
                hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Psychotherapie Services Stuttgart",
                    itemListElement: [
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Systemische Einzelpsychotherapie",
                                description: "Individuelle systemisch fundierte Psychotherapie im Einzelkontext",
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
                                description: "Systemisch fundierte Therapie im Gruppenkontext",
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
                                name: "Paarberatung und Familientherapie",
                                description: "Beraterische und therapeutische Leistungen für Paare und Familien",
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
                        description: "Behandlung verschiedener psychischer Belastungen in Stuttgart",
                    },
                    {
                        "@type": "Place",
                        name: "Psychotherapie Ambulanz Stuttgart",
                        address: stuttgartLocation.address,
                        description: "Erdgeschoss mit wenigen Stufen, moderne Behandlungsräume, zentrale Lage",
                        amenityFeature: [
                            "Ruhige und modern ausgestattete Behandlungsräume",
                            "Zentral gelegen und gut erreichbar",
                            "Vertrauensvolle Atmosphäre für persönliche Gespräche",
                            "Weitestgehend barrierefrei",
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
                        name: "Ambulanz Stuttgart",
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
                        name: "Wo befindet sich die Psychotherapieambulanz Stuttgart?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Unsere Ambulanz in Stuttgart befindet sich in der Martin-Luther-Straße 22, 70372 Stuttgart. Sie ist zentral gelegen und gut erreichbar mit modernen Behandlungsräumen.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Ist die Ambulanz Stuttgart barrierefrei?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Die Ambulanz befindet sich im Erdgeschoss und ist weitestgehend barrierefrei. Beim Zugang müssen ein paar Stufen überwunden werden, aber der Zugang ist nicht vollständig stufenlos.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Welche Parkmöglichkeiten gibt es in Stuttgart?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "In der Umgebung stehen einige Parkmöglichkeiten zur Verfügung, zudem gibt es nahegelegene Parkhäuser. Die zentrale Lage bietet auch eine gute Anbindung an öffentliche Verkehrsmittel.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Welche Öffnungszeiten hat die Ambulanz Stuttgart?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Montag bis Freitag von 07:00 bis 20:00 Uhr. Termine am Samstag und Sonntag sind nach Absprache möglich.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Wie vereinbare ich einen Termin in der Ambulanz Stuttgart?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Sie können uns telefonisch unter 0731 718 862 42 kontaktieren oder eine Anfrage über unser digitales Patientinnenportal stellen. Eine Überweisung ist nicht erforderlich.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Welche Therapieformen werden in Stuttgart angeboten?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Wir bieten systemisch fundierte Einzel- und Gruppenpsychotherapie an, die von allen gesetzlichen und privaten Krankenkassen anerkannt wird. Zusätzlich können Paare und Familien beraterische und therapeutische Leistungen auf Selbstzahlerbasis anfragen.",
                        },
                    },
                ],
            },
            // LocalBusiness
            {
                "@context": "https://schema.org",
                "@type": "LocalBusiness",
                "@id": `${canonical}#local-business`,
                name: "Systemica Ambulanz Stuttgart",
                description: "Psychotherapeutische Ambulanz in Stuttgart mit systemisch fundierter Behandlung",
                telephone: stuttgartLocation.telephone,
                url: canonical,
                address: stuttgartLocation.address,
                geo: {
                    "@type": "GeoCoordinates",
                    latitude: stuttgartLocation.coordinates.latitude,
                    longitude: stuttgartLocation.coordinates.longitude,
                },
                priceRange: "€€",
                openingHours: "Mo-Fr 07:00-20:00",
                areaServed: ["Stuttgart", "Region Stuttgart", "Landkreis Esslingen", "Baden-Württemberg"],
                hasMap: `https://maps.google.com/?q=${encodeURIComponent("Martin-Luther-Straße 22, 70372 Stuttgart")}`,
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
                    name: "Ambulanz Stuttgart",
                    address: stuttgartLocation.address,
                },
                medicalSpecialty: ["Systemische Psychotherapie", "Mental Health", "Clinical Psychology"],
            },
        ],
        additionalMetaTags: [
            {
                name: "keywords",
                content: [
                    "Psychotherapie Stuttgart",
                    "Psychotherapieambulanz Stuttgart",
                    "Systemische Psychotherapie Stuttgart",
                    "Martin-Luther-Straße 22 Stuttgart",
                    "Psychologe Stuttgart",
                    "Psychotherapeut Stuttgart",
                    "Ambulanz Stuttgart",
                    "Institutsambulanz Stuttgart",
                    "Kassenärztlich anerkannt Stuttgart",
                    "Systemische Therapie Stuttgart",
                    "Gruppentherapie Stuttgart",
                    "Einzeltherapie Stuttgart",
                    "Paarberatung Stuttgart",
                    "Familientherapie Stuttgart",
                    "70372 Stuttgart",
                    "Baden-Württemberg",
                    "Region Stuttgart",
                    "Zentral gelegen Stuttgart",
                    "Barrierefrei Stuttgart",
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
                content: `${stuttgartLocation.coordinates.latitude},${stuttgartLocation.coordinates.longitude}`,
            },
            {
                name: "ICBM",
                content: `${stuttgartLocation.coordinates.latitude}, ${stuttgartLocation.coordinates.longitude}`,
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
                    "Stuttgart",
                    "Systemische Therapie",
                    "Martin-Luther-Straße",
                ].join(", "),
            },
            {
                name: "format-detection",
                content: "telephone=yes",
            },
            {
                property: "business:contact_data:street_address",
                content: "Martin-Luther-Straße 22",
            },
            {
                property: "business:contact_data:locality",
                content: "Stuttgart",
            },
            {
                property: "business:contact_data:region",
                content: "Baden-Württemberg",
            },
            {
                property: "business:contact_data:postal_code",
                content: "70372",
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

const PsychotherapieAmbulanzStuttgart = () => {
    return (
        <div className="grid gap-2 bg-[#fff]">
            <MainSection section={heroSection} wide={2} index={0} ctaType={2} customClass="md:pb-10" />

            <section className="mx-auto mb-10 mt-5 flex w-screen max-w-6xl flex-col gap-8 p-4 md:-mt-8 md:mb-24 md:flex-row lg:pr-64">
                <div className="flex w-full flex-col items-start gap-4 md:text-lg">
                    <Heading text={"Psychotherapieambulanz Stuttgart"} size="text-lg" mdSize="md:text-xl" />

                    <div className="-mt-5 grid md:gap-1">
                        <span>Systemica Ambulanz</span>
                        <span>Martin-Luther-Straße 22</span>
                        <span>70372 Stuttgart</span>
                    </div>

                    <NavLink
                        href="https://www.google.com/maps/place/Systemica+Institut/@48.8060975,9.2207097,17z/data=!3m2!4b1!5s0x4799c51727f6364b:0x6074bf69e7295c26!4m6!3m5!1s0x4799db8a23e9b907:0xe698f8a9825a2660!8m2!3d48.806094!4d9.2232846!16s%2Fg%2F11t8fgh80m?entry=ttu&g_ep=EgoyMDI1MDExNS4wIKXMDSoASAFQAw%3D%3D"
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

export default PsychotherapieAmbulanzStuttgart;
