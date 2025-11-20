import MenuCTA from "@/components/header/menuCta";
import BlogTemplate from "../BlogTemplate";
import { blog } from "./data";

import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
const seoData = createSEO({
    title: "Systemische Beratung - Definition, Methoden und Arbeitsfelder | Systemica Institut",
    description:
        "Systemische Beratung umfasst ein breites Spektrum an zu bearbeitenden Anliegen mittels systemischer Methoden und Techniken. Erfahren Sie alles über Grundhaltungen, Menschenbild und Arbeitsfelder.",
    canonical: `${seoConfig.siteUrl}/systemische-beratung`,
    openGraph: {
        title: "Systemische Beratung - Definition, Methoden und Arbeitsfelder",
        description:
            "Systemische Beratung umfasst ein breites Spektrum an zu bearbeitenden Anliegen, Auftragslagen und Vorgehensweisen üblicherweise von subklinischen Problemen und Herausforderungen mittels systemischer Methoden.",
        type: "article",
        url: `${seoConfig.siteUrl}/systemische-beratung`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/blogs/systemische-beratung.jpg`,
                width: 800,
                height: 600,
                alt: "Systemische Beratung",
            },
        ],
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Article",
            "@id": `${seoConfig.siteUrl}/systemische-beratung#article`,
            headline: "Systemische Beratung",
            description:
                "Systemische Beratung umfasst ein breites Spektrum an zu bearbeitenden Anliegen, Auftragslagen und Vorgehensweisen üblicherweise von subklinischen Problemen und Herausforderungen mittels systemischer Methoden und Techniken.",
            image: `${seoConfig.siteUrl}/images/blogs/systemische-beratung.jpg`,
            datePublished: "2025-04-25T00:00:00Z",
            dateModified: "2025-04-25T00:00:00Z",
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
                "@id": `${seoConfig.siteUrl}/systemische-beratung`,
            },
            keywords: [
                "Systemische Beratung",
                "Allparteilichkeit",
                "Neutralität",
                "Ressourcenorientierung",
                "Lösungsorientierung",
                "Genogramm",
                "Konstruktivismus",
                "Ehe-, Familien- und Lebensberatung",
                "Coaching",
                "Supervision",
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
                    name: "Systemische Beratung",
                    item: `${seoConfig.siteUrl}/systemische-beratung`,
                },
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const SystemischeBeratung = () => {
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

export default SystemischeBeratung;
