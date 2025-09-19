import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import { generateMetadataFactory } from "@rrfo/seo/nextjs";
import { seoConfig } from "@/utils/seo";

import { metroFont } from "@/utils/fonts";
import CustomLayout from "@/components/CustomLayout";

const inter = Inter({ subsets: ["latin"], variable: "--font-body" });

const currYear = new Date().getFullYear();

// SEO Metadata Generation for Home Page
export const generateMetadata: (
    props: {
        params: { [key: string]: string | string[] };
        searchParams: { [key: string]: string | string[] | undefined };
    },
    parent: any
) => Promise<Metadata> = generateMetadataFactory(async ({ params, searchParams }) => {
    const title = `Ambulante Psychotherapie ${currYear} | Systemische Therapie Ulm, Stuttgart, Karlsruhe | Systemica Ambulanz`;
    const description =
        "Ambulante Psychotherapie mit Systemischer Therapie für Erwachsene, Kinder & Jugendliche. Kassenzulassung ✓ Online-Terminbuchung ✓ Standorte in Ulm, Stuttgart & Karlsruhe ✓ Jetzt Termin vereinbaren!";
    const canonical = seoConfig.siteUrl;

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
            // Primary Medical Organization Schema
            {
                "@context": "https://schema.org",
                "@type": "MedicalOrganization",
                "@id": `${canonical}#organization`,
                name: seoConfig.businessInfo.name,
                description:
                    "Systemisch fundierte ambulante Psychotherapie für Erwachsene, Kinder und Jugendliche mit Kassenzulassung",
                url: canonical,
                telephone: seoConfig.businessInfo.telephone,
                email: "info@systemica-ambulanz.de",
                foundingDate: "2020",
                address: {
                    "@type": "PostalAddress",
                    streetAddress: "Einsteinstraße 35",
                    addressLocality: "Ulm",
                    postalCode: "89077",
                    addressRegion: "Baden-Württemberg",
                    addressCountry: "DE",
                },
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
                    "Systemic Therapy",
                    "Adult Psychotherapy",
                    "Child and Adolescent Psychotherapy",
                    "Family Therapy",
                    "Couple Therapy",
                ],
                availableService: [
                    {
                        "@type": "MedicalTherapy",
                        name: "Systemische Einzeltherapie für Erwachsene",
                        description: "Ambulante psychotherapeutische Behandlung von Erwachsenen",
                        audience: {
                            "@type": "PeopleAudience",
                            suggestedMinAge: 18,
                        },
                    },
                    {
                        "@type": "MedicalTherapy",
                        name: "Kinder- und Jugendpsychotherapie",
                        description: "Systemische Psychotherapie für Kinder und Jugendliche",
                        audience: {
                            "@type": "PeopleAudience",
                            suggestedMinAge: 0,
                            suggestedMaxAge: 17,
                        },
                    },
                    {
                        "@type": "MedicalTherapy",
                        name: "Paar- und Familientherapie",
                        description: "Systemische Beratung und Therapie für Paare und Familien",
                        audience: {
                            "@type": "PeopleAudience",
                            audienceType: "Families and Couples",
                        },
                    },
                ],
                contactPoint: [
                    {
                        "@type": "ContactPoint",
                        contactType: "Patientenaufnahme",
                        telephone: "+49 731 718 862 42",
                        email: "info@systemica-ambulanz.de",
                        availableLanguage: ["de"],
                        hoursAvailable: {
                            "@type": "OpeningHoursSpecification",
                            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                            opens: "08:00",
                            closes: "18:00",
                        },
                    },
                    {
                        "@type": "ContactPoint",
                        contactType: "Online-Terminbuchung",
                        url: `${canonical}/patientinnenportal`,
                        availableLanguage: ["de"],
                        hoursAvailable: {
                            "@type": "OpeningHoursSpecification",
                            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                            opens: "00:00",
                            closes: "23:59",
                        },
                    },
                ],
                paymentAccepted: ["GKV", "PKV", "Selbstzahler"],
                currenciesAccepted: "EUR",
                priceRange: "€€",
                hasCredential: [
                    {
                        "@type": "EducationalOccupationalCredential",
                        credentialCategory: "Kassenzulassung",
                        recognizedBy: {
                            "@type": "Organization",
                            name: "Kassenärztliche Vereinigung Baden-Württemberg",
                        },
                    },
                ],
                memberOf: [
                    {
                        "@type": "Organization",
                        name: "Deutsche Gesellschaft für Systemische Therapie, Beratung und Familientherapie",
                    },
                ],
            },
            // Location schemas for each city
            {
                "@context": "https://schema.org",
                "@type": "MedicalBusiness",
                "@id": `${canonical}#ulm-location`,
                name: "Systemica Ambulanz Ulm",
                description: "Ambulante Psychotherapie in Ulm mit Systemischer Therapie",
                url: `${canonical}/psychotherapie-ambulanz-ulm`,
                telephone: "+49 731 718 862 42",
                address: {
                    "@type": "PostalAddress",
                    streetAddress: "Einsteinstraße 35",
                    addressLocality: "Ulm",
                    postalCode: "89077",
                    addressRegion: "Baden-Württemberg",
                    addressCountry: "DE",
                },
                geo: {
                    "@type": "GeoCoordinates",
                    latitude: 48.4011,
                    longitude: 9.9876,
                },
                openingHoursSpecification: [
                    {
                        "@type": "OpeningHoursSpecification",
                        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                        opens: "08:00",
                        closes: "18:00",
                    },
                ],
                medicalSpecialty: ["Systemic Therapy", "Adult Psychotherapy", "Child Psychotherapy"],
            },
            {
                "@context": "https://schema.org",
                "@type": "MedicalBusiness",
                "@id": `${canonical}#stuttgart-location`,
                name: "Systemica Ambulanz Stuttgart",
                description: "Ambulante Psychotherapie in Stuttgart mit Systemischer Therapie",
                url: `${canonical}/psychotherapie-ambulanz-stuttgart`,
                telephone: "+49 731 718 862 42",
                address: {
                    "@type": "PostalAddress",
                    addressLocality: "Stuttgart",
                    addressRegion: "Baden-Württemberg",
                    addressCountry: "DE",
                },
                medicalSpecialty: ["Systemic Therapy", "Adult Psychotherapy", "Child Psychotherapy"],
            },
            {
                "@context": "https://schema.org",
                "@type": "MedicalBusiness",
                "@id": `${canonical}#karlsruhe-location`,
                name: "Systemica Ambulanz Karlsruhe",
                description: "Ambulante Psychotherapie in Karlsruhe mit Systemischer Therapie",
                url: `${canonical}/psychotherapie-ambulanz-karlsruhe`,
                telephone: "+49 731 718 862 42",
                address: {
                    "@type": "PostalAddress",
                    addressLocality: "Karlsruhe",
                    addressRegion: "Baden-Württemberg",
                    addressCountry: "DE",
                },
                medicalSpecialty: ["Systemic Therapy", "Adult Psychotherapy", "Child Psychotherapy"],
            },
            // Website Schema
            {
                "@context": "https://schema.org",
                "@type": "WebSite",
                "@id": `${canonical}#website`,
                name: seoConfig.siteName,
                description: "Ambulante Psychotherapie mit Systemischer Therapie in Baden-Württemberg",
                url: canonical,
                inLanguage: "de-DE",
                publisher: {
                    "@type": "MedicalOrganization",
                    "@id": `${canonical}#organization`,
                },
                potentialAction: [
                    {
                        "@type": "SearchAction",
                        target: {
                            "@type": "EntryPoint",
                            urlTemplate: `${canonical}/search?q={search_term_string}`,
                        },
                        "query-input": "required name=search_term_string",
                    },
                    {
                        "@type": "ReserveAction",
                        target: {
                            "@type": "EntryPoint",
                            urlTemplate: `${canonical}/patientinnenportal`,
                        },
                        result: {
                            "@type": "Reservation",
                            name: "Psychotherapie Termin",
                        },
                    },
                ],
            },
            // WebPage Schema
            {
                "@context": "https://schema.org",
                "@type": "WebPage",
                "@id": `${canonical}#webpage`,
                url: canonical,
                name: title,
                description: description,
                inLanguage: "de-DE",
                isPartOf: {
                    "@type": "WebSite",
                    "@id": `${canonical}#website`,
                },
                about: [
                    {
                        "@type": "Thing",
                        name: "Ambulante Psychotherapie",
                        description: "Psychotherapeutische Behandlung im ambulanten Setting",
                    },
                    {
                        "@type": "Thing",
                        name: "Systemische Therapie",
                        description: "Systemisch-konstruktivistischer Therapieansatz",
                    },
                    {
                        "@type": "Thing",
                        name: "Kinder- und Jugendpsychotherapie",
                        description: "Spezialisierte Therapie für junge Patienten",
                    },
                ],
                mainEntity: {
                    "@type": "MedicalOrganization",
                    "@id": `${canonical}#organization`,
                },
                datePublished: "2020-01-01",
                dateModified: new Date().toISOString().split("T")[0],
                author: {
                    "@type": "Organization",
                    "@id": `${canonical}#organization`,
                },
            },
            // FAQ Schema for common questions
            {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: [
                    {
                        "@type": "Question",
                        name: "Wie kann ich einen Termin für Psychotherapie vereinbaren?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Sie können telefonisch unter 0731 718 862 42 einen Termin vereinbaren oder unser digitales Patientenportal nutzen. Dort können Sie direkt online einen Termin buchen.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Welche Therapieformen bieten Sie an?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Wir bieten Systemische Therapie als Einzel- oder Gruppentherapie für Erwachsene, Kinder und Jugendliche. Zusätzlich bieten wir Paar- und Familientherapie an.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Werden die Kosten von der Krankenkasse übernommen?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Ja, Systemische Therapie wird von allen gesetzlichen und privaten Krankenkassen übernommen. Wir haben die entsprechende Kassenzulassung.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "In welchen Städten haben Sie Standorte?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Wir haben Ambulanzen für Psychotherapie in Ulm, Stuttgart und Karlsruhe. Alle Standorte bieten das gleiche Spektrum an therapeutischen Leistungen.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Was ist Systemische Therapie?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Systemische Therapie ist ein anerkanntes Psychotherapieverfahren, das den Menschen in seinem sozialen Kontext betrachtet. Sie ist ressourcenorientiert und fokussiert auf Lösungen.",
                        },
                    },
                ],
            },
            // Service Area Schema
            {
                "@context": "https://schema.org",
                "@type": "Service",
                "@id": `${canonical}#psychotherapy-service`,
                name: "Ambulante Psychotherapie",
                description: "Systemische Psychotherapie für Erwachsene, Kinder und Jugendliche",
                provider: {
                    "@type": "MedicalOrganization",
                    "@id": `${canonical}#organization`,
                },
                serviceType: "Psychotherapy",
                areaServed: [
                    {
                        "@type": "State",
                        name: "Baden-Württemberg",
                        containsPlace: [
                            { "@type": "City", name: "Ulm" },
                            { "@type": "City", name: "Stuttgart" },
                            { "@type": "City", name: "Karlsruhe" },
                        ],
                    },
                ],
                hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Psychotherapie Leistungen",
                    itemListElement: [
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalService",
                                name: "Systemische Einzeltherapie",
                                description: "Einzeltherapie für Erwachsene mit systemischem Ansatz",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalService",
                                name: "Kinder- und Jugendtherapie",
                                description: "Altersgerechte systemische Therapie für junge Patienten",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalService",
                                name: "Paar- und Familientherapie",
                                description: "Systemische Beratung und Therapie für Familien",
                            },
                        },
                    ],
                },
            },
            // BreadcrumbList for homepage
            {
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                itemListElement: [
                    {
                        "@type": "ListItem",
                        position: 1,
                        name: "Home",
                        item: canonical,
                    },
                ],
            },
        ],
        additionalMetaTags: [
            {
                name: "keywords",
                content: [
                    "Ambulante Psychotherapie",
                    "Systemische Therapie",
                    "Psychotherapie Ulm",
                    "Psychotherapie Stuttgart",
                    "Psychotherapie Karlsruhe",
                    "Kinder Jugendpsychotherapie",
                    "Familientherapie",
                    "Paartherapie",
                    "Kassenzulassung Psychotherapie",
                    "Online Terminbuchung Psychotherapie",
                    "Systemica Ambulanz",
                    "Psychologe Ulm",
                    "Psychologe Stuttgart",
                    "Psychologe Karlsruhe",
                    "Psychotherapeut Ulm",
                    "Psychotherapeut Stuttgart",
                    "Psychotherapeut Karlsruhe",
                    "Baden-Württemberg Psychotherapie",
                    "Systemische Familientherapie",
                    "Gruppentherapie",
                    "Einzeltherapie",
                    "GKV PKV Psychotherapie",
                    "Patientenportal Psychotherapie",
                    `Psychotherapie ${currYear}`,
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
                content: "Ulm, Stuttgart, Karlsruhe, Baden-Württemberg",
            },
            {
                name: "geo.position",
                content: "48.4011;9.9876", // Ulm coordinates
            },
            {
                name: "ICBM",
                content: "48.4011, 9.9876",
            },
            {
                property: "business:contact_data:telephone",
                content: "+49 731 718 862 42",
            },
            {
                property: "business:contact_data:email",
                content: "info@systemica-ambulanz.de",
            },
            {
                property: "business:contact_data:region",
                content: "Baden-Württemberg",
            },
            {
                property: "business:contact_data:country_name",
                content: "Deutschland",
            },
            {
                name: "format-detection",
                content: "telephone=yes, email=yes",
            },
            {
                name: "theme-color",
                content: "#005859",
            },
            {
                name: "msapplication-TileColor",
                content: "#005859",
            },
            {
                property: "og:type",
                content: "website",
            },
            {
                property: "og:image:alt",
                content: "Systemica Ambulanz - Ambulante Psychotherapie in Ulm, Stuttgart und Karlsruhe",
            },
            {
                name: "twitter:image:alt",
                content: "Systemica Ambulanz - Ambulante Psychotherapie in Ulm, Stuttgart und Karlsruhe",
            },
            {
                name: "medical:service_type",
                content: "Ambulante Psychotherapie",
            },
            {
                name: "medical:specialty",
                content: "Systemische Therapie",
            },
            {
                name: "medical:insurance_accepted",
                content: "GKV, PKV, Selbstzahler",
            },
            {
                name: "medical:appointment_booking",
                content: "Online und Telefonisch",
            },
            {
                name: "service:areas",
                content: "Ulm, Stuttgart, Karlsruhe, Baden-Württemberg",
            },
            {
                name: "service:languages",
                content: "Deutsch",
            },
            {
                name: "google-site-verification",
                content: "your-google-verification-code", // Add your actual verification code
            },
            {
                name: "last-modified",
                content: new Date().toISOString().split("T")[0],
            },
        ],
        alternates: {
            canonical: canonical,
        },
        other: {
            "service-type": "Healthcare",
            "practice-type": "Ambulatory Care",
            "insurance-accepted": "GKV, PKV",
            "appointment-booking": "Online Available",
        },
    };
});

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="de">
            <head>
                <Script
                    type="module"
                    src="/systemica-components/components/components.esm.js"
                    strategy="beforeInteractive"
                />
                <Script
                    id="stencil-asset-path"
                    strategy="beforeInteractive"
                    dangerouslySetInnerHTML={{
                        __html: `window.stencil = window.stencil || {}; window.stencil.assetPath = '/systemica-components/';`,
                    }}
                />
            </head>
            <body
                className={`min-h-screen bg-[#fff] text-[#6f7680] ${inter.className} ${inter.variable} ${metroFont.variable}`}
                suppressHydrationWarning={true}
            >
                <CustomLayout>{children}</CustomLayout>
            </body>
        </html>
    );
}
