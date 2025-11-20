import MenuCTA from "@/components/header/menuCta";
import BlogTemplate from "../BlogTemplate";
import { blog } from "./data";

import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
const seoData = createSEO({
    title: "Tiefenpsychologie - Unbewusste Konfliktdynamik & Therapie | Systemica Institut",
    description:
        "Tiefenpsychologie fokussiert auf unbewusste Konfliktdynamik und frühe Bindungserfahrungen. Erfahren Sie alles über tiefenpsychologische Methoden, Menschenbild und den Unterschied zur Verhaltenstherapie.",
    canonical: `${seoConfig.siteUrl}/tiefenpsychologie`,
    openGraph: {
        title: "Tiefenpsychologie - Unbewusste Konfliktdynamik & Therapie",
        description:
            "Tiefenpsychologie fokussiert auf unbewusste Konfliktdynamik zwischen widersprechenden Bedürfnissen und Impulsen. Therapeutische Methoden und Ansätze im Überblick.",
        type: "article",
        url: `${seoConfig.siteUrl}/tiefenpsychologie`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/blogs/tiefenpsychologie.jpg`,
                width: 800,
                height: 600,
                alt: "Tiefenpsychologie",
            },
        ],
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Article",
            "@id": `${seoConfig.siteUrl}/tiefenpsychologie#article`,
            headline: "Tiefenpsychologie",
            description:
                "Allen Methoden der Tiefenpsychologie liegt die Konzentration auf eine angenommene unbewusste Konfliktdynamik zugrunde. Gemeint ist damit der Umgang eines Menschen mit sich widersprechenden Bedürfnissen und Impulsen.",
            image: `${seoConfig.siteUrl}/images/blogs/tiefenpsychologie.jpg`,
            datePublished: "2024-04-19T00:00:00Z",
            dateModified: "2024-04-19T00:00:00Z",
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
                "@id": `${seoConfig.siteUrl}/tiefenpsychologie`,
            },
            keywords: [
                "Tiefenpsychologie",
                "Unbewusste Konfliktdynamik",
                "Tiefenpsychologische Methoden",
                "Psychodynamische Therapie",
                "Krankheitsgewinn",
                "Bindung und Autonomie",
                "Supportive Interventionen",
                "Aufdeckende Interventionen",
                "Tiefenpsychologisches Menschenbild",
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
                    name: "Tiefenpsychologie",
                    item: `${seoConfig.siteUrl}/tiefenpsychologie`,
                },
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const Tiefenpsychologie = () => {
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

export default Tiefenpsychologie;
