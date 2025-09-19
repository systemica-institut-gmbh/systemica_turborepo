import { Inter } from "next/font/google";
import "./globals.css";

import Script from "next/script";
import { metroFont } from "@/utils/fonts";
import CustomLayout from "@/components/CustomLayout";
import { generateMetadataFactory } from "@rrfo/seo/nextjs";
import { SEO_CONSTANTS, createPageMetadata } from "@/config/seo";

const inter = Inter({ subsets: ["latin"], variable: "--font-body" });

export const generateMetadata = generateMetadataFactory(async () => {
    const title = "Ambulante Psychotherapie - Aufnahme Online Oder Telefonisch";
    const description = SEO_CONSTANTS.defaultDescription;

    return createPageMetadata(title, description);
}) as any;

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="de">
            <head>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link rel="dns-prefetch" href="//systemica-ambulanz.de" />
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
            </head>
            <body
                className={`min-h-screen bg-[#fff] text-[#6f7680] ${inter.className} ${inter.variable} ${metroFont.variable}`}
                suppressHydrationWarning={true}
            >
                <CustomLayout>{children}</CustomLayout>
            </body>
        </html>
    );
}
