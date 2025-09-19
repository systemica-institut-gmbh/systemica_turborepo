import { generateMetadataFactory } from "@rrfo/seo/nextjs";
import { seoConfig } from "@/utils/seo";
import type { Metadata } from "next";

import Heading from "@/components/custom/Heading";

// Create the metadata generator using the factory
export const generateMetadata: (
    props: {
        params: { [key: string]: string | string[] };
        searchParams: { [key: string]: string | string[] | undefined };
    },
    parent: any
) => Promise<Metadata> = generateMetadataFactory(async ({ params, searchParams }) => {
    const title = "Patient:innenportal | Systemica Ambulanz";
    const description =
        "Unsere Ambulanz für systemische Psychotherapie bietet Einzel- und Gruppenbehandlungen. Anerkannt durch alle gesetzlichen und privaten Krankenkassen. Patient:innenportal in Entwicklung.";
    const canonical = `${seoConfig.siteUrl}/patientinnenportal`;

    return {
        title,
        description,
        canonical,
        robots: "noindex,follow", // Don't index "under construction" pages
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
                "@type": "WebApplication",
                "@id": `${canonical}#web-application`,
                name: "Systemica Patient:innenportal",
                description: "Digitales Patient:innenportal für Terminvereinbarungen und Patientenservice",
                url: canonical,
                applicationCategory: "HealthApplication",
                applicationSubCategory: "PatientPortal",
                operatingSystem: "Web Browser",
                provider: {
                    "@id": `${seoConfig.siteUrl}#organization`,
                },
                featureList: ["Online Terminvereinbarung", "Digitale Patientenaufnahme", "Therapietermin Management"],
                applicationSuite: "Systemica Ambulanz Services",
                inLanguage: "de-DE",
                offers: {
                    "@type": "Offer",
                    price: "0",
                    priceCurrency: "EUR",
                    description: "Kostenfreie Nutzung für Patient:innen",
                },
            },
            {
                "@context": "https://schema.org",
                "@type": "MedicalBusiness",
                "@id": `${canonical}#patient-services`,
                name: `${seoConfig.businessInfo.name} - Patient:innenservice`,
                description: description,
                url: canonical,
                medicalSpecialty: ["Psychotherapy", "Psychology", "Mental Health", "Systemische Therapie"],
                paymentAccepted: ["Insurance", "Gesetzliche Krankenversicherung", "Private Krankenversicherung"],
                hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Digital Patient Services",
                    itemListElement: [
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "Service",
                                name: "Online Terminvereinbarung",
                                description: "Digitale Terminvereinbarung für psychotherapeutische Behandlungen",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "Service",
                                name: "Patient:innenaufnahme",
                                description: "Digitale Aufnahme neuer Patient:innen in unsere Ambulanz",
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
                "@type": "ContactPoint",
                "@id": `${canonical}#contact-alternative`,
                telephone: seoConfig.businessInfo.telephone,
                email: seoConfig.businessInfo.email,
                contactType: "Patient Registration",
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
                description: "Alternative Kontaktmöglichkeit während der Portalentwicklung",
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
                        name: "Patient:innenportal",
                        item: canonical,
                    },
                ],
            },
        ],
    };
});

const SystemicaLogoVideo = () => {
    return (
        <video width="full" autoPlay loop muted preload="none">
            <source src="/videos/systemicaWhiteVideoLogo.mp4" type="video/mp4" />
            Your browser does not support the video tag.
        </video>
    );
};

const Patientinnenportal = () => {
    return (
        <div className="grid gap-2 bg-[#fff]">
            <section className="mx-auto max-w-6xl">
                <div className="mx-auto">
                    <SystemicaLogoVideo />
                </div>

                <div className="mx-auto mb-20 grid max-w-[22rem] gap-6 text-center text-lg md:-mt-20">
                    <Heading text={"In Umsetzung"} size="text-[2.6rem]" mdSize="md:pt-10" />
                    <p>Diese Funktion wird derzeit überarbeitet und wird in Kürze zur Vefügung stehen.</p>
                </div>
            </section>
        </div>
    );
};

export default Patientinnenportal;
