import MenuCTA from "@/components/header/menuCta";
import BlogTemplate from "../BlogTemplate";
import { blog } from "./data";
import { Metadata } from "next";
import { createMetadata } from "@rrfo/seo/nextjs";
import { seoConfig } from "@/config/seo";
export const weiterbildungPsychotherapieMetadata: Metadata = createMetadata({
    title: "Weiterbildung Psychotherapie - Für alle Berufsgruppen | Systemica Institut",
    description:
        "Weiterbildung Psychotherapie für Psychologen, Pädagogen und Ärzte. Systemica bietet qualifizierte Aus- und Weiterbildung in systemischer Therapie für verschiedene Berufsgruppen.",
    canonical: `${seoConfig.siteUrl}/weiterbildung-psychotherapie`,
    openGraph: {
        title: "Weiterbildung Psychotherapie - Für alle Berufsgruppen",
        description:
            "Die Weiterbildung Psychotherapie richtet sich an psychologische, pädagogische und ärztliche Kolleg:innen, die sich psychotherapeutisch aus-, fort- und weiterbilden lassen möchten.",
        type: "article",
        url: `${seoConfig.siteUrl}/weiterbildung-psychotherapie`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/blogs/weiterbildung-psychotherapie.jpg`,
                width: 800,
                height: 600,
                alt: "Weiterbildung Psychotherapie",
            },
        ],
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Article",
            "@id": `${seoConfig.siteUrl}/weiterbildung-psychotherapie#article`,
            headline: "Weiterbildung Psychotherapie",
            description:
                "Die Weiterbildung Psychotherapie richtet sich an psychologische, pädagogische und ärztliche Kolleg:innen, die sich psychotherapeutisch aus-, fort- und weiterbilden lassen möchten.",
            image: `${seoConfig.siteUrl}/images/blogs/weiterbildung-psychotherapie.jpg`,
            datePublished: "2025-01-31T00:00:00Z",
            dateModified: "2025-01-31T00:00:00Z",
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
                "@id": `${seoConfig.siteUrl}/weiterbildung-psychotherapie`,
            },
            keywords: [
                "Weiterbildung Psychotherapie",
                "Psychotherapie Weiterbildung Ärzte",
                "Fachpsychotherapie Weiterbildung",
                "Zusatzbezeichnung Psychotherapie",
                "Fortbildung Psychotherapeuten",
                "Systemische Therapie Weiterbildung",
                "Psychiatrie und Psychotherapie",
                "Psychosomatik und Psychotherapie",
                "Neuropsychologie Weiterbildung",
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
                    name: "Weiterbildung Psychotherapie",
                    item: `${seoConfig.siteUrl}/weiterbildung-psychotherapie`,
                },
            ],
        },
    ],
});
const WeiterbildungPsychotherapie = () => {
    return (
        <div className="bg-[#fff] md:[&_p]:text-lg">
            <MenuCTA />
            <BlogTemplate blog={blog} />
        </div>
    );
};

export default WeiterbildungPsychotherapie;
