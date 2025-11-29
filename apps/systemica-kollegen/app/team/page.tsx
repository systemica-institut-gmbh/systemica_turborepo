import React from "react";
import { Metadata } from "next";
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";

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
            <div className="min-h-screen bg-white -mx-[calc((100vw-100%)/2)] px-[calc((100vw-100%)/2)]">
                {/* Main Title */}
                <div className="text-center pt-12 pb-16 md:pt-16 md:pb-20">
                    <h1 className="font-[family-name:var(--font-playfair)] text-[54px] leading-[65px] text-[hsl(var(--dark-teal))]">
                        Ambulance & Team
                    </h1>
                </div>

                {/* Content Container */}
                <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 space-y-8 pb-20">
                    {/* First Section - Who is this, anyway? */}
                    <div className="bg-[hsl(var(--sage-green))] p-8 md:p-12 lg:p-16">
                        <p className="text-subtitle text-[hsl(var(--orange-accent))] mb-6">
                            WHO IS THIS, ANYWAY?
                        </p>

                        <div className="space-y-4">
                            <h2 className="font-[family-name:var(--font-playfair)] text-[32px] leading-[42px] text-[hsl(var(--dark-teal))]">
                                The outpatient clinic for mental health.
                            </h2>
                            <h2 className="font-[family-name:var(--font-playfair)] text-[32px] leading-[42px] text-[hsl(var(--dark-teal))]">
                                The outpatient clinic of the ISFT institute.
                            </h2>
                        </div>

                        <p className="text-body text-secondary-text mt-8 leading-relaxed">
                            As part of our outpatient psychotherapy services, you will receive comprehensive support from our highly qualified professionals, with personalized attention and one of the most modern treatment programs. We also offer additional services – wherever they are beneficial to your therapeutic work. These may also be covered by your health insurance. You can learn more about this in a personal consultation.
                        </p>
                    </div>

                    {/* Second Section - Work Together */}
                    <div className="bg-[hsl(var(--sage-green))] p-8 md:p-12 lg:p-16">
                        <p className="text-subtitle text-[hsl(var(--orange-accent))] mb-6">
                            WORK TOGETHER!
                        </p>

                        <h2 className="font-[family-name:var(--font-playfair)] text-[32px] leading-[42px] text-[hsl(var(--dark-teal))] mb-8">
                            A guarantee of top-quality expertise.
                        </h2>

                        <p className="text-body text-secondary-text leading-relaxed">
                            With us, you'll experience a symbiosis of modern scientific therapy models and systemic therapy as an independent therapeutic approach. We work closely with the ISFT, the Institute for Systemic Research, Therapy and Counseling – a guarantee of the highest professional standards!
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}
