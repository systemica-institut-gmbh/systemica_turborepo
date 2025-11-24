import MenuCTA from "@/components/header/menuCta";
import BlogTemplate from "../BlogTemplate";
import { blog } from "./data";

import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";

const seoData = createSEO({
    title: "Fachpsychotherapie Weiterbildung - Was ist Fachpsychotherapie? | Systemica Institut",
    description:
        "Fachpsychotherapie bezeichnet die Erbringung psychotherapeutischer Leistungen nach bestandener fachpsychotherapeutischer Weiterbildung. Erfahren Sie alles über Gebiete, Bereiche und Ablauf der Weiterbildung.",
    canonical: `${seoConfig.siteUrl}/fachpsychotherapie-weiterbildung`,
    openGraph: {
        title: "Fachpsychotherapie Weiterbildung - Was ist Fachpsychotherapie?",
        description:
            "Fachpsychotherapie bezeichnet die Erbringung psychotherapeutischer Leistungen nach bestandener fachpsychotherapeutischer Weiterbildung. Der Goldstandard in der psychotherapeutischen Behandlung.",
        type: "article",
        url: `${seoConfig.siteUrl}/fachpsychotherapie-weiterbildung`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/blogs/fachpsychotherapie-weiterbildung.jpg`,
                width: 800,
                height: 600,
                alt: "Fachpsychotherapie Weiterbildung",
            },
        ],
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Article",
            "@id": `${seoConfig.siteUrl}/fachpsychotherapie-weiterbildung#article`,
            headline: "Fachpsychotherapie Weiterbildung",
            description:
                "Fachpsychotherapie bezeichnet die Erbringung psychotherapeutischer Leistungen nach bestandener fachpsychotherapeutischer Weiterbildung, die auch für die Niederlassung in der kassenärztlichen Versorgung qualifiziert.",
            image: `${seoConfig.siteUrl}/images/blogs/fachpsychotherapie-weiterbildung.jpg`,
            datePublished: "2024-09-18T00:00:00Z",
            dateModified: "2024-09-18T00:00:00Z",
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
                "@id": `${seoConfig.siteUrl}/fachpsychotherapie-weiterbildung`,
            },
            keywords: [
                "Fachpsychotherapie",
                "Weiterbildung",
                "Psychotherapeut",
                "Kassenärztliche Versorgung",
                "Psychotherapie für Erwachsene",
                "Psychotherapie für Kinder und Jugendliche",
                "Neuropsychologische Psychotherapie",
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
                    name: "Fachpsychotherapie Weiterbildung",
                    item: `${seoConfig.siteUrl}/fachpsychotherapie-weiterbildung`,
                },
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const Fachpsychotherapie = () => {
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

export default Fachpsychotherapie;
