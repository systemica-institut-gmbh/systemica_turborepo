import MenuCTA from "@/components/header/menuCta";
import BlogTemplate from "../BlogTemplate";
import { blog } from "./data";

import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
const seoData = createSEO({
    title: "Systemische Methoden - Techniken in Therapie und Beratung | Systemica Institut",
    description:
        "Systemische Methoden in der Therapie und Beratung sind sehr vielschichtig, reich und kreativ. Erfahren Sie alles über strukturelle, strategische, erlebnisbasierte und lösungsorientierte Ansätze.",
    canonical: `${seoConfig.siteUrl}/systemische-methoden`,
    openGraph: {
        title: "Systemische Methoden - Techniken in Therapie und Beratung",
        description:
            "Systemische Methoden sind sehr vielschichtig, reich und kreativ. Es gibt eine Vielzahl systemischer Strömungen und Schulen, die verschiedene systemische Methoden und Techniken hervorgebracht haben.",
        type: "article",
        url: `${seoConfig.siteUrl}/systemische-methoden`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/blogs/systemische-methoden.jpg`,
                width: 800,
                height: 600,
                alt: "Systemische Methoden",
            },
        ],
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Article",
            "@id": `${seoConfig.siteUrl}/systemische-methoden#article`,
            headline: "Systemische Methoden",
            description:
                "Systemische Methoden in der sind sehr vielschichtig, reich und kreativ. Es gibt eine Vielzahl systemischer Strömungen und Schulen, die verschiedene systemische Methoden und Techniken hervorgebracht haben.",
            image: `${seoConfig.siteUrl}/images/blogs/systemische-methoden.jpg`,
            datePublished: "2023-01-05T00:00:00Z",
            dateModified: "2023-01-05T00:00:00Z",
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
                "@id": `${seoConfig.siteUrl}/systemische-methoden`,
            },
            keywords: [
                "Systemische Methoden",
                "Minuchin",
                "Haley",
                "Satir",
                "Selvini Palazzoli",
                "de Shazer",
                "Berg",
                "Schmidt",
                "Epston",
                "White",
                "Joining",
                "Enactment",
                "Genogramme",
                "Skulpturen",
                "Zirkuläre Fragen",
                "Wunderfragen",
                "Hypnosystemisch",
                "Narrativ",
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
                    name: "Systemische Methoden",
                    item: `${seoConfig.siteUrl}/systemische-methoden`,
                },
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const SystemischeMethoden = () => {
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

export default SystemischeMethoden;
