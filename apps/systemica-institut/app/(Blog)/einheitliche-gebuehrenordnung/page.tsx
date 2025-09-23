import MenuCTA from "@/components/header/menuCta";
import BlogTemplate from "../BlogTemplate";
import { blog } from "./data";
import { Metadata } from "next";
import { createMetadata } from "@rrfo/seo/nextjs";
import { seoConfig } from "@/config/seo";

export const einheitlicheGebuehrenordnungMetadata: Metadata = createMetadata({
    title: "Einheitliche Gebührenordnung - Modernes Vergütungssystem | Systemica Institut",
    description:
        "Die Wissenschaftliche Kommission für ein modernes Vergütungssystem (KOMV) entwickelt Reformvorschläge für die ärztlichen Vergütungssysteme EBM und GOÄ. Erfahren Sie mehr über die geplanten Änderungen.",
    canonical: `${seoConfig.siteUrl}/einheitliche-gebuehrenordnung`,
    openGraph: {
        title: "Einheitliche Gebührenordnung - Modernes Vergütungssystem",
        description:
            "Die Wissenschaftliche Kommission für ein modernes Vergütungssystem entwickelt Reformvorschläge für ärztliche Vergütungssysteme.",
        type: "article",
        url: `${seoConfig.siteUrl}/einheitliche-gebuehrenordnung`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/blogs/einheitliche-gebuehrenordnung.jpg`,
                width: 800,
                height: 600,
                alt: "Einheitliche Gebührenordnung",
            },
        ],
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Article",
            "@id": `${seoConfig.siteUrl}/einheitliche-gebuehrenordnung#article`,
            headline: "Einheitliche Gebührenordnung",
            description:
                "Die Wissenschaftliche Kommission für ein modernes Vergütungssystem (KOMV) entwickelt Reformvorschläge für die ärztlichen Vergütungssysteme EBM und GOÄ.",
            image: `${seoConfig.siteUrl}/images/blogs/einheitliche-gebuehrenordnung.jpg`,
            datePublished: "2023-11-21T00:00:00Z",
            dateModified: "2023-11-21T00:00:00Z",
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
            keywords: ["Gebührenordnung", "Vergütungssystem", "EBM", "GOÄ", "KOMV", "Gesundheitswesen"],
        },
    ],
});

const EinheitlicheGebuehrenordnung = () => {
    return (
        <div className="bg-[#fff] md:[&_p]:text-lg">
            <MenuCTA />

            <BlogTemplate blog={blog} />
        </div>
    );
};

export default EinheitlicheGebuehrenordnung;
