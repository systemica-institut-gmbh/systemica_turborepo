import MenuCTA from "@/components/header/menuCta";
import BlogTemplate from "../BlogTemplate";
import { blog } from "./data";

import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
const seoData = createSEO({
    title: "Weiterbildung als Psychotherapeut - Altes vs. Neues Recht | Systemica Institut",
    description:
        "Weiterbildung als Psychotherapeut: Unterschiede zwischen altem und neuem Recht. Ausbildung zur Psychologischen Psychotherapie vs. Fachpsychotherapie Weiterbildung.",
    canonical: `${seoConfig.siteUrl}/weiterbildung-als-psychotherapeut`,
    openGraph: {
        title: "Weiterbildung als Psychotherapeut - Altes vs. Neues Recht",
        description:
            "Wer in Deutschland Psychotherapeut werden möchte, muss ein Studium der Psychotherapie, Psychologie, Pädagogik oder Humanmedizin absolviert haben. Verschiedene Zugangswege je nach Studienstart.",
        type: "article",
        url: `${seoConfig.siteUrl}/weiterbildung-als-psychotherapeut`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/blogs/weiterbildung-als-psychotherapeut.jpg`,
                width: 800,
                height: 600,
                alt: "Weiterbildung als Psychotherapeut",
            },
        ],
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Article",
            "@id": `${seoConfig.siteUrl}/weiterbildung-als-psychotherapeut#article`,
            headline: "Weiterbildung als Psychotherapeut",
            description:
                "Wer in Deutschland Psychotherapeut:in werden möchte, muss entweder ein Studium der Psychotherapie, der Psychologie, der Pädagogik oder der Humanmedizin absolviert haben.",
            image: `${seoConfig.siteUrl}/images/blogs/weiterbildung-als-psychotherapeut.jpg`,
            datePublished: "2023-08-11T00:00:00Z",
            dateModified: "2023-08-11T00:00:00Z",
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
                "@id": `${seoConfig.siteUrl}/weiterbildung-als-psychotherapeut`,
            },
            keywords: [
                "Weiterbildung als Psychotherapeut",
                "Psychotherapieausbildung",
                "Fachpsychotherapie Weiterbildung",
                "Altes Recht Psychotherapie",
                "Neues Recht Psychotherapie",
                "Psychologische Psychotherapie",
                "Kinder- und Jugendlichenpsychotherapie",
                "Approbation",
                "Fachkunde",
                "PsychThG Reform",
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
                    name: "Weiterbildung als Psychotherapeut",
                    item: `${seoConfig.siteUrl}/weiterbildung-als-psychotherapeut`,
                },
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const WeiterbildungAlsPsychotherapeut = () => {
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

export default WeiterbildungAlsPsychotherapeut;
