import MenuCTA from "@/components/header/menuCta";
import BlogTemplate from "../BlogTemplate";
import { blog } from "./data";

import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
const seoData = createSEO({
    title: "Psychotherapieausbildung Stuttgart - Systemisch-integrative Ausbildung | Systemica Institut",
    description:
        "Sie möchten in Stuttgart eine systemisch-integrative Psychotherapieausbildung beginnen? Systemica bietet die Ausbildung in Psychologischer Psychotherapie für Erwachsene und Kinder- und Jugendlichenpsychotherapie an.",
    canonical: `${seoConfig.siteUrl}/psychotherapieausbildung-stuttgart`,
    openGraph: {
        title: "Psychotherapieausbildung Stuttgart - Systemisch-integrative Ausbildung",
        description:
            "Sie möchten in Stuttgart eine systemisch-integrative Psychotherapieausbildung beginnen? Systemica bietet als psychotherapeutisches Aus-, Weiter- und Fortbildungsinstitut umfassende Ausbildungen an.",
        type: "article",
        url: `${seoConfig.siteUrl}/psychotherapieausbildung-stuttgart`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/blogs/psychotherapieausbildung-stuttgart.jpg`,
                width: 800,
                height: 600,
                alt: "Psychotherapieausbildung Stuttgart",
            },
        ],
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Article",
            "@id": `${seoConfig.siteUrl}/psychotherapieausbildung-stuttgart#article`,
            headline: "Psychotherapieausbildung Stuttgart",
            description:
                "Sie möchten in Stuttgart eine systemisch-integrative Psychotherapieausbildung beginnen? Systemica bietet als psychotherapeutisches Aus-, Weiter- und Fortbildungsinstitut die Ausbildung in Psychologischer Psychotherapie für Erwachsene und die Ausbildung in Kinder- und Jugendlichenpsychotherapie an.",
            image: `${seoConfig.siteUrl}/images/blogs/psychotherapieausbildung-stuttgart.jpg`,
            datePublished: "2024-07-27T00:00:00Z",
            dateModified: "2024-07-27T00:00:00Z",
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
                "@id": `${seoConfig.siteUrl}/psychotherapieausbildung-stuttgart`,
            },
            keywords: [
                "Psychotherapieausbildung Stuttgart",
                "Landesprüfungsamt Stuttgart",
                "Landespsychotherapeutenkammer Baden-Württemberg",
                "Psychologische Psychotherapie",
                "Kinder- und Jugendlichenpsychotherapie",
                "Systemisch-integrative Ausbildung",
                "Klinische Kooperationspartner",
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
                    name: "Psychotherapieausbildung Stuttgart",
                    item: `${seoConfig.siteUrl}/psychotherapieausbildung-stuttgart`,
                },
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const PsychotherapieausbildungStuttgart = () => {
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

export default PsychotherapieausbildungStuttgart;
