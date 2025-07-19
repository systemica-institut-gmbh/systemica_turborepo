import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Playfair_Display } from "next/font/google";

import { cn } from "@repo/utils";
import { Header } from "@repo/ui-shadcnblocks/header";
import { Footer } from "@repo/ui-shadcnblocks/footer";

import { footerColumns, navigationLinks } from "@/config/nav";
import { Logo } from "@/components/logo";

import "../styles/globals.css";
import AssistantWidget from "../components/widget/AssistantWidget";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
});

const playfair = Playfair_Display({
    subsets: ["latin"],
    variable: "--font-playfair",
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
            <body className={cn("bg-background font-sans antialiased", inter.variable, playfair.variable)}>
                <div className={"container"}>
                    <Header menu={navigationLinks} logo={<Logo />} />
                    {children}
                </div>
                <div className={"mt-12"}>
                    <Footer sections={footerColumns} />
                    <AssistantWidget />
                </div>
            </body>
        </html>
    );
}
