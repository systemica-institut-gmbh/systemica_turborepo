import MenuCTA from "@/components/header/menuCta";
import BlogTemplate from "../BlogTemplate";
import { blog } from "./data";

import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";

const seoData = createSEO({
    title: "Ausbildung zum Psychotherapeuten - Erwachsene & Kinder/Jugendliche | Systemica Institut",
    description:
        "Wer in Deutschland die Ausbildung zum Psychotherapeuten absolvieren möchte, muss ein psychologisches oder pädagogisches Studium haben. Erfahren Sie alles über die Ausbildung für Erwachsene und Kinder/Jugendliche.",
    canonical: `${seoConfig.siteUrl}/ausbildung-zum-psychotherapeuten`,
    openGraph: {
        title: "Ausbildung zum Psychotherapeuten - Erwachsene & Kinder/Jugendliche",
        description:
            "Ausbildung zum Psychotherapeuten für Erwachsene oder Kinder und Jugendliche. Voraussetzungen, Ablauf und Unterschiede der Ausbildungswege.",
        type: "article",
        url: `${seoConfig.siteUrl}/ausbildung-zum-psychotherapeuten`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/blogs/ausbildung-zum-psychotherapeuten.jpg`,
                width: 800,
                height: 600,
                alt: "Ausbildung zum Psychotherapeuten",
            },
        ],
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Article",
            "@id": `${seoConfig.siteUrl}/ausbildung-zum-psychotherapeuten#article`,
            headline: "Ausbildung zum Psychotherapeuten",
            description:
                "Wer in Deutschland die Ausbildung zum Psychotherapeuten absolvieren möchte, muss ein psychologisches oder einschlägig pädagogisches Studium absolviert haben.",
            image: `${seoConfig.siteUrl}/images/blogs/ausbildung-zum-psychotherapeuten.jpg`,
            datePublished: "2024-05-19T00:00:00Z",
            dateModified: "2024-05-19T00:00:00Z",
            author: {
                "@type": "Organization",
                name: seoConfig.businessInfo.name,
            },
            publisher: {
                "@type": "Organization",
                name: seoConfig.businessInfo.name,
                logo: {
                    "@type": "ImageObject",
                    url: `${seoConfig.siteUrl}/images/logos/systemica-white.svg`,
                },
            },
            keywords: [
                "Psychotherapeut Ausbildung",
                "Psychologische Psychotherapie",
                "Kinder- und Jugendlichenpsychotherapie",
                "Verhaltenstherapie",
                "Systemische Therapie",
                "Analytische Psychotherapie",
                "Tiefenpsychologie",
            ],
        },
        {
            "@context": "https://schema.org",
            "@type": "Course",
            "@id": `${seoConfig.siteUrl}/ausbildung-zum-psychotherapeuten#course`,
            name: "Ausbildung zum Psychotherapeuten",
            description: "Postgraduale Ausbildung zur Psychotherapeut:in für Erwachsene oder Kinder und Jugendliche",
            provider: {
                "@type": "EducationalOrganization",
                name: seoConfig.businessInfo.name,
            },
            teaches: [
                "Psychologische Psychotherapie für Erwachsene",
                "Kinder- und Jugendlichenpsychotherapie",
                "Verhaltenstherapie",
                "Systemische Therapie",
                "Analytische Psychotherapie",
                "Tiefenpsychologisch fundierte Therapie",
            ],
            coursePrerequisites: ["Psychologiestudium mit klinischer Psychologie", "Pädagogikstudium"],
            availableUntil: "2032-12-31",
        },
    ],
});

export const metadata = seoData.metadata;

const AusbildungZumPsychotherapeuten = () => {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
            <div className="bg-[#fff] md:[&_p]:text-lg">
                <MenuCTA />

                <BlogTemplate blog={blog} />
            </div>
        </>
    );
};

export default AusbildungZumPsychotherapeuten;
