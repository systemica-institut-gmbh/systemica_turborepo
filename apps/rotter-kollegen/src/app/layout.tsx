import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Playfair_Display } from "next/font/google";
import "./globals.css";
import { NavbarWithGutters } from "@repo/ui/components/navbar/navbar-with-gutters";
import { ThemeProvider } from "@repo/ui/components/theme-provider";
import Link from "next/link";
import { FooterWithGutters } from "@repo/ui/components/footer/footer-with-gutters";
import AssistantWidget from "../components/widget/AssistantWidget";

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
});

export const metadata: Metadata = {
  title: "Rotter Kollegen",
  description: "Rotter Kollegen",
};

const footerColumns = [
  {
    title: "Administratives",
    items: [
      { label: "Impressum", href: "/impressum" },
      { label: "Psychotherapie Ulm Privat", href: "/psychotherapie-ulm-privat" },
      { label: "Psychotherapie Stuttgart Privat", href: "/psychotherapie-stuttgart-privat" },
      { label: "Psychotherapie Karlsruhe Privat", href: "/psychotherapie-karlsruhe-privat" },
    ],
  },
  {
    title: "Ambulanz Ulm",
    items: [
      { label: "AGB", href: "/agb" },
      { label: "Psychologe Ulm", href: "/psychologe-ulm" },
      { label: "Psychologe Stuttgart", href: "/psychologe-stuttgart" },
      { label: "Psychologe Karlsruhe", href: "/psychologe-karlsruhe" },
    ],
  },
  {
    title: "Ambulanz Stuttgart",
    items: [
      { label: "Datenschutz", href: "/datenschutz" },
      { label: "Coach Ulm", href: "/coach-ulm" },
      { label: "Coach Stuttgart", href: "/coach-stuttgart" },
      { label: "Coach Karlsruhe", href: "/coach-karlsruhe" },
    ],
  },
  {
    title: "Ambulanz Karlsruhe",
    items: [
      { label: "Beratung Ulm", href: "/beratung-ulm" },
      { label: "Beratung Stuttgart", href: "/beratung-stuttgart" },
      { label: "Beratung Karlsruhe", href: "/beratung-karlsruhe" },
    ],
  },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${playfair.variable} font-sans antialiased min-h-screen bg-[--background] text-[--foreground] max-w-[100vw] overflow-x-hidden`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <NavbarWithGutters logoText="Rotter"></NavbarWithGutters>
          <main className="min-h-[calc(100vh-510px)]">
            {children}
          </main>
          <FooterWithGutters
            columns={footerColumns}
            copyrightText="© 2024 Rotter Kollegen"
            LinkComponent={Link}
            showSocialLinks={false}
            showNewsletter={false}
          />
          <AssistantWidget />
        </ThemeProvider>
      </body>
    </html>
  );
}
