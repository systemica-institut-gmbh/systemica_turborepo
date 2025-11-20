import MenuCTA from "@/components/header/menuCta";
import BlogTemplate from "../BlogTemplate";
import { blog } from "./data";

import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
const seoData = createSEO({
    title: "Tiefenpsychologisch fundierte Psychotherapie - Ablauf & Wirkfaktoren | Systemica Institut",
    description:
        "Tiefenpsychologisch fundierte Psychotherapie basiert auf psychoanalytischer Theorie. Erfahren Sie alles über Ablauf, Wirkfaktoren und die Unterschiede zur Psychoanalyse.",
    canonical: `${seoConfig.siteUrl}/tiefenpsychologisch-fundierte-psychotherapie`,
    openGraph: {
        title: "Tiefenpsychologisch fundierte Psychotherapie - Ablauf & Wirkfaktoren",
        description:
            "Tiefenpsychologisch fundierte Psychotherapie fußt auf psychoanalytischer Theorie, findet aber im Sitzen mit höchstens zwei Stunden pro Woche statt.",
        type: "article",
        url: `${seoConfig.siteUrl}/tiefenpsychologisch-fundierte-psychotherapie`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/blogs/tiefenpsychologisch-fundierte-psychotherapie.jpg`,
                width: 800,
                height: 600,
                alt: "Tiefenpsychologisch fundierte Psychotherapie",
            },
        ],
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Article",
            "@id": `${seoConfig.siteUrl}/tiefenpsychologisch-fundierte-psychotherapie#article`,
            headline: "Tiefenpsychologisch fundierte Psychotherapie",
            description:
                "Der Ausdruck tiefenpsychologisch fundierte Psychotherapie findet sich so nur in den deutschen Psychotherapierichtlinien. International wird eher von psychodynamischer Therapie gesprochen.",
            image: `${seoConfig.siteUrl}/images/blogs/tiefenpsychologisch-fundierte-psychotherapie.jpg`,
            datePublished: "2025-02-11T00:00:00Z",
            dateModified: "2025-02-11T00:00:00Z",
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
                "@id": `${seoConfig.siteUrl}/tiefenpsychologisch-fundierte-psychotherapie`,
            },
            keywords: [
                "Tiefenpsychologisch fundierte Psychotherapie",
                "Psychodynamische Therapie",
                "Probatorische Sitzungen",
                "Kurzzeittherapie",
                "Langzeittherapie",
                "Akuttherapie",
                "Therapeutische Beziehung",
                "Supportive Elemente",
                "Übertragung",
                "Regression",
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
                    name: "Tiefenpsychologisch fundierte Psychotherapie",
                    item: `${seoConfig.siteUrl}/tiefenpsychologisch-fundierte-psychotherapie`,
                },
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const TiefenpsychologischFundiertePsychotherapie = () => {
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

export default TiefenpsychologischFundiertePsychotherapie;
