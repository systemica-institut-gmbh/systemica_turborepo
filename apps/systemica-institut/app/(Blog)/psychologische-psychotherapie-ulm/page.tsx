import MenuCTA from "@/components/header/menuCta";
import BlogTemplate from "../BlogTemplate";
import { blog } from "./data";
import { Metadata } from "next";
import { createMetadata } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
export const psychologischePsychotherapieMetadata: Metadata = createMetadata({
    title: "Psychologische Psychotherapie - Definition und Abgrenzung | Systemica Institut",
    description:
        "Psychologische Psychotherapie bezeichnet jede Handlung, die mittels wissenschaftlich geprüfter und anerkannter psychotherapeutischer Verfahren zur Feststellung, Heilung oder Linderung von psychischen Störungen vorgenommen wird.",
    canonical: `${seoConfig.siteUrl}/psychologische-psychotherapie-ulm`,
    openGraph: {
        title: "Psychologische Psychotherapie - Definition und Abgrenzung",
        description:
            "Psychologische Psychotherapie bezeichnet jede Handlung, die mittels wissenschaftlich geprüfter und anerkannter psychotherapeutischer Verfahren und Methoden zur Feststellung, Heilung oder Linderung von psychischen oder somatischen Störungen mit Krankheitswert, vorgenommen wird.",
        type: "article",
        url: `${seoConfig.siteUrl}/psychologische-psychotherapie-ulm`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/blogs/psychologische-psychotherapie.jpg`,
                width: 800,
                height: 600,
                alt: "Psychologische Psychotherapie",
            },
        ],
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Article",
            "@id": `${seoConfig.siteUrl}/psychologische-psychotherapie-ulm#article`,
            headline: "Psychologische Psychotherapie",
            description:
                "Psychologische Psychotherapie bezeichnet jede Handlung, die mittels wissenschaftlich geprüfter und anerkannter psychotherapeutischer Verfahren und Methoden zur Feststellung, Heilung oder Linderung von psychischen oder somatischen Störungen mit Krankheitswert, vorgenommen wird.",
            image: `${seoConfig.siteUrl}/images/blogs/psychologische-psychotherapie.jpg`,
            datePublished: "2025-04-28T00:00:00Z",
            dateModified: "2025-04-28T00:00:00Z",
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
                "@id": `${seoConfig.siteUrl}/psychologische-psychotherapie-ulm`,
            },
            keywords: [
                "Psychologische Psychotherapie",
                "Ärztliche Psychotherapie",
                "Heilpraktiker Psychotherapie",
                "Konsiliarbericht",
                "Richtlinienverfahren",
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
                    name: "Psychologische Psychotherapie",
                    item: `${seoConfig.siteUrl}/psychologische-psychotherapie-ulm`,
                },
            ],
        },
    ],
});

const PsychologischePsychotherapie = () => {
    return (
        <div className="bg-[#fff] md:[&_p]:text-lg">
            <MenuCTA />
            <BlogTemplate blog={blog} />
        </div>
    );
};

export default PsychologischePsychotherapie;
