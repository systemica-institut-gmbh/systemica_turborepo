import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
import { HeroSection } from "@/components/HeroSection";
import { WelcomeSection } from "@/components/WelcomeSection";
import { PromiseSection } from "@/components/PromiseSection";
import { ServicesSection } from "@/components/services";
import { TreatmentsSection } from "@/components/TreatmentsSection";
import { QuotesSection } from "@/components/QuotesSection";
import { BackgroundBox } from "@/components/BackgroundBox";

const title = "Systemica Kollegen - Private Psychotherapie";
const description =
    "Private Psychotherapie als Einzel- oder Gruppentherapie. Wir unterstützen Sie bei Depressionen, Angst- und Panikstörungen, Stress und Burnout, Schlaf- und Anpassungsstörungen sowie Trauer.";
const canonical = seoConfig.siteUrl;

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
                publisher: {
                    "@id": `${seoConfig.siteUrl}#organization`,
                },
            },
        },
        {
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": `${seoConfig.siteUrl}#organization`,
            name: seoConfig.businessInfo.name,
            legalName: seoConfig.businessInfo.legalName,
            url: seoConfig.siteUrl,
            telephone: seoConfig.businessInfo.telephone,
            email: seoConfig.businessInfo.email,
            description: seoConfig.businessInfo.description,
            address: seoConfig.businessInfo.locations.map((loc) => ({
                "@type": "PostalAddress",
                streetAddress: loc.streetAddress,
                addressLocality: loc.city,
                postalCode: loc.postalCode,
                addressRegion: loc.region,
                addressCountry: loc.country,
            })),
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
                "Trauerbegleitung"
            ],
            paymentAccepted: ["Private Krankenversicherung", "Selbstzahler:innen"],
            priceRange: "$$",
        },
        {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: seoConfig.siteUrl },
            ],
        },
    ],
});

export const metadata = seoData.metadata;

export default function Home() {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
            <HeroSection />
            <main className="min-h-screen">
                <WelcomeSection />
                <PromiseSection />
                <ServicesSection />
                <TreatmentsSection />
                <QuotesSection />
                <BackgroundBox />
            </main>
        </>
    );
}
