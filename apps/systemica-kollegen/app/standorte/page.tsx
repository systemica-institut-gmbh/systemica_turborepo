import React from "react";
import { Metadata } from "next";
import { locationsData } from "@/config/location";
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
import Link from "next/link";
import { Heading, Text } from "@/components/ui/typography";

const title = "Unsere Standorte - Systemica Kollegen";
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
            areaServed: [
                { "@type": "City", name: "Ulm", addressCountry: "DE" },
                { "@type": "City", name: "Karlsruhe", addressCountry: "DE" },
                { "@type": "City", name: "Stuttgart", addressCountry: "DE" },
            ],
            location: seoConfig.businessInfo.locations.map((loc) => ({
                "@type": "Place",
                name: `Systemica Kollegen ${loc.name}`,
                address: {
                    "@type": "PostalAddress",
                    streetAddress: loc.streetAddress,
                    addressLocality: loc.city,
                    postalCode: loc.postalCode,
                    addressRegion: loc.region,
                    addressCountry: loc.country,
                },
                telephone: loc.telephone,
            })),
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

export default function StandortePage() {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
            <div className="grid space-y-14 overflow-x-hidden pt-12 md:space-y-24 md:pt-16 lg:container lg:mx-auto lg:px-4 lg:pt-20 xl:px-16 2xl:px-24">
                <div className="mx-6 sm:mx-8 lg:mx-0 space-y-14 md:space-y-24">
                {/* Hero Section */}
                <div className="grid grid-cols-1 overflow-x-hidden lg:grid-cols-6 lg:gap-0">
                    <div className="space-y-8 lg:col-span-3 lg:pr-8">
                        <Heading level="h1" className="font-[family-name:var(--font-playfair)] mb-4 text-left">
                            Standorte
                        </Heading>

                        <div className="space-y-6">
                            <Text variant="body">
                                Unsere Standorte sind zentral und sowohl sehr gut mit öffentlichen Verkehrsmitteln als auch mit PKW erreichbar. Bei Anreise mit Ihrem eigenen Fahrzeug empfehlen wir Ihnen die umliegenden Parkhäuser. Unsere Praxen sind modern ausgestattet und ruhig gelegen, um auf Heilung und Regeneration zu fokussieren.
                            </Text>

                            <Text variant="body">
                                Für die erste Kontaktaufnahme können Sie unser Kontaktformular benutzen oder uns telefonisch kontaktieren. Alternativ können Sie uns auch eine E-Mail mit Ihrer Kontaktanfrage schreiben. Die Terminvergabe erfolgt standortübergreifend – so erhalten Sie zeitnah den passenden Termin an Ihrem Wunschstandort.
                            </Text>

                            <Text variant="body">
                                Selbstverständlich bieten wir auf Wunsch auch die Möglichkeit zu Videosprechstunden an.
                            </Text>
                        </div>
                    </div>

                    {/* Empty column for spacing */}
                    <div className="hidden lg:col-span-1 lg:block"></div>

                    <div className="lg:col-span-2 lg:mt-0">
                        <div className="relative hidden h-[24rem] w-full lg:block lg:h-[28rem]">
                            <img
                                src="/Systemica-Kolleginnen-2.jpg"
                                alt="Standorte von Systemica Kollegen"
                                className="absolute inset-0 h-full w-full object-cover"
                                loading="lazy"
                            />
                        </div>
                    </div>
                </div>

                {/* Locations Section */}
                <div className="space-y-10">
                    <div className="grid grid-cols-1 lg:grid-cols-6">
                        <div className="lg:col-span-3">
                            <Heading level="h2" className="font-[family-name:var(--font-playfair)] text-[32px] leading-[42px] mb-4">
                                Zu den Standorten
                            </Heading>
                            <Text variant="body">
                                Entdecken Sie Details zur Anfahrt, sowie standortbezogene Angebote,
                                Behandlungsschwerpunkte und Öffnungszeiten.
                            </Text>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {locationsData.map((location) => {
                            const locationEmails: Record<string, string> = {
                                ulm: "kontakt.ul@systemica-kollegen.de",
                                karlsruhe: "kontakt.ka@systemica-kollegen.de",
                                stuttgart: "kontakt.s@systemica-kollegen.de",
                            };
                            return (
                                <div key={location.id} className="space-y-4">
                                    <Heading level="h3" className="font-[family-name:var(--font-playfair)] text-[32px] leading-[42px]">
                                        Systemica Kollegen in {location.name}
                                    </Heading>
                                    <div className="space-y-1">
                                        {location.address.map((line, index) => (
                                            <Text key={index} variant="body">
                                                {line}
                                            </Text>
                                        ))}
                                    </div>
                                    <div className="space-y-2 mt-4">
                                        <Text variant="body">
                                            <span className="font-semibold">Für den Standort {location.name}:</span>
                                        </Text>
                                        <Text variant="body">
                                            Tel 0731 718 862 50
                                        </Text>
                                        <Text variant="body">
                                            Mail{" "}
                                            <a
                                                href={`mailto:${locationEmails[location.id]}`}
                                                className="text-orange-accent hover:underline"
                                            >
                                                {locationEmails[location.id]}
                                            </a>
                                        </Text>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
                </div>
            </div>
        </>
    );
}
