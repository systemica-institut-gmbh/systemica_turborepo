import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Playfair_Display } from "next/font/google";
import { cn } from "@repo/utils";
import "./globals.css";
import { NavbarWithGutters } from "@repo/ui/components/navbar/navbar-with-gutters";
import { ThemeProvider } from "@repo/ui/components/theme-provider";
import Link from "next/link";
import { FooterWithGutters } from "@repo/ui/components/footer/footer-with-gutters";
import AssistantWidget from "../components/widget/AssistantWidget";
import { Toaster } from "@repo/ui-shadcn/toaster";
import { Button } from "@repo/ui-shadcn/button";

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

const footerColumns = [
  {
    title: "Administratives",
    items: [
      { label: "Impressum", href: "/impressum" },
      { label: "AGB", href: "/agb" },
      { label: "Datenschutz", href: "/datenschutz" },
    ],
  },
  {
    title: "Ambulanz Ulm",
    items: [
      {
        label: "Psychotherapie Ulm Privat",
        href: "/psychotherapie-ulm-privat",
      },
      { label: "Psychologe Ulm", href: "/psychologe-ulm" },
      { label: "Coach Ulm", href: "/coach-ulm" },
      { label: "Beratung Ulm", href: "/beratung-ulm" },
    ],
  },
  {
    title: "Ambulanz Stuttgart",
    items: [
      {
        label: "Psychotherapie Stuttgart Privat",
        href: "/psychotherapie-stuttgart-privat",
      },
      { label: "Psychologe Stuttgart", href: "/psychologe-stuttgart" },
      { label: "Coach Stuttgart", href: "/coach-stuttgart" },
      { label: "Beratung Stuttgart", href: "/beratung-stuttgart" },
    ],
  },
  {
    title: "Ambulanz Karlsruhe",
    items: [
      {
        label: "Psychotherapie Karlsruhe Privat",
        href: "/psychotherapie-karlsruhe-privat",
      },
      { label: "Psychologe Karlsruhe", href: "/psychologe-karlsruhe" },
      { label: "Coach Karlsruhe", href: "/coach-karlsruhe" },
      { label: "Beratung Karlsruhe", href: "/beratung-karlsruhe" },
    ],
  },
];

const navigationLinks = [
  { label: "Unser Team", href: "/unser-team" },
  { label: "Private Psychotherapie", href: "/private-psychotherapie" },
  { label: "Kontakt", href: "/kontakt" },
  { label: "Kosten", href: "/kosten" },
  { label: "Häufige Fragen", href: "/haufige-fragen" },
];

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="en" suppressHydrationWarning>
//       <head>
//         <link
//           rel="icon"
//           href="/rotter-kollegen-favicon.svg"
//           type="image/svg+xml"
//         />
//       </head>
//       <body
//         className={`${inter.variable} ${playfair.variable} font-sans antialiased min-h-screen bg-gray-200 text-[--foreground] max-w-[100vw] overflow-x-hidden`}
//       >
//         <ThemeProvider
//           attribute="class"
//           defaultTheme="system"
//           enableSystem
//           disableTransitionOnChange
//         >
//           <NavbarWithGutters
//             logoImg="/rotter-kollegen-logo.svg"
//             navigationLinks={navigationLinks}
//             LinkComponent={Link}
//           />
//           <main className=" w-full justify-center items-center min-h-[calc(100vh-510px)]">
//             {children}
//           </main>
//           <FooterWithGutters
//             columns={footerColumns}
//             copyrightText="© 2024 Rotter Kollegen"
//             LinkComponent={Link}
//             showSocialLinks={false}
//             showNewsletter={false}
//           />
//           <AssistantWidget />
//         </ThemeProvider>
//       </body>
//     </html>
//   );
// }

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang={"en"}>
      <body
        className={cn(
          "bg-fog-100 min-h-screen font-sans antialiased  text-[--foreground] max-w-[100vw] overflow-x-hidden",
          inter.variable,
          playfair.variable
        )}
      >
        {children}
        <AssistantWidget />
        <Button variant="destructive" className="text-black">
          ABdum
        </Button>
        <Toaster />
      </body>
    </html>
  );
}
