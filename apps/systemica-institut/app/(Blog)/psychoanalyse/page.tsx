import MenuCTA from "@/components/header/menuCta";
import BlogTemplate from "../BlogTemplate";
import { blog } from "./data";

import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
const seoData = createSEO({
    title: "Psychoanalyse - Freud und psychoanalytische Therapie | Systemica Institut",
    description:
        "Begründer der Psychoanalyse ist der Wiener Nervenarzt Sigmund Freud. Erfahren Sie alles über psychoanalytische Theorie, Therapie und Wirkweise der Psychoanalyse.",
    canonical: `${seoConfig.siteUrl}/psychoanalyse`,
    openGraph: {
        title: "Psychoanalyse - Freud und psychoanalytische Therapie",
        description:
            "Begründer der Psychoanalyse ist der Wiener Nervenarzt Sigmund Freud. Sein Interesse wurde geweckt, als Freuds ärztlicher Kollege Josef Breuer von der Heilung einer hysterischen Patientin berichtete.",
        type: "article",
        url: `${seoConfig.siteUrl}/psychoanalyse`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/blogs/psychoanalyse.jpg`,
                width: 800,
                height: 600,
                alt: "Psychoanalyse",
            },
        ],
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Article",
            "@id": `${seoConfig.siteUrl}/psychoanalyse#article`,
            headline: "Psychoanalyse",
            description:
                "Begründer der Psychoanalyse ist der Wiener Nervenarzt Sigmund Freud. Sein Interesse wurde geweckt, als Freuds ärztlicher Kollege Josef Breuer von der Heilung einer hysterischen Patientin durch eine sogenannte Redekur berichtete.",
            image: `${seoConfig.siteUrl}/images/blogs/psychoanalyse.jpg`,
            datePublished: "2024-04-25T00:00:00Z",
            dateModified: "2024-04-25T00:00:00Z",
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
                "@id": `${seoConfig.siteUrl}/psychoanalyse`,
            },
            keywords: [
                "Psychoanalyse",
                "Sigmund Freud",
                "Josef Breuer",
                "Tiefenpsychologie",
                "Übertragungsneurose",
                "Psychodynamische Theorie",
                "Ödipuskomplex",
                "Heinz Kohut",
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
                    name: "Psychoanalyse",
                    item: `${seoConfig.siteUrl}/psychoanalyse`,
                },
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const Psychoanalyse = () => {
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

export default Psychoanalyse;
