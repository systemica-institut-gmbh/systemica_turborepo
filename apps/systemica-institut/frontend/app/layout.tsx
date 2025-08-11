import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import Script from "next/script";
import { metroFont } from "@utils/fonts";
import { CustomLayout } from "systemica-components/react";
import { desktopLinks, mobileMenuLinks } from "@/components/header/menuLinks";

const inter = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
    title: "Systemica institut",
    description: "Systemica institut",
};

const menuLinks = { mobileMenuLinks, desktopLinks };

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
            </head>
            <body
                className={`min-h-screen bg-[#fff] text-[#6f7680] ${inter.className} ${inter.variable} ${metroFont.variable}`}
                suppressHydrationWarning={true}
            >
                <CustomLayout isInstitut={true} desktopLinks={menuLinks} logoSrc={"/images/logos/white-logo.png"}>
                    {children}
                </CustomLayout>
            </body>
        </html>
    );
}
