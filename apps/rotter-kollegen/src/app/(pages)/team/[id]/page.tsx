import { notFound } from "next/navigation";
import { teamMembers } from "@/config/team-members";
import { generateMetadataFactory } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
import type { Metadata } from "next";
import TeamMemberContent from "@/components/team/team-member-content";

interface TeamMember {
    id: string;
    name: string;
    namen: string;
    title: string;
    image: string;
    location: string;
}

interface Props {
    params: Promise<{ id: string }>;
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export const generateMetadata = generateMetadataFactory(async ({ params, searchParams }) => {
    const resolvedParams = await params;
    const member = teamMembers.find((m) => m.id === resolvedParams.id);

    if (!member) {
        return {
            title: "Team Member Not Found",
            description: "The requested team member could not be found.",
        };
    }

    const title = `${member.namen} - ${member.title} in ${member.location}`;
    const description = `${member.namen} ist ${member.title} bei Rotter & Kolleg:innen in ${member.location}. Professionelle Psychotherapie mit langjähriger Erfahrung.`;
    const canonical = `${seoConfig.siteUrl}/team/${String(resolvedParams.id).toLowerCase()}`;

    return {
        title,
        description,
        canonical,
        openGraph: {
            title,
            description,
            type: "website",
            url: canonical,
            ...(member.imageWebp && {
                images: [
                    {
                        url: `${seoConfig.siteUrl}${member.imageWebp}`,
                        width: 400,
                        height: 400,
                        alt: `${member.namen} – ${member.title}`,
                    },
                ],
            }),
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
                "@type": "Person",
                "@id": `${canonical}#person`,
                name: member.namen,
                jobTitle: member.title,
                description: description,
                url: canonical,
                worksFor: {
                    "@id": `${seoConfig.siteUrl}#organization`,
                },
                workLocation: {
                    "@type": "Place",
                    name: member.location,
                    address: {
                        "@type": "PostalAddress",
                        addressLocality: member.location,
                        addressCountry: "DE",
                    },
                },
                ...(member.imageWebp && {
                    image: `${seoConfig.siteUrl}${member.imageWebp}`,
                }),
                hasCredential: [
                    {
                        "@type": "EducationalOccupationalCredential",
                        credentialCategory: "Approbation als Psychotherapeut:in",
                    },
                ],
                knowsAbout: ["Psychotherapie", "Beratung", "Coaching"],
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
                        name: "Team",
                        item: `${seoConfig.siteUrl}/team`,
                    },
                    {
                        "@type": "ListItem",
                        position: 3,
                        name: member.namen,
                        item: canonical,
                    },
                ],
            },
        ],
    };
});

interface ComponentProps {
    params: Promise<{ id: string }>;
}

export default function TeamIdPage({ params }: ComponentProps) {
    return <TeamMemberContent params={params} />;
}
