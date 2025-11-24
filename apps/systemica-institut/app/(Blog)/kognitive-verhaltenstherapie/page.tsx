import MenuCTA from "@/components/header/menuCta";
import BlogTemplate from "../BlogTemplate";
import { blog } from "./data";

import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
const seoData = createSEO({
    title: "Kognitive Verhaltenstherapie - Definition und Anwendung | Systemica Institut",
    description:
        "Kognitive Verhaltenstherapie (KVT) ist eine Erweiterung der verhaltensorientierten Sichtweise. Erfahren Sie alles über Kognitionen, Techniken und therapeutische Anwendung der KVT.",
    canonical: `${seoConfig.siteUrl}/kognitive-verhaltenstherapie`,
    openGraph: {
        title: "Kognitive Verhaltenstherapie - Definition und Anwendung",
        description:
            "Kognitive Verhaltenstherapie (KVT) ist eine Erweiterung der verhaltensorientierten Sichtweise, die sich aus der Kognitiven Wende in den 1960er Jahren entwickelt hat.",
        type: "article",
        url: `${seoConfig.siteUrl}/kognitive-verhaltenstherapie`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/blogs/kognitive-verhaltenstherapie.jpg`,
                width: 800,
                height: 600,
                alt: "Kognitive Verhaltenstherapie",
            },
        ],
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Article",
            "@id": `${seoConfig.siteUrl}/kognitive-verhaltenstherapie#article`,
            headline: "Kognitive Verhaltenstherapie",
            description:
                "Kognitive Verhaltenstherapie (KVT) ist eine Erweiterung der verhaltensorientierten Sichtweise, die sich aus der Kognitiven Wende in den 1960er Jahren entwickelt hat. Im Zentrum der KVT stehen dabei sogenannte Kognitionen.",
            image: `${seoConfig.siteUrl}/images/blogs/kognitive-verhaltenstherapie.jpg`,
            datePublished: "2023-05-01T00:00:00Z",
            dateModified: "2023-05-01T00:00:00Z",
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
                "@id": `${seoConfig.siteUrl}/kognitive-verhaltenstherapie`,
            },
            keywords: [
                "Kognitive Verhaltenstherapie",
                "KVT",
                "Kognitionen",
                "Verhaltenstherapie",
                "Spaltentechnik",
                "Aaron Beck",
                "Albert Ellis",
                "Donald Meichenbaum",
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
                    name: "Kognitive Verhaltenstherapie",
                    item: `${seoConfig.siteUrl}/kognitive-verhaltenstherapie`,
                },
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const KognitiveVerhaltenstherapie = () => {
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

export default KognitiveVerhaltenstherapie;
