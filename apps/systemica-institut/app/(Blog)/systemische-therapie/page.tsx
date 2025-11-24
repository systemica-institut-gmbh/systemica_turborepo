import MenuCTA from "@/components/header/menuCta";
import BlogTemplate from "../BlogTemplate";
import { blog } from "./data";

import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
const seoData = createSEO({
    title: "Systemische Therapie - Ressourcenorientierte Psychotherapie | Systemica Institut",
    description:
        "Systemische Therapie ist ein konsequent ressourcenorientiert- und lösungsorientiertes wissenschaftlich anerkanntes psychotherapeutisches Verfahren. Erfahren Sie alles über Methoden, Menschenbild und Unterschiede zu anderen Verfahren.",
    canonical: `${seoConfig.siteUrl}/systemische-therapie`,
    openGraph: {
        title: "Systemische Therapie - Ressourcenorientierte Psychotherapie",
        description:
            "Systemische Therapie ist ein konsequent ressourcenorientiert- und lösungsorientiertes wissenschaftlich anerkanntes psychotherapeutisches Verfahren, das andere Sichtweisen auf Probleme und Wirklichkeitskonstruktionen ermöglicht.",
        type: "article",
        url: `${seoConfig.siteUrl}/systemische-therapie`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/blogs/systemische-therapie.jpg`,
                width: 800,
                height: 600,
                alt: "Systemische Therapie",
            },
        ],
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Article",
            "@id": `${seoConfig.siteUrl}/systemische-therapie#article`,
            headline: "Systemische Therapie",
            description:
                "Systemische Therapie, alternativ auch Systemtherapie oder Systemische Psychotherapie ist ein konsequent ressourcenorientiert- und lösungsorientiertes wissenschaftlich anerkanntes psychotherapeutisches Verfahren.",
            image: `${seoConfig.siteUrl}/images/blogs/systemische-therapie.jpg`,
            datePublished: "2023-07-09T00:00:00Z",
            dateModified: "2023-07-09T00:00:00Z",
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
                "@id": `${seoConfig.siteUrl}/systemische-therapie`,
            },
            keywords: [
                "Systemische Therapie",
                "Systemtherapie",
                "Systemische Psychotherapie",
                "Ressourcenorientiert",
                "Lösungsorientiert",
                "Interaktion",
                "Kommunikation",
                "Biopsychosoziales System",
                "Problemdeterminiertes System",
                "Reframing",
                "Genogramm",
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
                    name: "Systemische Therapie",
                    item: `${seoConfig.siteUrl}/systemische-therapie`,
                },
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const SystemischeTherapie = () => {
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

export default SystemischeTherapie;
