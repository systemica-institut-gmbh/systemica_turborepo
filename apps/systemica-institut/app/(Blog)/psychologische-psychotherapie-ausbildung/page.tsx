import MenuCTA from "@/components/header/menuCta";
import BlogTemplate from "../BlogTemplate";
import { blog } from "./data";

import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
const seoData = createSEO({
    title: "Psychologische Psychotherapie Ausbildung - Aufbau und Inhalte | Systemica Institut",
    description:
        "Das Psychotherapeutengesetz (PsychThG) regelt die sogenannte postgraduale Psychologische Psychotherapie Ausbildung. Erfahren Sie alles über Aufbau, Inhalte und Voraussetzungen.",
    canonical: `${seoConfig.siteUrl}/psychologische-psychotherapie-ausbildung`,
    openGraph: {
        title: "Psychologische Psychotherapie Ausbildung - Aufbau und Inhalte",
        description:
            "Das Psychotherapeutengesetz (PsychThG) regelt die sogenannte postgraduale Psychologische Psychotherapie Ausbildung, die Absolvent:innen eines Psychologie- oder Pädagogikstudiums offensteht.",
        type: "article",
        url: `${seoConfig.siteUrl}/psychologische-psychotherapie-ausbildung`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/blogs/psychologische-psychotherapie-ausbildung.jpg`,
                width: 800,
                height: 600,
                alt: "Psychologische Psychotherapie Ausbildung",
            },
        ],
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Article",
            "@id": `${seoConfig.siteUrl}/psychologische-psychotherapie-ausbildung#article`,
            headline: "Psychologische Psychotherapie Ausbildung",
            description:
                "Das Psychotherapeutengesetz (PsychThG) regelt die sogenannte postgraduale Psychologische Psychotherapie Ausbildung, die Absolvent:innen eines Psychologie- oder Pädagogikstudiums offensteht.",
            image: `${seoConfig.siteUrl}/images/blogs/psychologische-psychotherapie-ausbildung.jpg`,
            datePublished: "2023-09-18T00:00:00Z",
            dateModified: "2023-09-18T00:00:00Z",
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
                "@id": `${seoConfig.siteUrl}/psychologische-psychotherapie-ausbildung`,
            },
            keywords: [
                "Psychologische Psychotherapie Ausbildung",
                "Psychotherapeutengesetz",
                "PsychThG",
                "Kinder- und Jugendlichenpsychotherapie",
                "KJP",
                "PP",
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
                    name: "Psychologische Psychotherapie Ausbildung",
                    item: `${seoConfig.siteUrl}/psychologische-psychotherapie-ausbildung`,
                },
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const PsychologischePsychotherapieAusbildung = () => {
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

export default PsychologischePsychotherapieAusbildung;
