import { notFound } from "next/navigation";
import { teamMembers } from "@/config/team-members";
import { createSEO, JsonLd } from "@repo/seo/nextjs";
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

function generateSEOData(id: string) {
    const member = teamMembers.find((m) => m.id === id);

    if (!member) {
        return null;
    }

    const title = `Unser Team:  Psychotherapeut in Stuttgart, Karlsruhe, Ulm`;
    const description = `${member.namen} | Psychotherapie, Beratung und Coaching ohne Wartezeit bei Rotter und Kolleg:innen in Stuttgart, Karlsruhe und Ulm.`;
    const canonical = `${seoConfig.siteUrl}/team/${String(id).toLowerCase()}`;

    return createSEO({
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
    });
}

export async function generateMetadata({ params }: Props) {
    const resolvedParams = await params;
    const seoData = generateSEOData(resolvedParams.id);

    if (!seoData) {
        return {
            title: "Team Member Not Found",
            description: "The requested team member could not be found.",
        };
    }

    return seoData.metadata;
}

interface ComponentProps {
    params: Promise<{ id: string }>;
}

export default async function TeamIdPage({ params }: ComponentProps) {
    const { id } = await params;
    const seoData = generateSEOData(id);

    return (
        <>
            {seoData?.structuredData && <JsonLd data={seoData.structuredData} />}
            <TeamMemberContent params={params} />
        </>
    );
}
