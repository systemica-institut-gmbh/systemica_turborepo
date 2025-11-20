import MenuCTA from "@/components/header/menuCta";
import BlogTemplate from "../BlogTemplate";
import { blog } from "./data";

import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
const seoData = createSEO({
    title: "Systemische Therapie Ulm - Staatlich anerkannte Ausbildung | Systemica Institut",
    description:
        "Systemische Therapie Ulm: Staatlich anerkannte Ausbildung und Weiterbildung vom Regierungspräsidium Stuttgart. Integrativ, praxisnah und theoretisch fundiert. Kassenärztliche und private Behandlungen verfügbar.",
    canonical: `${seoConfig.siteUrl}/systemische-therapie-ulm`,
    openGraph: {
        title: "Systemische Therapie Ulm - Staatlich anerkannte Ausbildung",
        description:
            "Systemische Therapie Ulm: Staatlich anerkannte Ausbildung und Weiterbildung vom Regierungspräsidium Stuttgart bei Systemica Institut.",
        type: "article",
        url: `${seoConfig.siteUrl}/systemische-therapie-ulm`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/blogs/systemische-therapie-ulm.jpg`,
                width: 800,
                height: 600,
                alt: "Systemische Therapie Ulm",
            },
        ],
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Article",
            "@id": `${seoConfig.siteUrl}/systemische-therapie-ulm#article`,
            headline: "Systemische Therapie Ulm",
            description:
                "Sie möchten in Ulm Systemische Therapie erlernen? Systemica ist sowohl vom Regierungspräsidium Stuttgart staatlich anerkannter Ausbildungsträger als auch die Landespsychotherapeutenkammer Baden-Württemberg als Weiterbildungsinstitut zertifiziert.",
            image: `${seoConfig.siteUrl}/images/blogs/systemische-therapie-ulm.jpg`,
            datePublished: "2024-04-30T00:00:00Z",
            dateModified: "2024-04-30T00:00:00Z",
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
                "@id": `${seoConfig.siteUrl}/systemische-therapie-ulm`,
            },
            keywords: [
                "Systemische Therapie Ulm",
                "Psychotherapie Ausbildung Ulm",
                "Fachpsychotherapie Weiterbildung Ulm",
                "Systemisch-integrative Therapie Ulm",
                "Systemische Beratung Ulm",
                "Paarberatung Ulm",
                "Familientherapie Ulm",
                "Ambulanz Ulm",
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
                    name: "Systemische Therapie Ulm",
                    item: `${seoConfig.siteUrl}/systemische-therapie-ulm`,
                },
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const SystemischeTherapieUlm = () => {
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

export default SystemischeTherapieUlm;
