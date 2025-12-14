import React from "react";
import Image from "next/image";
import { Metadata } from "next";
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
import LocationContactSection from "@/components/kontakt/LocationContactSection";
import KontaktPage from "@/components/terminvereinbarung/kontakt-page";

const title = "Kontakt & Terminvereinbarung - Systemica Kollegen";
const description =
    "Kontaktieren Sie Systemica Kollegen für private Psychotherapie. Vereinbaren Sie einen Termin an unseren Standorten in Ulm, Karlsruhe oder Stuttgart.";
const canonical = `${seoConfig.siteUrl}/kontakt`;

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
            "@type": "ContactPage",
            "@id": `${canonical}#contactpage`,
            url: canonical,
            name: title,
            description: description,
            mainEntity: {
                "@type": "Organization",
                "@id": `${seoConfig.siteUrl}#organization`,
                name: seoConfig.businessInfo.name,
                telephone: seoConfig.businessInfo.telephone,
                email: seoConfig.businessInfo.email,
            },
        },
        {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: seoConfig.siteUrl },
                { "@type": "ListItem", position: 2, name: "Kontakt", item: canonical },
            ],
        },
    ],
});

export const metadata = seoData.metadata;

export default function ContactPage() {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
            <div className="-mx-[calc((100vw-100%)/2)] min-h-screen bg-white px-[calc((100vw-100%)/2)]">
                {/* Location and Contact Information Section */}
                <LocationContactSection />

                {/* Terminvereinbarung Section */}
                <div id="terminvereinbarung">
                    <KontaktPage />
                </div>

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
