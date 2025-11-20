import MenuCTA from "@/components/header/menuCta";
import BlogTemplate from "../BlogTemplate";
import { blog } from "./data";

import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
const seoData = createSEO({
    title: "Psychotherapieausbildung Karlsruhe - Systemisch-integrative Ausbildung | Systemica Institut",
    description:
        "Sie möchten in Karlsruhe eine systemisch-integrative Psychotherapieausbildung machen? Systemica ist ein staatlich anerkanntes Ausbildungsinstitut für Psychologische Psychotherapie und Kinder- und Jugendlichenpsychotherapie.",
    canonical: `${seoConfig.siteUrl}/psychotherapieausbildung-karlsruhe`,
    openGraph: {
        title: "Psychotherapieausbildung Karlsruhe - Systemisch-integrative Ausbildung",
        description:
            "Sie möchten in Karlsruhe eine systemisch-integrative Psychotherapieausbildung machen? Systemica ist ein staatlich anerkanntes Ausbildungsinstitut.",
        type: "article",
        url: `${seoConfig.siteUrl}/psychotherapieausbildung-karlsruhe`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/blogs/psychotherapieausbildung-karlsruhe.jpg`,
                width: 800,
                height: 600,
                alt: "Psychotherapieausbildung Karlsruhe",
            },
        ],
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Article",
            "@id": `${seoConfig.siteUrl}/psychotherapieausbildung-karlsruhe#article`,
            headline: "Psychotherapieausbildung Karlsruhe",
            description:
                "Sie möchten in Karlsruhe eine systemisch-integrative Psychotherapieausbildung machen? Systemica ist ein staatlich anerkanntes Ausbildungsinstitut, das die Ausbildung für Psychologische Psychotherapie für Erwachsene und die Kinder- und Jugendlichenpsychotherapie anbietet.",
            image: `${seoConfig.siteUrl}/images/blogs/psychotherapieausbildung-karlsruhe.jpg`,
            datePublished: "2023-08-20T00:00:00Z",
            dateModified: "2023-08-20T00:00:00Z",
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
                "@id": `${seoConfig.siteUrl}/psychotherapieausbildung-karlsruhe`,
            },
            keywords: [
                "Psychotherapieausbildung Karlsruhe",
                "Systemisch-integrative Ausbildung",
                "Landespsychotherapeutenkammer Baden-Württemberg",
                "Psychologische Psychotherapie",
                "Kinder- und Jugendlichenpsychotherapie",
                "PiA-freundlich",
                "Lehrpraxen",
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
                    name: "Psychotherapieausbildung Karlsruhe",
                    item: `${seoConfig.siteUrl}/psychotherapieausbildung-karlsruhe`,
                },
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const PsychotherapieausbildungKarlsruhe = () => {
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

export default PsychotherapieausbildungKarlsruhe;
