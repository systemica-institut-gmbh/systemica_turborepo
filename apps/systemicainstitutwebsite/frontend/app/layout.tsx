import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import Script from "next/script";
import { metroFont } from "@/utils/fonts";
import CustomLayout from "@/components/CustomLayout";

const inter = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
    title: "Systemica institut",
    description: "Systemica institut",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="de">
            <Script type="module" src="/node_modules/components/dist/esm/index.js" />
            <body
                className={`min-h-screen bg-[#fff] text-[#6f7680] ${inter.className} ${inter.variable} ${metroFont.variable}`}
            >
                <CustomLayout>{children}</CustomLayout>
            </body>
        </html>
    );
}
