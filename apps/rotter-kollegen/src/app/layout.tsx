import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Source_Serif_4 } from "next/font/google";

import { cn } from "@repo/utils";

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { contentSections, administrativeSection, navigationLinks } from "@/config/nav";
import { Logo } from "@/components/logo";
import { Logo2 } from "@/components/logo2";
import "../styles/globals.css";
import LocationSheet from "@/components/widget/location-sheet";
import { Logo3 } from "@/components/logo3";
import { CookieBanner } from "@/components/cookies/cookie-banner";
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
    title: { default: "Rotter & Kolleg:innen", template: "%s | Rotter & Kolleg:innen" },
    description: seoConfig.defaultDescription,
};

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
                <CookieBanner isGermany={true} />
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
            </body>
        </html>
    );
}
