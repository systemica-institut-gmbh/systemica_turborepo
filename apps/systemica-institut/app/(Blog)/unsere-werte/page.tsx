import MenuCTA from "@/components/header/menuCta";
import BlogTemplate from "../BlogTemplate";
import { blog } from "./data";

import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
const seoData = createSEO({
    title: "Unsere Werte - Kernwerte des Systemica Instituts | Systemica Institut",
    description:
        "Die Kernwerte des Systemica Instituts: Offenheit, Diversität, dialogorientierte Lehre, Transparenz und Fairness. Erfahren Sie, was uns als Bildungseinrichtung ausmacht.",
    canonical: `${seoConfig.siteUrl}/unsere-werte`,
    openGraph: {
        title: "Unsere Werte - Kernwerte des Systemica Instituts",
        description:
            "Werte formen Menschen und bestimmen unser Verhalten. Bei Systemica richten wir unser Handeln an den Kernwerten Offenheit, Diversität, dialogorientierte Lehre, Transparenz und Fairness aus.",
        type: "article",
        url: `${seoConfig.siteUrl}/unsere-werte`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/blogs/unsere-werte.jpg`,
                width: 800,
                height: 600,
                alt: "Unsere Werte",
            },
        ],
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Article",
            "@id": `${seoConfig.siteUrl}/unsere-werte#article`,
            headline: "Unsere Werte",
            description:
                "Werte formen Menschen. Sie bestimmen unser Verhalten und prägen unser Zusammenleben. Bei Systemica richten wir unser Handeln an den folgenden Kernwerten aus, die uns als Kompass und Richtschnur dienen.",
            image: `${seoConfig.siteUrl}/images/blogs/unsere-werte.jpg`,
            datePublished: "2023-03-03T00:00:00Z",
            dateModified: "2023-03-03T00:00:00Z",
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
                "@id": `${seoConfig.siteUrl}/unsere-werte`,
            },
            keywords: [
                "Systemica Werte",
                "Offenheit und Interesse",
                "Diversität",
                "Dialogorientierte Lehre",
                "Transparenz",
                "Fairness",
                "Institutsphilosophie",
                "Weiterbildungskultur",
                "Lernumfeld",
                "Mitspracherecht",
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
                    name: "Unsere Werte",
                    item: `${seoConfig.siteUrl}/unsere-werte`,
                },
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const UnsereWerte = () => {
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

export default UnsereWerte;
