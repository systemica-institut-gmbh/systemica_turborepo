import type { Metadata } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import { PlausibleAnalyticsProvider } from "@repo/analytics-plausible";

// Configure Inter font from Google Fonts
const inter = Inter({
    subsets: ["latin"],
    display: "swap",
    variable: "--font-inter",
});

// Configure Inter Tight font from Google Fonts
const interTight = Inter_Tight({
    subsets: ["latin"],
    display: "swap",
    variable: "--font-inter-tight",
});

export const metadata: Metadata = {
    title: "Psyomat",
    description: "Psyomat Application",
    keywords:
        "psychotherapist, therapist, psychotherapist near me, therapist near me, best psychotherapist training institute, best therapist training institute, best psychotherapist training institute near me, best therapist training institute near me, best pscychotherapy training institute, best therapy training institute, best pscychotherapy training institute near me, best therapy training institute near me",
    robots: "noindex, nofollow",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="de" suppressHydrationWarning className={`${inter.variable} ${interTight.variable}`}>
            <head>
                <Script src="/env" strategy="beforeInteractive" />
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Assistant:wght@200..800&display=swap"
                    rel="stylesheet"
                />
            </head>
            <body className={`${inter.className} ${interTight.className}`}>
                <PlausibleAnalyticsProvider>
                    {children}
                    <Toaster position="top-right" />
                </PlausibleAnalyticsProvider>
            </body>
        </html>
    );
}
