import type { Metadata } from "next";
import { Assistant } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";

const assistant = Assistant({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
    display: "swap",
});

export const metadata: Metadata = {
    title: "sysbehave - Privatpraxis für Psychotherapie, Beratung & Coaching",
    description:
        "Sysbehave ist ein innovatives psychotherapeutisches Programm, das Unterstützung und Techniken zur Verbesserung Ihrer psychischen Gesundheit bietet. Erfahren Sie heute mehr!",
    icons: {
        icon: "/favicon.svg",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="de">
            <body>
                <div className={`${assistant.className} bg-background min-h-screen`}>
                    <Header />
                    {children}
                </div>
            </body>
        </html>
    );
}
