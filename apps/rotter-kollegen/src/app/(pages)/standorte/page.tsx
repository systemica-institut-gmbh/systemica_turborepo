import React from "react";
import { Metadata } from "next";
import { Heading, Text } from "@/components/ui/typography";
import { locationsData } from "@/config/location";
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
import Link from "next/link";
import { ChevronRight, Calendar, Mail, Phone } from "lucide-react";

const title = "Unsere Standorte - Rotter & Kolleg:innen";
const description =
    "Unsere Standorte sind modern, ruhig und auf Diskretion ausgelegt. Alle Praxen liegen zentral und sind sehr gut mit dem ÖPNV erreichbar.";
const canonical = `${seoConfig.siteUrl}/standorte`;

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
                { "@type": "ListItem", position: 2, name: "Standorte", item: canonical },
            ],
        },
    ],
});

export const metadata = seoData.metadata;
// this is the Standorte page

export default function StandortePage() {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
            <div className="grid w-full space-y-20 overflow-x-hidden md:space-y-32 md:px-24">
                {/* Hero Section */}
                <div className="grid grid-cols-1 overflow-x-hidden lg:grid-cols-3 lg:gap-0">
                    <div className="space-y-8 lg:col-span-2 lg:pr-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2">
                            <div className="lg:col-span-1">
                                <Heading level="h1" className="mb-4 text-left">
                                    Standorte
                                </Heading>

                                <div className="space-y-6">
                                    <Text variant="body">
                                        Unsere Standorte sind modern, ruhig und auf Diskretion ausgelegt. Alle Praxen
                                        liegen zentral und sind sehr gut mit dem ÖPNV erreichbar. Bei Anreise mit dem
                                        PKW empfehlen wir Ihnen die umliegenden Parkhäuser.
                                    </Text>

                                    <Text variant="body">
                                        Für die erste Kontaktaufnahme nutzen Sie bitte unsere{" "}
                                        <Link href="/terminvereinbarung" className="text-secondary hover:underline">
                                            Terminvereinbarung
                                        </Link>
                                        . Die Terminvergabe erfolgt standortübergreifend – so erhalten Sie zeitnah den
                                        passenden Termin an Ihrem Wunschstandort.
                                    </Text>

                                    <Text variant="body">
                                        Auf Wunsch bieten wir auch die Möglichkeit zu Videosprechstunden an.
                                    </Text>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-1 lg:mt-0">
                        <div className="relative hidden h-[24rem] w-full lg:block lg:h-[28rem]">
                            <picture>
                                <source
                                    type="image/avif"
                                    srcSet="/pages/standorte-w640.avif 640w,
                                            /pages/standorte-w768.avif 768w,
                                            /pages/standorte-w960.avif 960w,
                                            /pages/standorte-w1200.avif 1200w"
                                    sizes="(max-width: 1024px) 0vw, 33vw"
                                />
                                <source
                                    type="image/webp"
                                    srcSet="/pages/standorte-w640.webp 640w,
                                            /pages/standorte-w768.webp 768w,
                                            /pages/standorte-w960.webp 960w,
                                            /pages/standorte-w1200.webp 1200w"
                                    sizes="(max-width: 1024px) 0vw, 33vw"
                                />
                                <img
                                    src="/pages/standorte-w768.webp"
                                    alt="Standorte von Rotter & Kolleg:innen"
                                    className="absolute inset-0 h-full w-full object-cover"
                                    loading="lazy"
                                />
                            </picture>
                        </div>
                    </div>
                </div>

                {/* Locations Section */}
                <div className="space-y-10">
                    <div className="grid grid-cols-1 lg:grid-cols-3">
                        <div className="lg:col-span-1">
                            <Heading level="h2" className="mb-4">
                                Zu den Standorten
                            </Heading>
                            <Text variant="body" className="text-secondary-text">
                                Entdecken Sie Details zur Anfahrt, sowie standortbezogenenen Angeboten,
                                Behandlungsschwerpunkte und Öffnungszeiten.
                            </Text>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {locationsData.map((location) => (
                            <div key={location.id} className="space-y-4">
                                <Heading level="h3" className="text-primary-text">
                                    Rotter & Kolleg:innen in {location.name}
                                </Heading>
                                <div className="space-y-1">
                                    {location.address.map((line, index) => (
                                        <Text key={index} variant="body" className="text-secondary-text">
                                            {line}
                                        </Text>
                                    ))}
                                </div>
                                <Link
                                    href={location.locationLink}
                                    className="text-primary inline-flex items-center font-medium hover:opacity-70"
                                >
                                    Mehr erfahren
                                    <ChevronRight className="ml-1 h-4 w-4" />
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>

                {/* General Information Section */}
                <div className="space-y-10">
                    <div className="grid grid-cols-1 lg:grid-cols-3">
                        <div className="lg:col-span-1">
                            <Heading level="h2" className="mb-4">
                                Allgemeine Informationen
                            </Heading>
                            <Text variant="body" className="text-secondary-text">
                                Rotter & Kolleg:innen, eine Marke der Systemica Institut GmbH, steht als Privatambulanz
                                für Psychotherapie, Beratung und Coaching zur Verfügung.
                            </Text>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">
                        {/* Zentrale Postanschrift */}
                        <div className="space-y-6 lg:col-span-2">
                            <Heading level="h3">Zentrale Postanschrift</Heading>
                            <div className="space-y-0.5">
                                <Text variant="body" className="text-secondary-text">
                                    Rotter & Kollegen
                                </Text>
                                <Text variant="body" className="text-secondary-text">
                                    c/o Systemica Institut GmbH
                                </Text>
                                <Text variant="body" className="text-secondary-text">
                                    CAYA Postbox 772836
                                </Text>
                                <Text variant="body" className="text-secondary-text">
                                    96035 Bamberg
                                </Text>
                            </div>
                            <Text variant="body" className="text-secondary-text">
                                Die oben genannte Anschrift befindet sich in Bamberg, da wir mit einem Dienstleister
                                kooperieren.
                            </Text>
                        </div>

                        {/* Empty column for white space */}
                        <div className="hidden lg:block"></div>

                        {/* Zentrale Kontaktaufnahme */}
                        <div className="space-y-6 lg:col-span-2">
                            <Heading level="h3">Zentrale Kontaktaufnahme</Heading>
                            <Text variant="body" className="text-secondary-text">
                                Bitte kontaktieren Sie uns mittels der digitalen Terminvereinbarung oder rufen Sie uns
                                an.
                            </Text>
                            <div className="space-y-4">
                                <Link
                                    href="/terminvereinbarung"
                                    className="text-primary flex items-center gap-2 hover:opacity-70"
                                >
                                    <Calendar className="text-secondary h-5 w-5" />
                                    <Text variant="body" className="text-secondary">
                                        Termin anfragen
                                    </Text>
                                </Link>
                                <Link
                                    href="mailto:kontakt@rotter-kollegen.de"
                                    className="text-primary flex items-center gap-2 hover:opacity-70"
                                >
                                    <Mail className="text-secondary h-5 w-5" />
                                    <Text variant="body" className="text-secondary">
                                        kontakt@rotter-kollegen.de
                                    </Text>
                                </Link>
                                <Link
                                    href="tel:+4973171886250"
                                    className="text-primary flex items-center gap-2 hover:opacity-70"
                                >
                                    <Phone className="text-secondary h-5 w-5" />
                                    <Text variant="body" className="text-secondary">
                                        0731 718 862 50
                                    </Text>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
