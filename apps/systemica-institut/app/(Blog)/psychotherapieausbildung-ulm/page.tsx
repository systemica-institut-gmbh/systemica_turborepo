import MenuCTA from "@/components/header/menuCta";
import BlogTemplate from "../BlogTemplate";
import { blog } from "./data";

import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
const seoData = createSEO({
    title: "Psychotherapieausbildung Ulm - Systemisch-integrative Ausbildung | Systemica Institut",
    description:
        "Sie möchten in Ulm eine systemisch-integrative Psychotherapieausbildung absolvieren? Systemica ist eine staatlich anerkannte Ausbildungsstätte für Psychologische Psychotherapie und Kinder- und Jugendlichenpsychotherapie.",
    canonical: `${seoConfig.siteUrl}/psychotherapieausbildung-ulm`,
    openGraph: {
        title: "Psychotherapieausbildung Ulm - Systemisch-integrative Ausbildung",
        description:
            "Sie möchten in Ulm eine systemisch-integrative Psychotherapieausbildung absolvieren? Systemica ist eine durch Regierungspräsidium Baden-Württemberg staatlich anerkannte Ausbildungsstätte.",
        type: "article",
        url: `${seoConfig.siteUrl}/psychotherapieausbildung-ulm`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/blogs/psychotherapieausbildung-ulm.jpg`,
                width: 800,
                height: 600,
                alt: "Psychotherapieausbildung Ulm",
            },
        ],
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Article",
            "@id": `${seoConfig.siteUrl}/psychotherapieausbildung-ulm#article`,
            headline: "Psychotherapieausbildung Ulm",
            description:
                "Sie möchten in Ulm eine systemisch-integrative Psychotherapieausbildung absolvieren? Systemica ist eine durch Regierungspräsidium Baden-Württemberg staatlich anerkannte Ausbildungsstätte.",
            image: `${seoConfig.siteUrl}/images/blogs/psychotherapieausbildung-ulm.jpg`,
            datePublished: "2023-02-28T00:00:00Z",
            dateModified: "2023-02-28T00:00:00Z",
            author: {
                "@type": "Organization",
                name: seoConfig.businessInfo.name,
                url: seoConfig.siteUrl,
            },
            publisher: {
                "@type": "Organization",
                name: seoConfig.businessInfo.name,
                logo: {
                    "@type": "ImageObject",
                    url: `${seoConfig.siteUrl}/images/logos/systemica-white.svg`,
                },
            },
            mainEntityOfPage: {
                "@type": "WebPage",
                "@id": `${seoConfig.siteUrl}/psychotherapieausbildung-ulm`,
            },
            keywords: [
                "Psychotherapieausbildung Ulm",
                "Regierungspräsidium Baden-Württemberg",
                "Landespsychotherapeutenkammer Baden-Württemberg",
                "Systemisch-integrative Ausbildung",
                "Praktische Ausbildung",
                "Lehrpraxen",
                "Zusatzqualifizierungen",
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
                    name: "Blog",
                    item: `${seoConfig.siteUrl}/blog`,
                },
                {
                    "@type": "ListItem",
                    position: 3,
                    name: "Psychotherapieausbildung Ulm",
                    item: `${seoConfig.siteUrl}/psychotherapieausbildung-ulm`,
                },
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const PsychotherapieausbildungUlm = () => {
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

export default PsychotherapieausbildungUlm;
