
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";

import MainSection from "@/components/custom/MainSection";
import { homeShadedSection, homeWhiteSections } from "./data";

const seoData = createSEO({
    title: "Fachpsychotherapie - Systemisch-integrative Weiterbildung | Systemica Institut",
    description:
        "Systemisch-integrative Fachpsychotherapeutische Weiterbildung bei Systemica. Programme für Erwachsene, Kinder & Jugendliche und Neuropsychologie.",
    canonical: `${seoConfig.siteUrl}/fachpsychotherapie`,
    openGraph: {
        title: "Fachpsychotherapie - Systemisch-integrative Weiterbildung",
        description:
            "Übersicht über alle Fachpsychotherapie-Programme bei Systemica: Erwachsene, Kinder & Jugendliche, Neuropsychologie und Kooperationsmöglichkeiten.",
        type: "website",
        url: `${seoConfig.siteUrl}/fachpsychotherapie`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/photos/robot-aid.png`,
                width: 800,
                height: 600,
                alt: "Fachpsychotherapie Übersicht",
            },
        ],
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${seoConfig.siteUrl}/fachpsychotherapie#webpage`,
            name: "Fachpsychotherapie",
            description: "Übersicht über alle Fachpsychotherapie-Programme bei Systemica",
            url: `${seoConfig.siteUrl}/fachpsychotherapie`,
            isPartOf: {
                "@type": "WebSite",
                "@id": `${seoConfig.siteUrl}#website`,
            },
            mainEntity: {
                "@type": "ItemList",
                name: "Fachpsychotherapie Programme",
                itemListElement: [
                    {
                        "@type": "ListItem",
                        position: 1,
                        item: {
                            "@type": "Course",
                            name: "Fachpsychotherapie für Erwachsene",
                            url: `${seoConfig.siteUrl}/fachpsychotherapie-fuer-erwachsene`,
                        },
                    },
                    {
                        "@type": "ListItem",
                        position: 2,
                        item: {
                            "@type": "Course",
                            name: "Fachpsychotherapie für Kinder und Jugendliche",
                            url: `${seoConfig.siteUrl}/fachpsychotherapie-fuer-kinder-und-jugendliche`,
                        },
                    },
                    {
                        "@type": "ListItem",
                        position: 3,
                        item: {
                            "@type": "Course",
                            name: "Fachpsychotherapie für Neuropsychologie",
                            url: `${seoConfig.siteUrl}/fachpsychotherapie-fuer-neuropsychologie`,
                        },
                    },
                ],
            },
            keywords: [
                "Fachpsychotherapie",
                "Systemische Therapie Weiterbildung",
                "Psychotherapeut werden",
                "Approbierte Psychotherapeuten",
                "Systemica Programme",
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const Fachpsychotherapie = () => {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
        <div className="bg-[#fff]">
            <div>
                {homeWhiteSections.map((section, index) => (
                    <MainSection
                        key={index}
                        section={section}
                        wide={2}
                        index={index}
                        customClasses={`${index !== 0 ? "pt-8 md:pt-1" : ""} mb-2`}
                    />
                ))}
            </div>

            <div className="mb-2 grid gap-2 bg-[#fff] md:grid-cols-2 md:[&_.image-div]:mt-0 md:[&_.image-div]:h-full md:[&_.image-div]:max-w-lg md:[&_section]:pt-4">
                {homeShadedSection.map((section, index) => (
                    <MainSection
                        key={index}
                        section={section}
                        index={index}
                        hasCta={false}
                        wide={index > 1 ? 2 : 1}
                        customClasses="pt-8 md:mb-0"
                    />
                ))}
            </div>
        </div>
        </>
    );
};

export default Fachpsychotherapie;
