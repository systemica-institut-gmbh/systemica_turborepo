import MenuCTA from "@/components/header/menuCta";
import BlogTemplate from "../BlogTemplate";
import { blog } from "./data";

import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
const seoData = createSEO({
    title: "Unterschiede Psychologe Psychotherapeut Psychiater - Überblick | Systemica Institut",
    description:
        "Unterschiede zwischen Psychologe, Psychotherapeut und Psychiater: Leistungsspektrum, beruflicher Werdegang und Nutzung von Psychopharmaka. Alle wichtigen Informationen im Überblick.",
    canonical: `${seoConfig.siteUrl}/unterschiede-psychologe-psychotherapeut`,
    openGraph: {
        title: "Unterschiede Psychologe Psychotherapeut Psychiater - Überblick",
        description:
            "In Deutschland existieren zahlreiche Begriffe für Berufsgruppen in der psychischen Gesundheitsversorgung. Erfahren Sie die wichtigsten Unterschiede zwischen Psychologe, Psychotherapeut und Psychiater.",
        type: "article",
        url: `${seoConfig.siteUrl}/unterschiede-psychologe-psychotherapeut`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/blogs/unterschiede-psychologe-psychotherapeut.jpg`,
                width: 800,
                height: 600,
                alt: "Unterschiede Psychologe Psychotherapeut",
            },
        ],
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Article",
            "@id": `${seoConfig.siteUrl}/unterschiede-psychologe-psychotherapeut#article`,
            headline: "Unterschiede Psychologe Psychotherapeut",
            description:
                "In Deutschland existieren zahlreiche Begriffe für Berufsgruppen, die mit Patient:innen arbeiten, die mit schwierigem psychischem Erleben und Verhalten zu kämpfen haben.",
            image: `${seoConfig.siteUrl}/images/blogs/unterschiede-psychologe-psychotherapeut.jpg`,
            datePublished: "2023-10-11T00:00:00Z",
            dateModified: "2023-10-11T00:00:00Z",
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
                "@id": `${seoConfig.siteUrl}/unterschiede-psychologe-psychotherapeut`,
            },
            keywords: [
                "Unterschiede Psychologe Psychotherapeut",
                "Psychiater vs Psychotherapeut",
                "Leistungsspektrum Psychologe",
                "Heilkundliche Psychotherapie",
                "Richtlinienverfahren",
                "Psychopharmaka",
                "Beruflicher Werdegang Psychotherapeut",
                "Kostenübernahme Krankenkasse",
                "Systemische Therapie",
                "Verhaltenstherapie",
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
                    name: "Unterschiede Psychologe Psychotherapeut",
                    item: `${seoConfig.siteUrl}/unterschiede-psychologe-psychotherapeut`,
                },
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const UnterschiedePsychologePsychotherapeut = () => {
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

export default UnterschiedePsychologePsychotherapeut;
