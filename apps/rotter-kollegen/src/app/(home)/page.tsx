import React from "react";

import { Banner } from "@/components/banner";
import { TeamWithFour } from "@/components/team-with-four";
import { bannerDetails } from "@/config/nav";
import { teamMembers } from "@/config/team-members";
import HeroSection from "@/components/home/hero-section";
import { createMetadata } from "@rrfo/seo/nextjs";
import { seoConfig } from "@/config/seo";
import { Metadata } from "next";
export const metadata: Metadata = createMetadata({
    title: seoConfig.defaultTitle,
    description: seoConfig.defaultDescription,
    canonical: seoConfig.siteUrl,
    openGraph: {
        title: seoConfig.defaultTitle,
        description: seoConfig.defaultDescription,
        type: "website",
        siteName: seoConfig.openGraph.siteName,
        locale: seoConfig.openGraph.locale,
        images: [
            {
                url: `${seoConfig.siteUrl}/home/rotter-kollegen-home.webp`,
                width: 1200,
                height: 630,
                alt: "Rotter & Kollegen - Private Psychotherapie",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: seoConfig.defaultTitle,
        description: seoConfig.defaultDescription,
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${seoConfig.siteUrl}#homepage`,
            url: seoConfig.siteUrl,
            name: seoConfig.defaultTitle,
            description: seoConfig.defaultDescription,
            isPartOf: {
                "@id": `${seoConfig.siteUrl}#website`,
            },
            about: {
                "@id": `${seoConfig.siteUrl}#organization`,
            },
            mainEntity: {
                "@id": `${seoConfig.siteUrl}#organization`,
            },
        },
        {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "@id": `${seoConfig.siteUrl}#faq`,
            mainEntity: [
                {
                    "@type": "Question",
                    name: "Was kostet eine private Psychotherapie?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Die Kosten für eine private Psychotherapie variieren je nach Behandlungsart und Dauer. Kontaktieren Sie uns für ein individuelles Angebot.",
                    },
                },
                {
                    "@type": "Question",
                    name: "Wie schnell bekomme ich einen Termin?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Als Privatpraxis können wir Ihnen in der Regel zeitnah einen Termin anbieten. Rufen Sie uns an für eine schnelle Terminvereinbarung.",
                    },
                },
                {
                    "@type": "Question",
                    name: "In welchen Städten bieten Sie Psychotherapie an?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Wir bieten private Psychotherapie in Ulm, Stuttgart und Karlsruhe an. Alle unsere Standorte sind gut erreichbar.",
                    },
                },
            ],
        },
    ],
});

export default function Home() {
    return (
        <div className={"grid w-full space-y-20 overflow-x-hidden md:space-y-32 md:px-24"}>
            <HeroSection animatedText={"Privatpraxis für Psychotherapie, Beratung & Coaching."} />

            <Banner
                title={bannerDetails.title}
                description={bannerDetails.description}
                isGermany={true}
                buttonText={bannerDetails.buttonText}
                buttonUrl={bannerDetails.buttonUrl}
            />
            <TeamWithFour teamMembers={teamMembers} />
        </div>
    );
}
