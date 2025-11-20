import MenuCTA from "@/components/header/menuCta";
import BlogTemplate from "../BlogTemplate";
import { blog } from "./data";

import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";

const seoData = createSEO({
    title: "Analytische Psychotherapie - Unterschiede zur Tiefenpsychologie | Systemica Institut",
    description:
        "Analytische Psychotherapie ist eine Anwendungsform der Psychoanalyse mit eigenen Zielkriterien. Erfahren Sie die Unterschiede zur tiefenpsychologisch fundierten Therapie, Krankheitsbilder und Ablauf.",
    canonical: `${seoConfig.siteUrl}/analytische-psychotherapie`,
    openGraph: {
        title: "Analytische Psychotherapie - Unterschiede zur Tiefenpsychologie",
        description:
            "Analytische Psychotherapie als Anwendungsform der Psychoanalyse. Unterschiede zur tiefenpsychologisch fundierten Therapie und Behandlungsablauf.",
        type: "article",
        url: `${seoConfig.siteUrl}/analytische-psychotherapie`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/blogs/analytische-psychotherapie.jpg`,
                width: 800,
                height: 600,
                alt: "Analytische Psychotherapie",
            },
        ],
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Article",
            "@id": `${seoConfig.siteUrl}/analytische-psychotherapie#article`,
            headline: "Analytische Psychotherapie",
            description:
                "Analytische Psychotherapie stellt eine Anwendungsform der Psychoanalyse mit eigenen Zielkriterien dar, die ausschließlich zur Behandlung von psychischen Krankheiten eingesetzt wird.",
            image: `${seoConfig.siteUrl}/images/blogs/analytische-psychotherapie.jpg`,
            datePublished: "2024-08-27T00:00:00Z",
            dateModified: "2024-08-27T00:00:00Z",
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
                "Analytische Psychotherapie",
                "Psychoanalyse",
                "Tiefenpsychologie",
                "Regression",
                "Übertragung",
                "Persönlichkeitsstörungen",
                "Psychodynamische Therapie",
            ],
        },
        {
            "@context": "https://schema.org",
            "@type": "MedicalTherapy",
            "@id": `${seoConfig.siteUrl}/analytische-psychotherapie#therapy`,
            name: "Analytische Psychotherapie",
            description:
                "Psychotherapeutisches Verfahren basierend auf psychoanalytischen Konzepten zur Behandlung von psychischen Krankheiten",
            therapyType: "Psychotherapie",
            duration: "240-300 Sitzungen",
            frequency: "Bis zu 3 Sitzungen pro Woche",
            indication: [
                "Sich wiederholende infantile Konfliktmuster",
                "Persönlichkeitsstörungen",
                "Chronifizierte Depressionen",
                "Chronifizierte Ängste",
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const AnalytischePsychotherapie = () => {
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

export default AnalytischePsychotherapie;
