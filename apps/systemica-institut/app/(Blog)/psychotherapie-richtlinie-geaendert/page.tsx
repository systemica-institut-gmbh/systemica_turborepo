import MenuCTA from "@/components/header/menuCta";
import BlogTemplate from "../BlogTemplate";
import { blog } from "./data";

import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
const seoData = createSEO({
    title: "Psychotherapie-Richtlinie Geändert - Systemische Therapie anerkannt | Systemica Institut",
    description:
        "Am 22.11.2019 hat der Gemeinsame Bundesausschuss die Änderung der Psychotherapie-Richtlinie beschlossen. Die Systemische Psychotherapie wurde für Erwachsene als eigenständiges Psychotherapieverfahren anerkannt.",
    canonical: `${seoConfig.siteUrl}/psychotherapie-richtlinie-geaendert`,
    openGraph: {
        title: "Psychotherapie-Richtlinie Geändert - Systemische Therapie anerkannt",
        description:
            "Am 22.11.2019 hat der Gemeinsame Bundesausschuss die Änderung der Psychotherapie-Richtlinie beschlossen. Die Systemische Psychotherapie wurde für Erwachsene als eigenständiges Psychotherapieverfahren für gesetzlich Versicherte anerkannt.",
        type: "article",
        url: `${seoConfig.siteUrl}/psychotherapie-richtlinie-geaendert`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/blogs/psychotherapie-richtlinie-geaendert.jpg`,
                width: 800,
                height: 600,
                alt: "Psychotherapie-Richtlinie Geändert",
            },
        ],
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Article",
            "@id": `${seoConfig.siteUrl}/psychotherapie-richtlinie-geaendert#article`,
            headline: "Psychotherapie-Richtlinie Geändert",
            description:
                "Am 22.11.2019 hat der Gemeinsame Bundesausschuss die Änderung der Psychotherapie-Richtlinie beschlossen. Die Systemische Psychotherapie wurde für Erwachsene als eigenständiges Psychotherapieverfahren für gesetzlich Versicherte anerkannt.",
            image: `${seoConfig.siteUrl}/images/blogs/psychotherapie-richtlinie-geaendert.jpg`,
            datePublished: "2023-05-17T00:00:00Z",
            dateModified: "2023-05-17T00:00:00Z",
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
                "@id": `${seoConfig.siteUrl}/psychotherapie-richtlinie-geaendert`,
            },
            keywords: [
                "Psychotherapie-Richtlinie",
                "Gemeinsamer Bundesausschuss",
                "Systemische Psychotherapie",
                "Richtlinienverfahren",
                "Mehrpersonensetting",
                "Suggestive Interventionen",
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
                    name: "Psychotherapie-Richtlinie Geändert",
                    item: `${seoConfig.siteUrl}/psychotherapie-richtlinie-geaendert`,
                },
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const PsychotherapieRichtlinieGeaendert = () => {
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

export default PsychotherapieRichtlinieGeaendert;
