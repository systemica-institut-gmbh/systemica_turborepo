import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
import { teamMembers } from "@/config/team-members";
import { Heading, Text } from "@/components/ui/typography";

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
                <section
                    className="relative px-6 lg:px-[calc(50vw-50%+6rem)]"
                    style={{
                        background: "linear-gradient(to bottom, hsl(180 38% 92%), white)",
                        marginLeft: "calc(-50vw + 50%)",
                        marginRight: "calc(-50vw + 50%)",
                        width: "100vw",
                        boxShadow: "inset 0 8px 12px -8px rgba(0, 0, 0, 0.15)",
                    }}
                >
                    {/* Main Title */}
                    <div className="pb-16 pt-12 text-center md:pb-20 md:pt-16">
                        <Heading
                            level="h1"
                            className="text-primary-text font-[family-name:var(--font-playfair)] text-[54px] leading-[65px]"
                        >
                            Ambulance & Team
                        </Heading>
                    </div>

                    {/* Content Container */}
                    <div className="space-y-8 pb-20 lg:mx-auto lg:px-4 xl:px-16 2xl:px-24">
                        <div className="space-y-8 lg:mx-0">
                            {/* First Section - Who is this, anyway? */}
                            <div className="bg-white p-8 md:p-12 lg:p-16">
                                <Text variant="subtitle" className="mb-6">
                                    Wer sind wir eigentlich?
                                </Text>

                                <div className="space-y-4">
                                    <Heading
                                        level="h2"
                                        className="text-primary-text font-[family-name:var(--font-playfair)] text-[32px] leading-[42px]"
                                    >
                                        Systemica & Kolleg:innen
                                    </Heading>
                                </div>

                                <Text variant="body" className="mt-8">
                                    Uns verbindet die Liebe zur Psychotherapie sowohl in der Praxis als auch der Lehre. Wir
                                    sind ein Team von Psychotherapeut:innen, das Menschen auf ihrem Weg zu mehr Klarheit,
                                    Handlungsfähigkeit und innerer Verbundenheit begleitet. Unsere Arbeit ist fachlich
                                    fundiert und zugleich menschlich und zugewandt. Wir begegnen Ihnen mit Respekt,
                                    Transparenz und echter Neugier. Therapie verstehen wir als gemeinsame Arbeit auf
                                    Augenhöhe. Wir achten auf das Tempo, das zu Ihnen passt, und treffen Entscheidungen
                                    nachvollziehbar und gemeinsam. Wir berücksichtigen stets den ganzen Menschen: Gedanken,
                                    Gefühle, Körperempfinden, Verhalten und Beziehungen.
                                </Text>
                                <Text variant="body" className="mt-4">
                                    Bei uns bekommen Sie Psychotherapeut:innen, die methodenintegrativ arbeiten, mit dem
                                    obersten Ziel: Ihrem Heilerfolg.
                                </Text>
                            </div>

                            {/* Second Section - Work Together */}
                            <div className="bg-white p-8 md:p-12 lg:p-16">
                                <Text variant="subtitle" className="mb-6">
                                    Gemeinsam Psychotherapie gestalten
                                </Text>

                                <Heading
                                    level="h2"
                                    className="text-primary-text mb-8 font-[family-name:var(--font-playfair)] text-[32px] leading-[42px]"
                                >
                                    Unser Einsatz für Ihren Heilerfolg
                                </Heading>

                                <Text variant="body">
                                    Bei uns erleben Sie eine Symbiose aus wissenschaftlich und evidenzbasierter
                                    Psychotherapie in Verbindung mit methodenintegrativem therapeutischem Handeln. Wir
                                    arbeiten eng mit dem Systemica Institut, einer Aus-, Fort- und Weiterbildungsstätte für
                                    systemisch-integrative Psychotherapie, zusammen. So sind wir alle als Ambulanzleitung am
                                    Systemica Institut tätig und verbinden dabei Praxis mit Theorie. Das ist unsere Garantie
                                    für beste Fachlichkeit.
                                </Text>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Team Members Grid */}
                <div className="-mx-[calc((100vw-100%)/2)] bg-white px-[calc((100vw-100%)/2)] py-16 md:py-20">
                    <div className="lg:mx-auto lg:px-4 xl:px-16 2xl:px-24">
                        <div className="lg:mx-0">
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                                {teamMembers.map((member, index) => {
                                    // Add accent cards at specific positions
                                    const cards = [];

                                    // Add team member card
                                    cards.push(
                                        <Link
                                            key={member.id}
                                            href={`/team/${member.id}`}
                                            className="bg-light-teal block min-h-[200px] p-6 md:min-h-[240px] md:p-8"
                                        >
                                            <Heading
                                                level="h3"
                                                className="text-primary-text mb-2 font-[family-name:var(--font-playfair)] text-[28px] leading-[36px]"
                                            >
                                                {member.name}
                                            </Heading>
                                            <Text
                                                variant="caption"
                                                className="font-[family-name:var(--font-poppins)] text-[14px] leading-[20px]"
                                            >
                                                {member.title}
                                            </Text>
                                        </Link>
                                    );

                                    // Add first accent card after 2nd team member (index 1)
                                    if (index === 1) {
                                        cards.push(
                                            <div
                                                key="accent-1"
                                                className="flex min-h-[200px] items-center justify-center bg-[hsl(var(--orange-accent))] p-6 md:min-h-[240px] md:p-8"
                                            >
                                                <Heading
                                                    level="h3"
                                                    className="text-center font-[family-name:var(--font-playfair)] text-[24px] leading-[30px] text-white"
                                                >
                                                    Mit Offenheit, Empathie und Vertrauen stehen wir Ihnen als
                                                    Psychotherapeut:innen zur Seite
                                                </Heading>
                                            </div>
                                        );
                                    }

                                    // Add second accent card after 8th team member (index 7)
                                    if (index === 7) {
                                        cards.push(
                                            <div
                                                key="accent-2"
                                                className="flex min-h-[200px] items-center justify-center bg-[hsl(var(--orange-accent))] p-6 md:min-h-[240px] md:p-8"
                                            >
                                                <Heading
                                                    level="h3"
                                                    className="text-center font-[family-name:var(--font-playfair)] text-[24px] leading-[30px] text-white"
                                                >
                                                    Wir freuen uns, Sie auf den Weg in ein für Sie erfüllendes Leben zu
                                                    begleiten.
                                                </Heading>
                                            </div>
                                        );
                                    }

                                    return cards;
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
