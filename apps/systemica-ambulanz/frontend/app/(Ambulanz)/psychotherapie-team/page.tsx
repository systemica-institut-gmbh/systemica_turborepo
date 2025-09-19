import { generateMetadataFactory } from "@rrfo/seo/nextjs";
import { seoConfig } from "@/utils/seo";
import type { Metadata } from "next";
import Image from "next/image";

import Heading from "@/components/custom/Heading";
import { heroSectionData } from "./data";
import PsychotherapieTeamTabSections from "./TabSections";
import MenuCTA from "@/components/header/menuCta";

const currYear = new Date().getFullYear();

// Create the metadata generator using the factory
export const generateMetadata: (
    props: {
        params: { [key: string]: string | string[] };
        searchParams: { [key: string]: string | string[] | undefined };
    },
    parent: any
) => Promise<Metadata> = generateMetadataFactory(async ({ params, searchParams }) => {
    const title = `Best Psychotherapie Team | Systemica Ambulanz ${currYear}`;
    const description =
        "Unser Psychotherapie Team für Ihre psychotherapeutische Behandlung umfasst Psychologische Psychotherapeut:innen in Aus- und Weiterbildung. Bei uns sind Sie in guten Händen.";
    const canonical = `${seoConfig.siteUrl}/psychotherapie-team`;

    return {
        title,
        description,
        canonical,
        openGraph: {
            title,
            description,
            type: "website",
            url: canonical,
            images: [
                {
                    url: `${seoConfig.siteUrl}/images/people/systemica-trio.png`,
                    width: 1200,
                    height: 630,
                    alt: "Systemica Psychotherapie Team",
                },
            ],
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
                name: `${seoConfig.businessInfo.name} - Psychotherapie Team`,
                description: description,
                url: canonical,
                medicalSpecialty: ["Psychotherapy", "Psychology", "Mental Health", "Systemische Therapie"],
                paymentAccepted: ["Insurance", "Gesetzliche Krankenversicherung", "Private Krankenversicherung"],
                employee: [
                    {
                        "@type": "Person",
                        name: "Henriette Reincke",
                        jobTitle: "Psychotherapeutin in Ausbildung (PiA)",
                        worksFor: {
                            "@id": `${seoConfig.siteUrl}#organization`,
                        },
                        workLocation: {
                            "@type": "Place",
                            name: "Karlsruhe",
                            address: {
                                "@type": "PostalAddress",
                                addressLocality: "Karlsruhe",
                                addressCountry: "DE",
                            },
                        },
                        hasCredential: [
                            {
                                "@type": "EducationalOccupationalCredential",
                                credentialCategory: "Psychotherapeut in Ausbildung",
                                description: "Postgraduale Ausbildung zur Psychotherapeutin",
                            },
                        ],
                    },
                ],
                hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Psychotherapy Team Services",
                    itemListElement: [
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Evidenzbasierte Psychotherapie",
                                description:
                                    "Hochwertige psychotherapeutische Behandlung durch erfahrene Therapeut:innen",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Supervidierte Therapie",
                                description:
                                    "Alle Therapien werden durch erfahrene Psychotherapeut:innen engmaschig supervidiert",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Individuelle Behandlung",
                                description:
                                    "Anpassung der Behandlung an individuelle Bedürfnisse und Herausforderungen",
                            },
                        },
                    ],
                },
                areaServed: [
                    {
                        "@type": "City",
                        name: "Ulm",
                    },
                    {
                        "@type": "City",
                        name: "Karlsruhe",
                    },
                    {
                        "@type": "City",
                        name: "Stuttgart",
                    },
                ],
            },
            {
                "@context": "https://schema.org",
                "@type": "EducationalOrganization",
                "@id": `${canonical}#training-organization`,
                name: "Systemica Institut - Ausbildungsstätte",
                description:
                    "Staatlich anerkanntes Aus-, Fort- und Weiterbildungsinstitut für Systemische Psychotherapie",
                url: "https://systemica-institut.de/",
                accreditation: [
                    {
                        "@type": "EducationalOrganization",
                        name: "Staatlich anerkannte Ausbildungsstätte",
                        description:
                            "Staatlich anerkannte Ausbildungsstätte nach § 6 des Psychotherapeutengesetzes (PsychThG)",
                        accreditingBody: "Regierungspräsidium Stuttgart",
                    },
                ],
                offers: {
                    "@type": "EducationalOccupationalProgram",
                    name: "Postgraduale Ausbildung zur Psychotherapeutin",
                    description: "Ausbildung von Psycholog:innen zu approbierten Psychotherapeut:innen",
                    educationalCredentialAwarded: "Approbation als Psychotherapeut:in",
                },
            },
            {
                "@context": "https://schema.org",
                "@type": "ContactPoint",
                "@id": `${canonical}#team-contact`,
                name: "Team Kontakt - Frau Haase",
                telephone: seoConfig.businessInfo.telephone,
                email: "kontakt@systemica-institut.de",
                contactType: "Team Information",
                availableLanguage: "German",
                areaServed: "DE",
                hoursAvailable: [
                    {
                        "@type": "OpeningHoursSpecification",
                        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                        opens: "08:00",
                        closes: "18:00",
                    },
                ],
                description: "Kontakt für Fragen zum Psychotherapie Team und Karrieremöglichkeiten",
            },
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
                        name: "Psychotherapie Team",
                        description: "Professionelles Team von Psychotherapeut:innen in Aus- und Weiterbildung",
                    },
                    {
                        "@type": "Thing",
                        name: "Systemische Therapie",
                        description: "Evidenzbasierte systemische Psychotherapie",
                    },
                    {
                        "@type": "Thing",
                        name: "Supervision",
                        description: "Engmaschige Supervision durch erfahrene Psychotherapeut:innen",
                    },
                ],
                mentions: [
                    {
                        "@type": "Service",
                        name: "Psychotherapie für Erwachsene",
                        url: `${seoConfig.siteUrl}/psychotherapie-fur-erwachsene`,
                    },
                    {
                        "@type": "Service",
                        name: "Psychotherapie für Kinder und Jugendliche",
                        url: `${seoConfig.siteUrl}/psychotherapie-fur-kinder-und-jugendliche`,
                    },
                    {
                        "@type": "Service",
                        name: "Beratung und Therapie für Paare und Familien",
                        url: `${seoConfig.siteUrl}/beratung-und-therapie-fur-paare-und-familien`,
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
                        name: "Psychotherapie Team",
                        item: canonical,
                    },
                ],
            },
        ],
    };
});

const PsychotherapieTeam = () => {
    return (
        <div>
            <MenuCTA />

            <section className={`bg-[#f8f9fa] px-4 md:-mt-8 md:pt-6`}>
                <div className="mx-auto grid gap-4 md:flex md:max-w-6xl md:justify-start md:pl-4">
                    <div className="mx-auto ml-auto max-w-4xl text-center md:w-[40%] md:text-left">
                        <Heading text={heroSectionData.title} />

                        <p className="mb-4 leading-[1.6] md:mb-6 md:pb-10 lg:text-lg">{heroSectionData.text}</p>
                    </div>

                    <div className="grid items-end justify-end">
                        <Image src={heroSectionData.image} alt="systemica trio" className="w-full" />
                    </div>
                </div>
            </section>

            <div className="bg-[#fff]">
                <PsychotherapieTeamTabSections />
            </div>
        </div>
    );
};

export default PsychotherapieTeam;
