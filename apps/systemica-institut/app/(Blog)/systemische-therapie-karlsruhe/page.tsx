import MenuCTA from "@/components/header/menuCta";
import BlogTemplate from "../BlogTemplate";
import { blog } from "./data";

import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
const seoData = createSEO({
    title: "Systemische Therapie Karlsruhe - Aus- & Weiterbildung | Systemica Institut",
    description:
        "Systemische Therapie in Karlsruhe erlernen: Staatlich anerkannte Ausbildung zur Psychologischen Psychotherapie und Kinder- & Jugendlichenpsychotherapie. Systemisch-integrative Weiterbildung mit praktischen Elementen.",
    canonical: `${seoConfig.siteUrl}/systemische-therapie-karlsruhe`,
    openGraph: {
        title: "Systemische Therapie Karlsruhe - Aus- & Weiterbildung",
        description:
            "Systemische Therapie in Karlsruhe erlernen: Staatlich anerkannte Ausbildung zur Psychologischen Psychotherapie und Kinder- & Jugendlichenpsychotherapie bei Systemica.",
        type: "article",
        url: `${seoConfig.siteUrl}/systemische-therapie-karlsruhe`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/blogs/systemische-therapie-karlsruhe.jpg`,
                width: 800,
                height: 600,
                alt: "Systemische Therapie Karlsruhe",
            },
        ],
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Article",
            "@id": `${seoConfig.siteUrl}/systemische-therapie-karlsruhe#article`,
            headline: "Systemische Therapie Karlsruhe",
            description:
                "Sie möchten in Karlsruhe Systemische Therapie erlernen? Systemica ist sowohl durch das Landesprüfungsamt Baden-Württemberg vom Regierungspräsidium Stuttgart staatlich anerkannt als auch durch die Landespsychotherapeutenkammer in Baden-Württemberg für die Weiterbildung zertifiziert.",
            image: `${seoConfig.siteUrl}/images/blogs/systemische-therapie-karlsruhe.jpg`,
            datePublished: "2024-11-09T00:00:00Z",
            dateModified: "2024-11-09T00:00:00Z",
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
                "@id": `${seoConfig.siteUrl}/systemische-therapie-karlsruhe`,
            },
            keywords: [
                "Systemische Therapie Karlsruhe",
                "Psychotherapie Ausbildung Karlsruhe",
                "Kinder- und Jugendlichenpsychotherapie Karlsruhe",
                "Systemisch-integrative Therapie",
                "Approbation Karlsruhe",
                "Fachpsychotherapie Weiterbildung",
                "Systemische Beratung Karlsruhe",
                "Paartherapie Karlsruhe",
                "Familientherapie Karlsruhe",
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
                    name: "Systemische Therapie Karlsruhe",
                    item: `${seoConfig.siteUrl}/systemische-therapie-karlsruhe`,
                },
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const SystemischeTherapieKarlsruhe = () => {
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

export default SystemischeTherapieKarlsruhe;
