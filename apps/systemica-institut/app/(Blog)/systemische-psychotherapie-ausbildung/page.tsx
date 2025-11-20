import MenuCTA from "@/components/header/menuCta";
import BlogTemplate from "../BlogTemplate";
import { blog } from "./data";

import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
const seoData = createSEO({
    title: "Systemische Psychotherapie Ausbildung - Für Erwachsene, Kinder und Jugendliche | Systemica Institut",
    description:
        "Mit der Anerkennung der Systemischen Therapie als weiteres Richtlinienverfahren durch den Gemeinsamen Bundesausschuss wurden Ende 2019 die ersten systemisch fundierten Psychotherapieausbildungen möglich.",
    canonical: `${seoConfig.siteUrl}/systemische-psychotherapie-ausbildung`,
    openGraph: {
        title: "Systemische Psychotherapie Ausbildung - Für Erwachsene, Kinder und Jugendliche",
        description:
            "Mit der Anerkennung der Systemischen Therapie als weiteres Richtlinienverfahren wurden Ende 2019 die ersten systemisch fundierten Psychotherapieausbildungen möglich.",
        type: "article",
        url: `${seoConfig.siteUrl}/systemische-psychotherapie-ausbildung`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/blogs/systemische-psychotherapie-ausbildung.jpg`,
                width: 800,
                height: 600,
                alt: "Systemische Psychotherapie Ausbildung",
            },
        ],
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Article",
            "@id": `${seoConfig.siteUrl}/systemische-psychotherapie-ausbildung#article`,
            headline: "Systemische Psychotherapie Ausbildung",
            description:
                "Mit der Anerkennung der Systemischen Therapie als weiteres Richtlinienverfahren durch den Gemeinsamen Bundesausschuss wurden Ende 2019 die ersten systemisch fundierten Psychotherapieausbildungen möglich.",
            image: `${seoConfig.siteUrl}/images/blogs/systemische-psychotherapie-ausbildung.jpg`,
            datePublished: "2024-12-07T00:00:00Z",
            dateModified: "2024-12-07T00:00:00Z",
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
                "@id": `${seoConfig.siteUrl}/systemische-psychotherapie-ausbildung`,
            },
            keywords: [
                "Systemische Psychotherapie Ausbildung",
                "Gemeinsamer Bundesausschuss",
                "Richtlinienverfahren",
                "Psychotherapeutengesetz",
                "PsychThG",
                "Systemisch-integrativ",
                "Praktische Tätigkeit",
                "Praktische Ausbildung",
                "Supervision",
                "Freie Spitze",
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
                    name: "Systemische Psychotherapie Ausbildung",
                    item: `${seoConfig.siteUrl}/systemische-psychotherapie-ausbildung`,
                },
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const SystemischePsychotherapieAusbildung = () => {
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

export default SystemischePsychotherapieAusbildung;
