import MenuCTA from "@/components/header/menuCta";
import BlogTemplate from "../BlogTemplate";
import { blog } from "./data";

import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
const seoData = createSEO({
    title: "Psychotherapie Studium - Aufbau, Inhalte und Voraussetzungen | Systemica Institut",
    description:
        "Das Psychotherapie Studium wurde mit der Reform des Psychotherapeutengesetzes gegen Ende des Jahres 2020 möglich. Erfahren Sie alles über Aufbau, Inhalte, NC und Weiterbildung.",
    canonical: `${seoConfig.siteUrl}/psychotherapie-studium`,
    openGraph: {
        title: "Psychotherapie Studium - Aufbau, Inhalte und Voraussetzungen",
        description:
            "Das Psychotherapie Studium wurde mit der Reform des Psychotherapeutengesetzes gegen Ende des Jahres 2020 möglich. Damit wurden zentrale Forderungen des Berufsstandes aufgenommen.",
        type: "article",
        url: `${seoConfig.siteUrl}/psychotherapie-studium`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/blogs/psychotherapie-studium.jpg`,
                width: 800,
                height: 600,
                alt: "Psychotherapie Studium",
            },
        ],
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Article",
            "@id": `${seoConfig.siteUrl}/psychotherapie-studium#article`,
            headline: "Psychotherapie Studium",
            description:
                "Das Psychotherapie Studium wurde mit der Reform des Psychotherapeutengesetzes (PsychThG) gegen Ende des Jahres 2020 möglich. Damit wurden zentrale Forderungen des Berufsstandes hinsichtlich eines einheitlichen Zugangsweges für den Beruf der Psychotherapeut:in aufgenommen.",
            image: `${seoConfig.siteUrl}/images/blogs/psychotherapie-studium.jpg`,
            datePublished: "2023-02-19T00:00:00Z",
            dateModified: "2023-02-19T00:00:00Z",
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
                "@id": `${seoConfig.siteUrl}/psychotherapie-studium`,
            },
            keywords: [
                "Psychotherapie Studium",
                "Psychotherapeutengesetz",
                "PsychThG",
                "PsychThApprO",
                "Approbationsprüfung",
                "Polyvalenter Bachelor",
                "Klinische Psychologie",
                "Fachpsychotherapie Weiterbildung",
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
                    name: "Psychotherapie Studium",
                    item: `${seoConfig.siteUrl}/psychotherapie-studium`,
                },
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const PsychotherapieStudium = () => {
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

export default PsychotherapieStudium;
