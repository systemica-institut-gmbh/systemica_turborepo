import MenuCTA from "@/components/header/menuCta";
import BlogTemplate from "../BlogTemplate";
import { blog } from "./data";

import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
const seoData = createSEO({
    title: "Tiefenpsychologisch - Bedeutung & therapeutische Ansätze | Systemica Institut",
    description:
        "Was bedeutet tiefenpsychologisch? Erfahren Sie alles über tiefenpsychologische Arbeitsweisen, Interventionen und die historische Entwicklung von Freud bis heute.",
    canonical: `${seoConfig.siteUrl}/tiefenpsychologisch`,
    openGraph: {
        title: "Tiefenpsychologisch - Bedeutung & therapeutische Ansätze",
        description:
            "Tiefenpsychologisch bezieht sich auf tiefere Schichten des Bewusstseins und frühe Kindheitserfahrungen. Grundzüge tiefenpsychologischen Arbeitens und Verstehens.",
        type: "article",
        url: `${seoConfig.siteUrl}/tiefenpsychologisch`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/blogs/tiefenpsychologisch.jpg`,
                width: 800,
                height: 600,
                alt: "Tiefenpsychologisch",
            },
        ],
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Article",
            "@id": `${seoConfig.siteUrl}/tiefenpsychologisch#article`,
            headline: "Tiefenpsychologisch",
            description:
                "Der Ausdruck Tiefenpsychologie war schon Anfang des letzten Jahrhunderts in der Psychiatrie gebräuchlich. Freud griff ihn auf, um sein Forschungsinteresse von der vorherrschenden Bewusstseinspsychologie abzugrenzen.",
            image: `${seoConfig.siteUrl}/images/blogs/tiefenpsychologisch.jpg`,
            datePublished: "2024-09-30T00:00:00Z",
            dateModified: "2024-09-30T00:00:00Z",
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
                "@id": `${seoConfig.siteUrl}/tiefenpsychologisch`,
            },
            keywords: [
                "Tiefenpsychologisch",
                "Tiefenpsychologische Interventionen",
                "Klarifizieren",
                "Konfrontieren",
                "Deuten",
                "Psychoanalyse",
                "Analytische Therapie",
                "Individualpsychologie",
                "Strukturbezogene Therapie",
                "OPD",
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
                    name: "Tiefenpsychologisch",
                    item: `${seoConfig.siteUrl}/tiefenpsychologisch`,
                },
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const Tiefenpsychologisch = () => {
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

export default Tiefenpsychologisch;
