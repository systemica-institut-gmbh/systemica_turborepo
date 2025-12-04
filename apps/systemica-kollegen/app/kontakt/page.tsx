import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
import { BackgroundBox } from "@/components/BackgroundBox";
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
                {/* Main Title */}
                <div className="pb-16 pt-12 text-center md:pb-20 md:pt-16">
                    <Heading
                        level="h1"
                        className="font-[family-name:var(--font-playfair)] text-[54px] leading-[65px] text-[hsl(var(--dark-teal))]"
                    >
                        Kontact
                    </Heading>
                </div>

                {/* Content Container */}
                <div className="space-y-8 pb-20 lg:mx-auto lg:px-4 xl:px-16 2xl:px-24">
                    <div className="space-y-8 lg:mx-0">
                        {/* First Section - Who is this, anyway? */}
                        <div className="bg-light-teal p-8 md:p-12 lg:p-16">
                            <Text variant="subtitle" className="mb-6">
                                Standorte
                            </Text>

                            <div className="space-y-4">
                                <Heading
                                    level="h2"
                                    className="font-[family-name:var(--font-playfair)] text-[32px] leading-[42px] text-[hsl(var(--dark-teal))]"
                                >
                                    Loren ipsum dolor sit amet
                                </Heading>
                            </div>

                            <Text variant="body" className="mt-8">
                                Unsere Standorte sind zentral und sowohl sehr gut mit öffentlichen Verkehrsmitteln als
                                auch mit PKW erreichbar. Bei Anreise mit Ihrem eigenen Fahrzeug empfehlen wir Ihnen die
                                umliegenden Parkhäuser. Unsere Praxen sind modern ausgestattet und ruhig gelegen, um auf
                                Heilung und Regeneration zu fokussieren.
                            </Text>
                            <Text variant="body" className="mt-4">
                                Für die erste Kontaktaufnahme können Sie unser Kontaktformular benutzen oder uns
                                telefonisch kontaktieren. Alternativ können Sie uns auch eine E-Mail mit Ihrer
                                Kontaktanfrage schreiben. Die Terminvergabe erfolgt standortübergreifend – so erhalten
                                Sie zeitnah den passenden Termin an Ihrem Wunschstandort.
                            </Text>
                            <Text variant="body" className="mt-4">
                                Selbstverständlich bieten wir auf Wunsch auch die Möglichkeit zu Videosprechstunden an.
                            </Text>
                        </div>
                    </div>
                </div>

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
                                            className="bg-light-teal block p-6 transition-shadow duration-300 hover:shadow-lg md:p-8"
                                        >
                                            <Heading
                                                level="h3"
                                                className="mb-2 font-[family-name:var(--font-playfair)] text-[28px] leading-[36px] text-[hsl(var(--dark-teal))]"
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
                                                className="flex items-center justify-center bg-[hsl(var(--orange-accent))] p-6 md:p-8"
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
                                                className="flex items-center justify-center bg-[hsl(var(--orange-accent))] p-6 md:p-8"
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

                {/* Background Box Section */}
                <BackgroundBox />
            </div>
        </>
    );
}
