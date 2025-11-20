import MenuCTA from "@/components/header/menuCta";
import BlogTemplate from "../BlogTemplate";
import { blog } from "./data";

import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
const seoData = createSEO({
    title: "Verhaltenstherapie - Psychotherapeutisches Richtlinienverfahren | Systemica Institut",
    description:
        "Verhaltenstherapie ist ein wissenschaftlich fundiertes psychotherapeutisches Verfahren. Erfahren Sie alles über Methoden, dritte Welle, Menschenbild und verhaltenstherapeutische Übungen.",
    canonical: `${seoConfig.siteUrl}/verhaltenstherapie`,
    openGraph: {
        title: "Verhaltenstherapie - Psychotherapeutisches Richtlinienverfahren",
        description:
            "Verhaltenstherapie betrachtet den Menschen als sich selbst steuerndes, aktives und planvoll handelndes Individuum. Maladaptives Verhalten kann in therapeutischen Sitzungen umgelernt werden.",
        type: "article",
        url: `${seoConfig.siteUrl}/verhaltenstherapie`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/blogs/verhaltenstherapie.jpg`,
                width: 800,
                height: 600,
                alt: "Verhaltenstherapie",
            },
        ],
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Article",
            "@id": `${seoConfig.siteUrl}/verhaltenstherapie#article`,
            headline: "Verhaltenstherapie",
            description:
                "Verhaltenstherapie ist ein psychotherapeutisches Richtlinienverfahren, dass den Menschen als ein sich selbst steuerndes, aktives und planvoll handelndes Individuum auffasst.",
            image: `${seoConfig.siteUrl}/images/blogs/verhaltenstherapie.jpg`,
            datePublished: "2024-10-29T00:00:00Z",
            dateModified: "2024-10-29T00:00:00Z",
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
                "@id": `${seoConfig.siteUrl}/verhaltenstherapie`,
            },
            keywords: [
                "Verhaltenstherapie",
                "Kognitive Verhaltenstherapie",
                "Dritte Welle Verhaltenstherapie",
                "CBASP",
                "DBT",
                "MBCT",
                "Verhaltenstherapeutische Übungen",
                "Exposition",
                "Kognitive Umstrukturierung",
                "ABC-Modell",
                "Spaltentechnik",
                "Psychoedukation",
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
                    name: "Verhaltenstherapie",
                    item: `${seoConfig.siteUrl}/verhaltenstherapie`,
                },
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const Verhaltenstherapie = () => {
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

export default Verhaltenstherapie;
