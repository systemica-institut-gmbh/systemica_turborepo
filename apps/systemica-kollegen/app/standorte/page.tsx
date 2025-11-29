import React from "react";
import { Metadata } from "next";
import { locationsData } from "@/config/location";
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
import Link from "next/link";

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
            <div className="grid w-full space-y-14 overflow-x-hidden pt-12 md:space-y-24 md:px-24 md:pt-16 lg:pt-20">
                {/* Hero Section */}
                <div className="grid grid-cols-1 overflow-x-hidden lg:grid-cols-6 lg:gap-0">
                    <div className="space-y-8 lg:col-span-3 lg:pr-8">
                        <h1 className="font-[family-name:var(--font-playfair)] text-[54px] leading-[65px] mb-4 text-left">
                            Standorte
                        </h1>

                        <div className="space-y-6">
                            <p className="text-body text-secondary-text">
                                Unsere Standorte sind zentral und sowohl sehr gut mit öffentlichen Verkehrsmitteln als auch mit PKW erreichbar. Bei Anreise mit Ihrem eigenen Fahrzeug empfehlen wir Ihnen die umliegenden Parkhäuser. Unsere Praxen sind modern ausgestattet und ruhig gelegen, um auf Heilung und Regeneration zu fokussieren.
                            </p>

                            <p className="text-body text-secondary-text">
                                Für die erste Kontaktaufnahme können Sie unser Kontaktformular benutzen oder uns telefonisch kontaktieren. Alternativ können Sie uns auch eine E-Mail mit Ihrer Kontaktanfrage schreiben. Die Terminvergabe erfolgt standortübergreifend – so erhalten Sie zeitnah den passenden Termin an Ihrem Wunschstandort.
                            </p>

                            <p className="text-body text-secondary-text">
                                Selbstverständlich bieten wir auf Wunsch auch die Möglichkeit zu Videosprechstunden an.
                            </p>
                        </div>
                    </div>

                    {/* Empty column for spacing */}
                    <div className="hidden lg:col-span-1 lg:block"></div>

                    <div className="lg:col-span-2 lg:mt-0">
                        <div className="relative hidden h-[24rem] w-full lg:block lg:h-[28rem]">
                            <img
                                src="/welcome-image.jpeg"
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
                            <h2 className="font-[family-name:var(--font-playfair)] text-[32px] leading-[42px] mb-4">
                                Zu den Standorten
                            </h2>
                            <p className="text-body text-secondary-text">
                                Entdecken Sie Details zur Anfahrt, sowie standortbezogene Angebote,
                                Behandlungsschwerpunkte und Öffnungszeiten.
                            </p>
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
                                    <h3 className="font-[family-name:var(--font-playfair)] text-[32px] leading-[42px]">
                                        Systemica Kollegen in {location.name}
                                    </h3>
                                    <div className="space-y-1">
                                        {location.address.map((line, index) => (
                                            <p key={index} className="text-body text-secondary-text">
                                                {line}
                                            </p>
                                        ))}
                                    </div>
                                    <div className="space-y-2 mt-4">
                                        <p className="text-body text-secondary-text">
                                            <span className="font-semibold">Für den Standort {location.name}:</span>
                                        </p>
                                        <p className="text-body text-secondary-text">
                                            Tel XXXXX
                                        </p>
                                        <p className="text-body text-secondary-text">
                                            Mail{" "}
                                            <a
                                                href={`mailto:${locationEmails[location.id]}`}
                                                className="text-orange-accent hover:underline"
                                            >
                                                {locationEmails[location.id]}
                                            </a>
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </>
    );
}
