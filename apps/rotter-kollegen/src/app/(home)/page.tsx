import React from "react";

import { Banner } from "@/components/banner";
import { TeamWithFour } from "@/components/team-with-four";
import { bannerDetails } from "@/config/nav";
import { teamMembers } from "@/config/team-members";
import HeroSection from "@/components/home/hero-section";
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";

const seoData = createSEO({
    title: "Private Praxis für Psychotherapie | Rotter & Kollegen",
    description:
        "Rotter und Kolleg:innen: Psychologische Privatpraxis ohne Wartezeit für Psychotherapie, Beratung und Coaching.",
    canonical: seoConfig.siteUrl,
    openGraph: {
        title: "Privatpraxis Psychotherapie in Ulm, Stuttgart & Karlsruhe",
        description:
            "Private Psychotherapie, Beratung & Coaching in Ulm, Stuttgart und Karlsruhe. Kurzfristige Termine, erfahrenes Team, individuelle Behandlung.",
        type: "website",
        siteName: seoConfig.openGraph.siteName,
        locale: seoConfig.openGraph.locale,
        url: seoConfig.siteUrl,
        images: [
            {
                url: `${seoConfig.siteUrl}/home/rotter-kollegen-home.webp`,
                width: 1200,
                height: 630,
                alt: "Rotter & Kolleg:innen – Private Psychotherapie in Ulm, Stuttgart und Karlsruhe",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Privatpraxis Psychotherapie in Ulm, Stuttgart & Karlsruhe",
        description:
            "Private Psychotherapie, Beratung & Coaching in Ulm, Stuttgart und Karlsruhe. Kurzfristige Termine, erfahrenes Team, individuelle Behandlung.",
        site: seoConfig.twitter.site,
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${seoConfig.siteUrl}#homepage`,
            url: seoConfig.siteUrl,
            name: "Privatpraxis Psychotherapie in Ulm, Stuttgart & Karlsruhe",
            description:
                "Private Psychotherapie, Beratung & Coaching in Ulm, Stuttgart und Karlsruhe. Kurzfristige Termine, erfahrenes Team, individuelle Behandlung.",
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
                        text: "Die Kosten für eine private Psychotherapie variieren je nach Behandlungsart und Dauer.",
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

export const metadata = seoData.metadata;

export default function Home() {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
            <div className={"grid w-full space-y-20 overflow-x-hidden md:space-y-32 md:px-24"}>
                {/* Above the fold - loads immediately */}
                <HeroSection animatedText={"Privatpraxis für Psychotherapie, Beratung & Coaching."} />

                {/* Below the fold - deferred rendering for better initial load */}
                <div className="below-fold">
                    <Banner
                        title={bannerDetails.title}
                        description={bannerDetails.description}
                        isGermany={true}
                        buttonText={bannerDetails.buttonText}
                        buttonUrl={bannerDetails.buttonUrl}
                    />
                </div>

                <div className="below-fold">
                    <TeamWithFour teamMembers={teamMembers} />
                </div>
            </div>
        </>
    );
}
