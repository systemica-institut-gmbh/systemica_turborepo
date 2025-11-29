import type { Metadata } from "next";
import { Inter, Marcellus, Poppins, Playfair_Display } from "next/font/google";

import { cn } from "@repo/utils";

import { Header } from "@/components/header";
import { Footer } from "@/components/Footer";
import { navigationLinks } from "@/config/nav";
import { Logo } from "@/components/logo";
import { Logo2 } from "@/components/logo2";
import { Logo3 } from "@/components/logo3";
import "./styles/globals.css";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    weight: ["300", "400", "500", "600", "700"],
    display: "swap",
    preload: true,
    adjustFontFallback: true,
});

const marcellus = Marcellus({
    subsets: ["latin"],
    variable: "--font-marcellus",
    weight: "400",
    display: "swap",
    preload: true,
});

const poppins = Poppins({
    subsets: ["latin"],
    variable: "--font-poppins",
    weight: ["300", "400"],
    display: "swap",
    preload: true,
});

const playfairDisplay = Playfair_Display({
    subsets: ["latin"],
    variable: "--font-playfair",
    weight: ["400", "500", "600", "700"],
    display: "swap",
    preload: true,
});

export const metadata: Metadata = {
    title: "Systemica Kollegen",
    description: "Psychotherapie und psychologische Beratung",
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
                    marcellus.variable,
                    poppins.variable,
                    playfairDisplay.variable,
                    "font-sans font-normal"
                )}
                suppressHydrationWarning
            >
                <Header menu={navigationLinks} logo={<Logo />} logo2={<Logo2 />} logo3={<Logo3 />} />
                <div className={"container pt-20 pb-32"}>
                    {children}
                </div>
                <div className={"mt-32 md:mt-40"}>
                    <Footer />
                </div>
            </body>
        </html>
    );
}
