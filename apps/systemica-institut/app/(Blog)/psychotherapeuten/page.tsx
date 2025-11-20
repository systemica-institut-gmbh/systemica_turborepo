import MenuCTA from "@/components/header/menuCta";
import BlogTemplate from "../BlogTemplate";
import { blog } from "./data";

import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
const seoData = createSEO({
    title: "Psychotherapeuten - Ausbildung, Gehalt und Voraussetzungen | Systemica Institut",
    description:
        "Wenn Sie in Deutschland Psychotherapeut werden möchten, stehen Ihnen hierfür verschiedene Möglichkeiten für die Psychotherapeuten Ausbildung zur Verfügung. Erfahren Sie alles über Voraussetzungen, Gehalt und Ausbildungswege.",
    canonical: `${seoConfig.siteUrl}/psychotherapeuten`,
    openGraph: {
        title: "Psychotherapeuten - Ausbildung, Gehalt und Voraussetzungen",
        description:
            "Wenn Sie in Deutschland Psychotherapeut werden möchten, stehen Ihnen hierfür verschiedene Möglichkeiten für die Psychotherapeuten Ausbildung zur Verfügung.",
        type: "article",
        url: `${seoConfig.siteUrl}/psychotherapeuten`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/blogs/psychotherapeuten.jpg`,
                width: 800,
                height: 600,
                alt: "Psychotherapeuten",
            },
        ],
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Article",
            "@id": `${seoConfig.siteUrl}/psychotherapeuten#article`,
            headline: "Psychotherapeuten",
            description:
                "Wenn Sie in Deutschland Psychotherapeut werden möchten, stehen Ihnen hierfür verschiedene Möglichkeiten für die Psychotherapeuten Ausbildung zur Verfügung. Die generelle Bedingung ist jedoch immer ein absolviertes Studium.",
            image: `${seoConfig.siteUrl}/images/blogs/psychotherapeuten.jpg`,
            datePublished: "2024-06-28T00:00:00Z",
            dateModified: "2024-06-28T00:00:00Z",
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
                "@id": `${seoConfig.siteUrl}/psychotherapeuten`,
            },
            keywords: [
                "Psychotherapeuten",
                "Psychotherapeuten Ausbildung",
                "Psychotherapeuten Gehalt",
                "Psychologe",
                "Pädagoge",
                "Richtlinienverfahren",
                "Therapeut-Patient-Beziehung",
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
                    name: "Psychotherapeuten",
                    item: `${seoConfig.siteUrl}/psychotherapeuten`,
                },
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const Psychotherapeuten = () => {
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

export default Psychotherapeuten;
