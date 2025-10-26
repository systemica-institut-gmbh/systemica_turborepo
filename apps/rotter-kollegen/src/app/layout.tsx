import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Source_Serif_4 } from "next/font/google";
import PlausibleProvider from "next-plausible";

import { cn } from "@repo/utils";

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { contentSections, administrativeSection, navigationLinks } from "@/config/nav";
import { Logo } from "@/components/logo";
import { Logo2 } from "@/components/logo2";
import "../styles/globals.css";
import LocationSheet from "@/components/widget/location-sheet";
import { Logo3 } from "@/components/logo3";
import { seoConfig } from "@/config/seo";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    weight: ["300", "400", "500", "600", "700"],
    display: "swap",
    preload: true,
    adjustFontFallback: true,
});

const sourceserif = Source_Serif_4({
    subsets: ["latin"],
    variable: "--font-source-serif",
    weight: ["300", "400", "500", "600", "700"],
    display: "swap",
    preload: true,
    adjustFontFallback: true,
});

export const metadata: Metadata = {
    metadataBase: new URL(seoConfig.siteUrl),
    title: "Rotter & Kolleg:innen",
    description: seoConfig.defaultDescription,
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang={"de-DE"}>
            <head>
                {/* Critical resource hints for performance */}
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

                {/* Preload LCP image for faster load - prioritize AVIF for mobile */}
                <link
                    rel="preload"
                    as="image"
                    href="/home/rotter-kollegen-home-w640.avif"
                    type="image/avif"
                    imageSrcSet="/home/rotter-kollegen-home-w320.avif 320w,
                                 /home/rotter-kollegen-home-w384.avif 384w,
                                 /home/rotter-kollegen-home-w480.avif 480w,
                                 /home/rotter-kollegen-home-w640.avif 640w,
                                 /home/rotter-kollegen-home-w768.avif 768w"
                    imageSizes="(max-width: 768px) 100vw, 50vw"
                    fetchPriority="high"
                />
            </head>
            <body
                className={cn(
                    "bg-background antialiased",
                    sourceserif.variable,
                    inter.variable,
                    "font-sans font-normal"
                )}
                suppressHydrationWarning
            >
                <PlausibleProvider
                    domain="rotter-kollegen.de"
                    customDomain="https://plausible.rrfo.de"
                    scriptProps={{
                        src: "https://plausible.rrfo.de/js/script.file-downloads.hash.outbound-links.pageview-props.tagged-events.js",
                    }}
                >
                    <Header menu={navigationLinks} logo={<Logo />} logo2={<Logo2 />} logo3={<Logo3 />} />
                    {/*
                    Updated spacing to account for fixed header:
                    - Mobile: pt-24 (96px) - accounts for mobile header height
                    - Desktop: lg:pt-32 (128px) - accounts for desktop header height
                    Using padding-top instead of margin-top for more reliable spacing
                    */}
                    <div className={"container"} style={{ paddingTop: "var(--content-padding-top, 128px)" }}>
                        {children}
                    </div>
                    <div className={"mt-32 md:mt-40"}>
                        <Footer contentSections={contentSections} administrativeSection={administrativeSection} />
                        <LocationSheet />
                    </div>
                </PlausibleProvider>
            </body>
        </html>
    );
}
