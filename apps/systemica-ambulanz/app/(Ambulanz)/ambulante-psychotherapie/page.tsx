import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/utils/seo";
import type { Metadata } from "next";

import MainSection from "@/components/custom/MainSection";
import { gridSectionsData, heroSection } from "./data";
import SectionComponentSwitch from "@/components/custom/SectionComponentSwitch";

const getSEOData = () => {
    const title = "Ambulante Psychotherapie - Psychischen Problemen Begegnen";
    const description =
        "Ambulante Psychotherapie ist eine besondere Form der zwischenmenschlichen Arbeitsbeziehung zur Behandlung psychischer Probleme. Systemische Therapie als Einzel- oder Gruppentherapie.";
    const canonical = `${seoConfig.siteUrl}/ambulante-psychotherapie`;

    return createSEO({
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
                "@type": "MedicalBusiness",
                "@id": `${canonical}#medical-business`,
                name: seoConfig.businessInfo.name,
                description: description,
                url: canonical,
                medicalSpecialty: ["Psychotherapy", "Psychology", "Mental Health", "Systemische Therapie"],
                paymentAccepted: ["Insurance", "Gesetzliche Krankenversicherung", "Private Krankenversicherung"],
                hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Ambulante Psychotherapie Services",
                    itemListElement: [
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Systemische Psychotherapie für Erwachsene",
                                description:
                                    "Ambulante psychotherapeutische Behandlung mit systemisch fundierten Ansätzen",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Einzeltherapie",
                                description: "Individuelle psychotherapeutische Behandlung im Einzelsetting",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "MedicalProcedure",
                                name: "Gruppentherapie",
                                description: "Psychotherapeutische Behandlung in der Gruppe",
                            },
                        },
                    ],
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
                        name: "Ambulante Psychotherapie",
                        item: canonical,
                    },
                ],
            },
        ],
    });
};

const seoData = getSEOData();
export const metadata = seoData.metadata;

const AmbulantePsychotherapie = () => {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
            <div className="grid gap-2 bg-[#fff]">
                <MainSection section={heroSection} wide={2} index={0} ctaType={2} customClass="md:mb-3" />

                <SectionComponentSwitch gridSectionsData={gridSectionsData} />
            </div>
        </>
    );
};

export default AmbulantePsychotherapie;
