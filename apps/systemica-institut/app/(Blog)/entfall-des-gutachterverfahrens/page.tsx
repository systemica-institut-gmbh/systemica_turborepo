import MenuCTA from "@/components/header/menuCta";
import BlogTemplate from "../BlogTemplate";
import { blog } from "./data";

import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";

const seoData = createSEO({
    title: "Entfall des Gutachterverfahrens - Reform Psychotherapeutengesetz | Systemica Institut",
    description:
        "Mit der Reform des Psychotherapeutengesetzes entfällt ab dem 23. November 2019 zur weiteren Förderung der Gruppentherapie die Gutachterpflicht. Erfahren Sie mehr über die Änderungen.",
    canonical: `${seoConfig.siteUrl}/entfall-des-gutachterverfahrens`,
    openGraph: {
        title: "Entfall des Gutachterverfahrens - Reform Psychotherapeutengesetz",
        description:
            "Mit der Reform des Psychotherapeutengesetzes entfällt ab dem 23. November 2019 zur weiteren Förderung der Gruppentherapie die Gutachterpflicht.",
        type: "article",
        url: `${seoConfig.siteUrl}/entfall-des-gutachterverfahrens`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/blogs/entfall-des-gutachterverfahrens.jpg`,
                width: 800,
                height: 600,
                alt: "Entfall des Gutachterverfahrens",
            },
        ],
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Article",
            "@id": `${seoConfig.siteUrl}/entfall-des-gutachterverfahrens#article`,
            headline: "Entfall des Gutachterverfahrens",
            description:
                "Mit der Reform des Psychotherapeutengesetzes entfällt ab dem 23. November 2019 zur weiteren Förderung der Gruppentherapie die Gutachterpflicht.",
            image: `${seoConfig.siteUrl}/images/blogs/entfall-des-gutachterverfahrens.jpg`,
            datePublished: "2023-01-26T00:00:00Z",
            dateModified: "2023-01-26T00:00:00Z",
            author: {
                "@type": "Organization",
                name: seoConfig.businessInfo.name,
            },
            publisher: {
                "@type": "Organization",
                name: seoConfig.businessInfo.name,
                logo: {
                    "@type": "ImageObject",
                    url: `${seoConfig.siteUrl}/images/logos/systemica-white.svg`,
                },
            },
            keywords: [
                "Gutachterverfahren",
                "Psychotherapeutengesetz",
                "Reform",
                "Gruppentherapie",
                "Qualitätssicherung",
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const EntfallDesGutachterverfahrens = () => {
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

export default EntfallDesGutachterverfahrens;
