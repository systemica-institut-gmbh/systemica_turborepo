import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Playfair_Display } from "next/font/google";
import localFont from "next/font/local";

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
});

const playfair = Playfair_Display({
    subsets: ["latin"],
    variable: "--font-playfair",
});

const metropolis = localFont({
    src: "../fonts/Metropolis/Metropolis-Bold.otf",
    variable: "--font-metropolis",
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
                    "bg-background antialiased",
                    inter.variable,
                    metropolis.className,
                    playfair.variable,
                    "font-sans font-normal"
                )}
            >
                <Header menu={navigationLinks} logo={<Logo />} />
                <div className={"container md:mt-[111.67px]"}>{children}</div>
                <div className={"mt-12"}>
                    <Footer sections={footerColumns} />
                    <LocationSheet />
                </div>
            </body>
        </html>
    );
}
