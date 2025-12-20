import React from "react";
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
import { ServicesHero } from "@/components/services-page/ServicesHero";
import { QuoteSection } from "@/components/services-page/QuoteSection";
import { CostSection } from "@/components/services-page/CostSection";
import { LeistungenTreatmentsSection } from "@/components/services-page/LeistungenTreatmentsSection";
import Image from "next/image";

const title = "Leistungen - Systemica Kollegen";
const description =
    "Private Psychotherapie als Einzel- oder Gruppentherapie. Wir unterstützen Sie bei Depressionen, Angst- und Panikstörungen, Stress und Burnout, Schlaf- und Anpassungsstörungen sowie Trauer.";
const canonical = `${seoConfig.siteUrl}/leistungen`;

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
            "@type": "MedicalBusiness",
            "@id": `${seoConfig.siteUrl}#medicalbusiness`,
            name: seoConfig.businessInfo.name,
            description: description,
            url: seoConfig.siteUrl,
            telephone: seoConfig.businessInfo.telephone,
            email: seoConfig.businessInfo.email,
            medicalSpecialty: ["Psychotherapie", "Klinische Psychologie", "Systemische Therapie"],
            serviceType: [
                "Einzeltherapie",
                "Gruppentherapie",
                "Depression Behandlung",
                "Angststörungen Behandlung",
                "Panikstörungen Behandlung",
                "Stressbewältigung",
                "Burnout Behandlung",
                "Schlafstörungen Behandlung",
                "Trauerbegleitung",
            ],
            paymentAccepted: ["Private Krankenversicherung", "Selbstzahler:innen"],
        },
        {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: seoConfig.siteUrl },
                { "@type": "ListItem", position: 2, name: "Leistungen", item: canonical },
            ],
        },
    ],
});

export const metadata = seoData.metadata;

export default function ServicesPage() {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
            <main className="min-h-screen -mb-32">
                <ServicesHero />
                <QuoteSection />
                <CostSection />
                <LeistungenTreatmentsSection />

                {/* Full Width Photo Section */}
                <section className="relative left-[50%] right-[50%] -ml-[50vw] -mr-[50vw] mt-12 h-[400px] w-screen md:h-[500px] lg:mt-28 lg:h-[600px]">
                    <Image
                        src="/home/home.jpg"
                        alt="Systemica Kollegen"
                        fill
                        className="block object-cover"
                        priority={false}
                    />
                </section>
            </main>
        </>
    );
}
