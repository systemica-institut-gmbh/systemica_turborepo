import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Source_Serif_4 } from "next/font/google";
import { seoConfig } from "@/config/seo";
import { createMetadata } from "@rrfo/seo/nextjs";
import { cn } from "@repo/utils";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { contentSections, administrativeSection, navigationLinks } from "@/config/nav";
import { Logo } from "@/components/logo";
import { Logo2 } from "@/components/logo2";
import "../styles/globals.css";
import LocationSheet from "@/components/widget/location-sheet";
import { Logo3 } from "@/components/logo3";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    weight: ["300", "400", "500", "600", "700"],
    display: "swap",
});

const sourceserif = Source_Serif_4({
    subsets: ["latin"],
    variable: "--font-source-serif",
    weight: ["300", "400", "500", "600", "700"],
    display: "swap",
});

export const metadata: Metadata = createMetadata({
    title: seoConfig.defaultTitle,
    description: seoConfig.defaultDescription,
    keywords: seoConfig.keywords,
    canonical: seoConfig.siteUrl,
    openGraph: {
        title: seoConfig.defaultTitle,
        description: seoConfig.defaultDescription,
        type: "website",
        siteName: seoConfig.siteName,
        locale: seoConfig.openGraph.locale,
        url: seoConfig.siteUrl,
        images: [
            {
                url: `${seoConfig.siteUrl}/logo/rotter-kollegen-logo.svg`,
                width: 1200,
                height: 630,
                alt: "Rotter & Kollegen Logo",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        site: seoConfig.twitter.site,
        title: seoConfig.defaultTitle,
        description: seoConfig.defaultDescription,
    },
    // Add structured data to metadata
    structuredData: [
        // Organization
        {
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": `${seoConfig.siteUrl}#organization`,
            name: seoConfig.businessInfo.legalName,
            alternateName: seoConfig.businessInfo.name,
            url: seoConfig.siteUrl,
            logo: `${seoConfig.siteUrl}/logo/rotter-kollegen-logo.svg`,
            description: seoConfig.businessInfo.description,
            email: seoConfig.businessInfo.email,
            telephone: seoConfig.businessInfo.telephone,
            address: seoConfig.businessInfo.locations.map((location) => ({
                "@type": "PostalAddress",
                streetAddress: location.streetAddress,
                addressLocality: location.city,
                postalCode: location.postalCode,
                addressRegion: location.region,
                addressCountry: location.country,
            })),
            areaServed: [
                {
                    "@type": "City",
                    name: "Ulm",
                },
                {
                    "@type": "City",
                    name: "Stuttgart",
                },
                {
                    "@type": "City",
                    name: "Karlsruhe",
                },
            ],
            serviceType: [
                "Psychotherapie",
                "Psychologische Beratung",
                "Coaching",
                "Systemische Therapie",
                "Verhaltenstherapie",
            ],
        },
        // Website
        {
            "@context": "https://schema.org",
            "@type": "WebSite",
            "@id": `${seoConfig.siteUrl}#website`,
            url: seoConfig.siteUrl,
            name: seoConfig.siteName,
            description: seoConfig.defaultDescription,
            publisher: {
                "@id": `${seoConfig.siteUrl}#organization`,
            },
            inLanguage: "de-DE",
        },
    ],
});

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang={"de-DE"}>
            <body
                className={cn(
                    "bg-background antialiased",
                    sourceserif.variable,
                    inter.variable,
                    "font-sans font-normal"
                )}
            >
                <Header menu={navigationLinks} logo={<Logo />} logo2={<Logo2 />} logo3={<Logo3 />} />
                {/* 
                Updated spacing to account for fixed header:
                - Mobile: pt-24 (96px) - accounts for mobile header height
                - Desktop: lg:pt-32 (128px) - accounts for desktop header height
                Using padding-top instead of margin-top for more reliable spacing
                */}
                <div className={"container pt-32 lg:pt-40"}>{children}</div>
                <div className={"mt-32 md:mt-40"}>
                    <Footer contentSections={contentSections} administrativeSection={administrativeSection} />
                    <LocationSheet />
                </div>
            </body>
        </html>
    );
}
