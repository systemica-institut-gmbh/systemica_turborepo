import React from "react";
import Image from "next/image";
import { Metadata } from "next";
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
import { TeamHero } from "@/components/team/TeamHero";
import { TeamGrid } from "@/components/team/TeamGrid";

const title = "Ambulance & Team - Systemica Kollegen";
const description =
    "Das ambulante Fachteam der Systemica Kollegen. Die ambulante Praxis des ISFT-Instituts bietet umfassende psychotherapeutische Unterstützung.";
const canonical = `${seoConfig.siteUrl}/team`;

const seoData = createSEO({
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
            "@type": "WebPage",
            "@id": `${canonical}#webpage`,
            url: canonical,
            name: title,
            description: description,
            isPartOf: {
                "@type": "WebSite",
                "@id": `${seoConfig.siteUrl}#website`,
                url: seoConfig.siteUrl,
                name: seoConfig.siteName,
            },
        },
        {
            "@context": "https://schema.org",
            "@type": "MedicalBusiness",
            "@id": `${seoConfig.siteUrl}#medicalbusiness`,
            name: seoConfig.businessInfo.name,
            description: description,
            url: seoConfig.siteUrl,
            telephone: seoConfig.businessInfo.telephone,
            email: seoConfig.businessInfo.email,
            medicalSpecialty: ["Psychotherapie", "Klinische Psychologie", "Systemische Therapie"],
            paymentAccepted: ["Private Krankenversicherung", "Selbstzahler:innen"],
            employee: {
                "@type": "ItemList",
                itemListElement: "Team of licensed psychotherapists and clinical psychologists",
            },
        },
        {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: seoConfig.siteUrl },
                { "@type": "ListItem", position: 2, name: "Team", item: canonical },
            ],
        },
    ],
});

export const metadata = seoData.metadata;

export default function TeamPage() {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
            <div className="-mx-[calc((100vw-100%)/2)] min-h-screen bg-white px-[calc((100vw-100%)/2)]">
                {/* Gradient Section - Title and Provider Boxes */}
                <TeamHero />

                {/* Team Members Grid */}
                <TeamGrid />

                {/* Full Width Photo Section */}
                <section className="w-screen relative left-[50%] right-[50%] -ml-[50vw] -mr-[50vw] h-[400px] md:h-[500px] lg:h-[600px] -mb-64 md:-mb-80">
                    <Image
                        src="/home/home.jpg"
                        alt="Systemica Kollegen"
                        fill
                        className="object-cover block"
                        priority={false}
                    />
                </section>
            </div>
        </>
    );
}
