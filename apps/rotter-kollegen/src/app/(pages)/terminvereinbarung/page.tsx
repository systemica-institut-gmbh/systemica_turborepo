import { generateMetadataFactory } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
import type { Metadata } from "next";
import KontaktPage from "@/components/terminvereinbarung/kontakt-page";

interface Props {
    params: Promise<{ [key: string]: string | string[] }>;
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export const generateMetadata = generateMetadataFactory(async ({ params, searchParams }: Props) => {
    const resolvedParams = await params;
    const resolvedSearchParams = await searchParams;

    const title = `Schnelle Terminvergabe Psychotherapie`;
    const description = `Schnelle Terminvergabe für Psychotherapie, Beratung und Coaching in Stuttgart, Ulm und Karlsruhe.`;
    const canonical = `${seoConfig.siteUrl}/terminvereinbarung`;

    return {
        title,
        description,
        canonical,
        openGraph: {
            title,
            description,
            type: "website",
            url: canonical,
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            site: seoConfig.twitter.site,
        },
        structuredData: [
            {
                "@context": "https://schema.org",
                "@type": "ContactPage",
                name: "Terminvereinbarung",
                description: description,
                url: canonical,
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
                        name: "Terminvereinbarung",
                        item: canonical,
                    },
                ],
            },
        ],
    };
});

export default function TerminvereinbarungPage() {
    return <KontaktPage />;
}
