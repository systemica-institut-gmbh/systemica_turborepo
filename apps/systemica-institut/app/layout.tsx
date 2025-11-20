import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import Script from "next/script";
import { PlausibleAnalyticsProvider } from "@repo/analytics-plausible";
import { metroFont } from "@utils/fonts";
import CustomLayout from "@components/CustomLayout";
import { createLayoutMetadata } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";

const inter = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = createLayoutMetadata({
    siteName: seoConfig.siteName,
    description: seoConfig.defaultDescription,
    url: seoConfig.siteUrl,
    locale: seoConfig.openGraph.locale,
    type: "website",
});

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
