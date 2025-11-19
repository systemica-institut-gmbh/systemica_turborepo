import { generateMetadataFactory } from "@rrfo/seo/nextjs";
import { seoConfig } from "@/utils/seo";
import type { Metadata } from "next";
import Link from "next/link";

import MainSection from "@/components/custom/MainSection";
import { formInputGroups, heroSection } from "./data";
import ContactForm from "@/components/custom/ContactForm";
import Heading from "@/components/custom/Heading";

// Create the metadata generator using the factory
export const generateMetadata: (
    props: {
        params: { [key: string]: string | string[] };
        searchParams: { [key: string]: string | string[] | undefined };
    },
    parent: any
) => Promise<Metadata> = generateMetadataFactory(async ({ params, searchParams }) => {
    const title = "Kontaktaufnahme Für Überweiser:innen | Systemica Ambulanz";
    const description =
        "Kontaktaufnahme für Überweiser:innen | Als ärztliche oder psychotherapeutische Kolleg:in können Sie an uns verweisen. Professionelle Kooperation im Gesundheitswesen.";
    const canonical = `${seoConfig.siteUrl}/kontaktaufnahme-fur-uberweiserinnen`;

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
                "@type": "ContactPage",
                "@id": `${canonical}#contact-page`,
                name: "Kontaktaufnahme für Überweiser:innen",
                description: description,
                url: canonical,
                mainEntity: {
                    "@type": "MedicalBusiness",
                    "@id": `${seoConfig.siteUrl}#organization`,
                    name: seoConfig.businessInfo.name,
                    telephone: seoConfig.businessInfo.telephone,
                    email: seoConfig.businessInfo.email,
                    contactPoint: [
                        {
                            "@type": "ContactPoint",
                            telephone: seoConfig.businessInfo.telephone,
                            email: seoConfig.businessInfo.email,
                            contactType: "Professional Referrals",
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
                        },
                    ],
                },
            },
            {
                "@context": "https://schema.org",
                "@type": "MedicalBusiness",
                "@id": `${canonical}#referral-service`,
                name: `${seoConfig.businessInfo.name} - Überweiserservice`,
                description: "Professioneller Überweiserservice für ärztliche und psychotherapeutische Kolleg:innen",
                url: canonical,
                medicalSpecialty: ["Psychotherapy", "Psychology", "Mental Health", "Systemische Therapie"],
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
                    {
                        "@type": "AdministrativeArea",
                        name: "Baden-Württemberg",
                    },
                ],
                hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Professional Referral Services",
                    itemListElement: [
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "Service",
                                name: "Psychotherapeutische Überweisungen",
                                description:
                                    "Aufnahme von Patient:innen durch ärztliche und psychotherapeutische Überweisungen",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "Service",
                                name: "Fachliche Kooperation",
                                description: "Professionelle Zusammenarbeit mit Kolleg:innen im Gesundheitswesen",
                            },
                        },
                    ],
                },
            },
            {
                "@context": "https://schema.org",
                "@type": "WebForm",
                "@id": `${canonical}#contact-form`,
                name: "Kontaktformular für Überweiser:innen",
                description: "Kontaktformular für ärztliche und psychotherapeutische Kolleg:innen",
                url: canonical,
                potentialAction: {
                    "@type": "CommunicateAction",
                    name: "Nachricht senden",
                    description: "Senden Sie uns eine Nachricht über unser Kontaktformular",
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
                        name: "Kontaktaufnahme für Überweiser:innen",
                        item: canonical,
                    },
                ],
            },
        ],
    };
});

const KontaktaufnahmeFurUberweiserinnen = () => {
    return (
        <div className="grid gap-2 bg-[#fff]">
            <MainSection section={heroSection} wide={1} index={0} ctaType={2} />

            <section className="mx-auto mt-5 w-full max-w-6xl gap-x-10 md:-mt-9 md:grid md:grid-cols-5 lg:gap-x-16">
                <div className="md:col-span-3">
                    <ContactForm btnText="Nachricht absenden" inputs={formInputGroups} bgColor="bg-[#fff]" />
                </div>

                <div className="-mt-6 p-4 md:col-span-2 md:mt-0">
                    <Heading text={"Wichtiger Hinweis"} size="text-lg" mdSize="md:text-2xl" />

                    <div className="mb-14 rounded-xl border border-[#d6d8dc] bg-[#f2f4f5] p-4 text-[#6f7680] md:mt-6 [&_a]:font-[500] [&_a]:text-[#1e9091]">
                        Um einen Termin für eine Therapie oder Beratung zu vereinbaren, können Sie unser{" "}
                        <Link href={"/patientinnenportal"}>digitales Patient:innenportal</Link> benutzen oder uns{" "}
                        <Link href={"tel:073171886242"}>telefonisch</Link> kontaktieren.
                    </div>
                </div>
            </section>
        </div>
    );
};

export default KontaktaufnahmeFurUberweiserinnen;
