import React from "react";
import { Metadata } from "next";
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
import { BackgroundBox } from "@/components/BackgroundBox";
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
                        className="text-primary-text font-[family-name:var(--font-playfair)] text-[54px] leading-[65px]"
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
                                    className="text-primary-text font-[family-name:var(--font-playfair)] text-[32px] leading-[42px]"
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

                {/* Address Section */}
                <div className="-mx-[calc((100vw-100%)/2)] bg-white px-[calc((100vw-100%)/2)] py-16 md:py-20">
                    <div className="lg:mx-auto lg:px-4 xl:px-16 2xl:px-24">
                        <div className="lg:mx-0">
                            {/* Address Heading */}
                            <div className="pb-12 text-center md:pb-16">
                                <Heading
                                    level="h2"
                                    className="text-primary-text font-[family-name:var(--font-playfair)] text-[42px] leading-[52px]"
                                >
                                    Address
                                </Heading>
                            </div>

                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                                {/* Ulm Location */}
                                <div className="bg-light-teal block p-6 md:p-8">
                                    <Heading
                                        level="h3"
                                        className="text-primary-text mb-4 font-[family-name:var(--font-playfair)] text-[28px] leading-[36px]"
                                    >
                                        Systemica & Kolleg:innen in Ulm
                                    </Heading>
                                    <Text variant="body" className="font-[family-name:var(--font-poppins)]">
                                        Systemica & Kolleg:innen, Münsterplatz 40, 89073 Ulm
                                    </Text>
                                </div>

                                {/* Karlsruhe Location */}
                                <div className="bg-light-teal block p-6 md:p-8">
                                    <Heading
                                        level="h3"
                                        className="text-primary-text mb-4 font-[family-name:var(--font-playfair)] text-[28px] leading-[36px]"
                                    >
                                        Systemica & Kolleg:innen in Karlsruhe
                                    </Heading>
                                    <Text variant="body" className="font-[family-name:var(--font-poppins)]">
                                        Systemica & Kolleg:innen, Ettlinger Straße 59, 76137 Karlsruhe
                                    </Text>
                                </div>

                                {/* Stuttgart Location */}
                                <div className="bg-light-teal block p-6 md:p-8">
                                    <Heading
                                        level="h3"
                                        className="text-primary-text mb-4 font-[family-name:var(--font-playfair)] text-[28px] leading-[36px]"
                                    >
                                        Systemica & Kolleg:innen in Stuttgart
                                    </Heading>
                                    <Text variant="body" className="font-[family-name:var(--font-poppins)]">
                                        Systemica & Kolleg:innen, Martin-Luther-Straße 22, 70372 Stuttgart
                                    </Text>
                                </div>
                            </div>

                            {/* Office Hours Box */}
                            <div className="bg-light-teal mt-6 p-6 text-center md:p-8">
                                <Text
                                    variant="body"
                                    className="font-[family-name:var(--font-poppins)] text-[18px] leading-[28px]"
                                >
                                    Sprechzeiten: Montag – Freitag von 09 – 20 Uhr
                                </Text>
                            </div>

                            {/* Contact Information Grid */}
                            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                                {/* Ulm Contact */}
                                <div className="bg-light-teal block p-6 md:p-8">
                                    <Heading
                                        level="h3"
                                        className="text-primary-text mb-4 font-[family-name:var(--font-playfair)] text-[24px] leading-[32px]"
                                    >
                                        Für den Standort Ulm:
                                    </Heading>
                                    <Text variant="body" className="font-[family-name:var(--font-poppins)]">
                                        Tel XXXXX
                                    </Text>
                                    <Text variant="body" className="mt-2 font-[family-name:var(--font-poppins)]">
                                        Mail kontakt.ul@systemica-kollegen.de
                                    </Text>
                                </div>

                                {/* Karlsruhe Contact */}
                                <div className="bg-light-teal block p-6 md:p-8">
                                    <Heading
                                        level="h3"
                                        className="text-primary-text mb-4 font-[family-name:var(--font-playfair)] text-[24px] leading-[32px]"
                                    >
                                        Für den Standort Karlsruhe:
                                    </Heading>
                                    <Text variant="body" className="font-[family-name:var(--font-poppins)]">
                                        Tel XXXXX
                                    </Text>
                                    <Text variant="body" className="mt-2 font-[family-name:var(--font-poppins)]">
                                        Mail kontakt.ka@systemica-kollegen.de
                                    </Text>
                                </div>

                                {/* Stuttgart Contact */}
                                <div className="bg-light-teal block p-6 md:p-8">
                                    <Heading
                                        level="h3"
                                        className="text-primary-text mb-4 font-[family-name:var(--font-playfair)] text-[24px] leading-[32px]"
                                    >
                                        Für den Standort Stuttgart:
                                    </Heading>
                                    <Text variant="body" className="font-[family-name:var(--font-poppins)]">
                                        Tel XXXXX
                                    </Text>
                                    <Text variant="body" className="mt-2 font-[family-name:var(--font-poppins)]">
                                        Mail kontakt.s@systemica-kollegen.de
                                    </Text>
                                </div>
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
