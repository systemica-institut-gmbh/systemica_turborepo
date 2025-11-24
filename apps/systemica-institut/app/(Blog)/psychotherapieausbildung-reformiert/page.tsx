import MenuCTA from "@/components/header/menuCta";
import BlogTemplate from "../BlogTemplate";
import { blog } from "./data";

import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
const seoData = createSEO({
    title: "Psychotherapieausbildung Reformiert - Neues Psychotherapeutengesetz | Systemica Institut",
    description:
        "Am 26.09.2019 hat der Bundestag die Reform des Psychotherapeut:innengesetzes verabschiedet. Erfahren Sie alles über die Reform der Psychotherapieausbildung und was sich ändert.",
    canonical: `${seoConfig.siteUrl}/psychotherapieausbildung-reformiert`,
    openGraph: {
        title: "Psychotherapieausbildung Reformiert - Neues Psychotherapeutengesetz",
        description:
            "Am 26.09.2019 hat der Bundestag die Reform des Psychotherapeut:innengesetzes verabschiedet. Damit wird Psychotherapie ein eigenes universitäres Fach.",
        type: "article",
        url: `${seoConfig.siteUrl}/psychotherapieausbildung-reformiert`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/blogs/psychotherapieausbildung-reformiert.jpg`,
                width: 800,
                height: 600,
                alt: "Psychotherapieausbildung Reformiert",
            },
        ],
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Article",
            "@id": `${seoConfig.siteUrl}/psychotherapieausbildung-reformiert#article`,
            headline: "Psychotherapieausbildung Reformiert",
            description:
                "Am 26.09.2019 hat der Bundestag die Reform des Psychotherapeut:innengesetzes verabschiedet. Der Bundesrat hat dem Gesetz ebenfalls zugestimmt. Damit wird Psychotherapie ein eigenes universitäres Fach.",
            image: `${seoConfig.siteUrl}/images/blogs/psychotherapieausbildung-reformiert.jpg`,
            datePublished: "2023-06-10T00:00:00Z",
            dateModified: "2023-06-10T00:00:00Z",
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
                "@id": `${seoConfig.siteUrl}/psychotherapieausbildung-reformiert`,
            },
            keywords: [
                "Psychotherapieausbildung Reform",
                "Psychotherapeutengesetz",
                "Bundestag",
                "Bundesrat",
                "Universitäres Fach",
                "Bachelorstudium",
                "Masterstudium",
                "Approbationsprüfung",
                "Fachweiterbildung",
                "Bundespsychotherapeutenkammer",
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
                    name: "Psychotherapieausbildung Reformiert",
                    item: `${seoConfig.siteUrl}/psychotherapieausbildung-reformiert`,
                },
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const PsychotherapieausbildungReformiert = () => {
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

export default PsychotherapieausbildungReformiert;
