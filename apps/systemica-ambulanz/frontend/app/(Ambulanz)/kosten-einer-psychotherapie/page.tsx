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
    const title = "Kosten Einer Psychotherapie | Systemica Ambulanz";
    const description =
        "Die Kosten einer Psychotherapie wird bei psychischem Krankheitswert durch alle gesetzlichen und privaten Krankenkassen getragen. Systemische Therapie wird vollständig übernommen.";
    const canonical = `${seoConfig.siteUrl}/kosten-einer-psychotherapie`;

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
                    url: `${seoConfig.siteUrl}/images/photos/abacus.png`,
                    width: 1200,
                    height: 630,
                    alt: "Kosten einer Psychotherapie bei Systemica Ambulanz",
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
                "@type": "FAQPage",
                "@id": `${canonical}#faq`,
                mainEntity: [
                    {
                        "@type": "Question",
                        name: "Werden die Kosten von der Krankenkasse übernommen?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Ja, die Kosten für eine Psychotherapie werden von allen gesetzlichen und privaten Krankenkassen übernommen. Wir sind durch die Kassenärztliche Vereinigung Baden-Württemberg zur Abrechnung mit Krankenversicherten ermächtigt.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Benötige ich eine Überweisung?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Nein, Sie brauchen keine Überweisung einer ärztlich tätigen Kolleg:in. Für Ihren Termin benötigen gesetzlich krankenversicherte Patient:innen lediglich Ihre elektronische Gesundheitskarte.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Was kostet eine private Psychotherapie?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Für privatversicherte Patient:innen können die Kosten je nach vereinbartem Tarif variieren. In der Regel wird jedoch der Großteil der Aufwendungen übernommen. Unsere Honorarrechnungen erfolgen nach der Gebührenordnung für Psychotherapeuten (GOP).",
                        },
                    },
                ],
            },
            {
                "@context": "https://schema.org",
                "@type": "Service",
                "@id": `${canonical}#cost-info`,
                name: "Psychotherapie Kostenberatung",
                description: description,
                provider: {
                    "@id": `${seoConfig.siteUrl}#organization`,
                },
                offers: [
                    {
                        "@type": "Offer",
                        name: "Gesetzlich Krankenversicherte",
                        description: "Vollständige Kostenübernahme durch alle gesetzlichen Krankenkassen",
                        priceSpecification: {
                            "@type": "PriceSpecification",
                            priceCurrency: "EUR",
                            price: "0",
                            description: "Keine Kosten für Patient:innen",
                        },
                    },
                    {
                        "@type": "Offer",
                        name: "Privat Krankenversicherte",
                        description: "Kostenübernahme je nach Tarif, meist vollständige Erstattung",
                        priceSpecification: {
                            "@type": "PriceSpecification",
                            priceCurrency: "EUR",
                            description: "Nach GOP (Gebührenordnung für Psychotherapeuten)",
                        },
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
                        name: "Kosten einer Psychotherapie",
                        item: canonical,
                    },
                ],
            },
        ],
    };
});

const KostenEinerPsychotherapie = () => {
    return (
        <div className="grid gap-2 bg-[#fff]">
            <MainSection
                section={heroSection}
                wide={2}
                index={0}
                customClass="md:[&_.image-div]:mt-2 pb-6 md:pb-5 md:mb-2"
            />

            <div className="-mt-4 md:mt-0">
                <SectionComponentSwitch gridSectionsData={gridSectionsData} />
            </div>

            <div className="mt-10 md:mt-32">
                <SectionFooter />
            </div>
        </div>
    );
};

export default KostenEinerPsychotherapie;
