import MenuCTA from "@/components/header/menuCta";
import BlogTemplate from "../BlogTemplate";
import { blog } from "./data";

import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
const seoData = createSEO({
    title: "Systemische Therapie Stuttgart - Ausbildung & Behandlung | Systemica Institut",
    description:
        "Systemische Therapie Stuttgart: Zugelassene Ausbildungsstätte für Psychologische Psychotherapie und Kinder- & Jugendlichenpsychotherapie. Kassenärztlich und privat getragene Behandlungen verfügbar.",
    canonical: `${seoConfig.siteUrl}/systemische-therapie-stuttgart`,
    openGraph: {
        title: "Systemische Therapie Stuttgart - Ausbildung & Behandlung",
        description:
            "Systemische Therapie Stuttgart: Zugelassene Ausbildungsstätte für Psychologische Psychotherapie und Kinder- & Jugendlichenpsychotherapie bei Systemica.",
        type: "article",
        url: `${seoConfig.siteUrl}/systemische-therapie-stuttgart`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/blogs/systemische-therapie-stuttgart.jpg`,
                width: 800,
                height: 600,
                alt: "Systemische Therapie Stuttgart",
            },
        ],
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Article",
            "@id": `${seoConfig.siteUrl}/systemische-therapie-stuttgart#article`,
            headline: "Systemische Therapie Stuttgart",
            description:
                "Sie möchten in Stuttgart Systemische Therapie erlernen? Systemica ist eine gemäß dem Psychotherapeutengesetz (PsychThG) zugelassene Ausbildungsstätte, die zusätzlich durch die Landespsychotherapeutenkammer Baden-Württemberg als systemische Weiterbildungsstätte anerkannt ist.",
            image: `${seoConfig.siteUrl}/images/blogs/systemische-therapie-stuttgart.jpg`,
            datePublished: "2025-01-27T00:00:00Z",
            dateModified: "2025-01-27T00:00:00Z",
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
                "@id": `${seoConfig.siteUrl}/systemische-therapie-stuttgart`,
            },
            keywords: [
                "Systemische Therapie Stuttgart",
                "Psychotherapie Ausbildung Stuttgart",
                "Fachpsychotherapie Weiterbildung Stuttgart",
                "Systemisch-integrative Therapie Stuttgart",
                "Paarberatung Stuttgart",
                "Familientherapie Stuttgart",
                "Systemische Beratung Stuttgart",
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
                    name: "Systemische Therapie Stuttgart",
                    item: `${seoConfig.siteUrl}/systemische-therapie-stuttgart`,
                },
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const SystemischeTherapieStuttgart = () => {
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

export default SystemischeTherapieStuttgart;
