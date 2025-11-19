import { generateMetadataFactory } from "@rrfo/seo/nextjs";
import { seoConfig } from "@/utils/seo";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import Heading from "@/components/custom/Heading";
import Tables from "./Tables";
import externalLinkIcon from "@/public/images/icons/external-link.svg";

// Create the metadata generator using the factory
export const generateMetadata: (
    props: {
        params: { [key: string]: string | string[] };
        searchParams: { [key: string]: string | string[] | undefined };
    },
    parent: any
) => Promise<Metadata> = generateMetadataFactory(async ({ params, searchParams }) => {
    const title = "Akute Psychische Notfälle Und Krisen | Systemica Ambulanz";
    const description =
        "Psychische Notfälle | Falls Sie dringend Hilfe benötigen, haben wir Ihnen wichtige Notfallnummern zusammengestellt. In akuten Krisen können Sie auch 112 wählen. Telefonseelsorge: 0800 111 0 111.";
    const canonical = `${seoConfig.siteUrl}/akute-psychische-notfalle-und-krisen`;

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
                "@type": "WebPage",
                "@id": `${canonical}#webpage`,
                name: title,
                description: description,
                url: canonical,
                about: [
                    {
                        "@type": "Thing",
                        name: "Psychische Notfälle",
                        description: "Akute psychische Krisen und Notfallsituationen",
                    },
                    {
                        "@type": "Thing",
                        name: "Krisenintervention",
                        description: "Sofortige Hilfe bei psychischen Notfällen",
                    },
                    {
                        "@type": "Thing",
                        name: "Notfallnummern",
                        description: "Telefonische Hilfe in Krisensituationen",
                    },
                ],
                mainEntity: {
                    "@type": "ItemList",
                    name: "Notfallkontakte für psychische Krisen",
                    description: "Übersicht der wichtigsten Kontaktmöglichkeiten bei psychischen Notfällen",
                    itemListElement: [
                        {
                            "@type": "ContactPoint",
                            name: "Telefonseelsorge (evangelisch)",
                            telephone: "0800 111 0 111",
                            contactType: "Crisis Support",
                            availableLanguage: "German",
                            areaServed: "DE",
                            hoursAvailable: {
                                "@type": "OpeningHoursSpecification",
                                dayOfWeek: [
                                    "Monday",
                                    "Tuesday",
                                    "Wednesday",
                                    "Thursday",
                                    "Friday",
                                    "Saturday",
                                    "Sunday",
                                ],
                                opens: "00:00",
                                closes: "23:59",
                            },
                            description: "Kostenfreie telefonische Krisenberatung rund um die Uhr",
                        },
                        {
                            "@type": "ContactPoint",
                            name: "Telefonseelsorge (katholisch)",
                            telephone: "0800 111 0 222",
                            contactType: "Crisis Support",
                            availableLanguage: "German",
                            areaServed: "DE",
                            hoursAvailable: {
                                "@type": "OpeningHoursSpecification",
                                dayOfWeek: [
                                    "Monday",
                                    "Tuesday",
                                    "Wednesday",
                                    "Thursday",
                                    "Friday",
                                    "Saturday",
                                    "Sunday",
                                ],
                                opens: "00:00",
                                closes: "23:59",
                            },
                            description: "Kostenfreie telefonische Krisenberatung rund um die Uhr",
                        },
                        {
                            "@type": "ContactPoint",
                            name: "Notarzt/Rettungsdienst",
                            telephone: "112",
                            contactType: "Emergency",
                            availableLanguage: "German",
                            areaServed: "DE",
                            hoursAvailable: {
                                "@type": "OpeningHoursSpecification",
                                dayOfWeek: [
                                    "Monday",
                                    "Tuesday",
                                    "Wednesday",
                                    "Thursday",
                                    "Friday",
                                    "Saturday",
                                    "Sunday",
                                ],
                                opens: "00:00",
                                closes: "23:59",
                            },
                            description: "Notfall-Rettungsdienst für lebensbedrohliche Situationen",
                        },
                    ],
                },
            },
            {
                "@context": "https://schema.org",
                "@type": "MedicalBusiness",
                "@id": `${canonical}#crisis-services`,
                name: "Krisendienste in Baden-Württemberg",
                description:
                    "Spezialisierte Krisendienste für psychische Notfälle in den Regionen Ulm, Stuttgart und Karlsruhe",
                url: canonical,
                medicalSpecialty: ["Psychiatry", "Crisis Intervention", "Emergency Mental Health"],
                areaServed: [
                    {
                        "@type": "City",
                        name: "Ulm",
                        address: {
                            "@type": "PostalAddress",
                            addressLocality: "Ulm",
                            addressCountry: "DE",
                        },
                    },
                    {
                        "@type": "City",
                        name: "Stuttgart",
                        address: {
                            "@type": "PostalAddress",
                            addressLocality: "Stuttgart",
                            addressCountry: "DE",
                        },
                    },
                    {
                        "@type": "City",
                        name: "Karlsruhe",
                        address: {
                            "@type": "PostalAddress",
                            addressLocality: "Karlsruhe",
                            addressCountry: "DE",
                        },
                    },
                ],
                hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Krisenhilfe Services",
                    itemListElement: [
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Akute Krisenintervention",
                                description: "Sofortige professionelle Hilfe bei psychischen Notfällen",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "Service",
                                name: "Telefonische Krisenberatung",
                                description: "Kostenfreie telefonische Unterstützung in Krisensituationen",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Psychiatrische Notfallversorgung",
                                description: "Medizinische Notfallbehandlung bei akuten psychischen Krisen",
                            },
                        },
                    ],
                },
            },
            {
                "@context": "https://schema.org",
                "@type": "HowTo",
                "@id": `${canonical}#crisis-help`,
                name: "Hilfe bei psychischen Krisen finden",
                description: "Schritt-für-Schritt Anleitung zur Hilfe bei psychischen Notfällen",
                step: [
                    {
                        "@type": "HowToStep",
                        name: "Bei akuter Lebensgefahr",
                        text: "Wählen Sie sofort 112 für den Notarzt/Rettungsdienst",
                    },
                    {
                        "@type": "HowToStep",
                        name: "Bei psychischen Krisen",
                        text: "Kontaktieren Sie die Telefonseelsorge unter 0800 111 0 111 oder 0800 111 0 222",
                    },
                    {
                        "@type": "HowToStep",
                        name: "Lokale Krisendienste",
                        text: "Nutzen Sie die regionalen Krisendienste in Ulm, Stuttgart oder Karlsruhe",
                    },
                    {
                        "@type": "HowToStep",
                        name: "Weitere Hilfe",
                        text: "Informieren Sie sich über zusätzliche Hilfsmöglichkeiten online",
                    },
                ],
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
                        name: "Akute psychische Notfälle und Krisen",
                        item: canonical,
                    },
                ],
            },
        ],
    };
});

const AkutePsychischeNotfalleUndKrisen = () => {
    return (
        <div className="-mt-10 mb-14 bg-[#fff] pt-10 md:-mt-16 md:mb-20 md:pt-10">
            <section className="mx-auto mt-5 flex w-screen max-w-6xl grid-cols-9 flex-col gap-8 p-4 md:grid md:text-lg">
                <Heading
                    text={"Akute psychische Notfälle und Krisen"}
                    size="text-3xl col-start-1 col-span-6"
                    mdSize="md:text-[2.6rem] md:w-[130%]"
                />

                <p className="col-span-5 row-start-2 -mt-6 mb-6 sm:mb-1 sm:mt-0">
                    Im Folgenden haben wir für Sie verschiedene Kontaktmöglichkeiten für akute psychische Notfälle und
                    Krisen zusammengestellt. Alle Telefonnummern und Chatangebote sind in der Regel kostenfrei für Sie
                    verfügbar.
                </p>

                <Tables />

                <div className="col-span-5 row-start-4 md:mb-10 md:mt-10">
                    <p>Weitere Möglichkeiten zur Hilfe finden Sie unter:</p>
                    <Link
                        href={"https://seelenchaos.de/selbsthilfe-und-psyche/notfallnummern-psyche/"}
                        className="text-[#1e9091]"
                    >
                        https://seelenchaos.de/selbsthilfe-und-psyche/notfallnummern-psyche/
                        <span>
                            <Image src={externalLinkIcon} alt="external link icon" className="inline-block" />
                        </span>
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default AkutePsychischeNotfalleUndKrisen;
