import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Playfair_Display } from "next/font/google";
import { Source_Serif_4 } from "next/font/google";

import { cn } from "@repo/utils";

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { footerColumns, navigationLinks } from "@/config/nav";
import { Logo } from "@/components/logo";
import "../styles/globals.css";
import LocationSheet from "@/components/widget/location-sheet";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
    display: "swap",
});

const sourceserif = Source_Serif_4({
    subsets: ["latin"],
    variable: "--font-source-serif",
    weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
    display: "swap",
});

export const metadata: Metadata = {
    title: "Rotter Kollegen",
    description: "Rotter Kollegen",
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
                    "bg-background min-h-screen antialiased",
                    sourceserif.variable,
                    inter.variable,
                    "font-sans font-normal"
                )}
            >
                <Header menu={navigationLinks} logo={<Logo />} />
                <div className={"container mt-12 md:mt-[111.67px]"}>{children}</div>
                <div className={"mt-14 md:mt-24"}>
                    <Footer sections={footerColumns} />
                    <LocationSheet />
                </div>
            </body>
        </html>
    );
}
