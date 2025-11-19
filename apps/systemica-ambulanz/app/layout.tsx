import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import { generateMetadataFactory } from "@rrfo/seo/nextjs";
import { seoConfig } from "@/utils/seo";

import { PlausibleAnalyticsProvider } from "@repo/analytics-plausible";
import { metroFont } from "@/utils/fonts";
import CustomLayout from "@/components/CustomLayout";

const inter = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
    title: "Ambulante Psychotherapie - Aufnahme Online Oder Telefonisch",
    description:
        "Ambulante Psychotherapie: Als Neupatient:in können Sie uns unter 0731 718 862 42 erreichen oder unser digitales Patient:innenportal zur Terminvergabe nutzen.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="de">
            <head>
                <Script
                    type="module"
                    src="/systemica-components/components/components.esm.js"
                    strategy="beforeInteractive"
                />
                <Script
                    id="stencil-asset-path"
                    strategy="beforeInteractive"
                    dangerouslySetInnerHTML={{
                        __html: `window.stencil = window.stencil || {}; window.stencil.assetPath = '/systemica-components/';`,
                    }}
                />
                <Script src="/env" strategy="beforeInteractive" />
            </head>
            <body
                className={`min-h-screen bg-[#fff] text-[#6f7680] ${inter.className} ${inter.variable} ${metroFont.variable}`}
                suppressHydrationWarning={true}
            >
                <PlausibleAnalyticsProvider>
                    <CustomLayout>{children}</CustomLayout>
                </PlausibleAnalyticsProvider>
            </body>
        </html>
    );
}
