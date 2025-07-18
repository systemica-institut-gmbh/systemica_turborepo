import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Playfair_Display } from "next/font/google";

import { cn } from "@repo/utils";
import { footerColumns, navigationLinks } from "@/config/nav";
import { Logo } from "@/components/logo";

import "../styles/globals.css";
import { Header } from "../components/header";
// import navigationLinks from "../components/config/nav";
// import { NavbarWithGutters } from "@repo/ui/components/navbar/navbar-with-gutters";
// import { ThemeProvider } from "@repo/ui/components/theme-provider";
// import { FooterWithGutters } from "@repo/ui/components/footer/footer-with-gutters";
import AssistantWidget from "../components/widget/AssistantWidget";
import { Footer } from "../components/footer";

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
//         className={`${inter.variable} ${playfair.variable} font-sans antialiased min-h-screen bg-background text-[--foreground] max-w-[100vw] overflow-x-hidden`}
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
//           <main className=" w-full justify-center links-center min-h-[calc(100vh-510px)]">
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
        <html lang={"de-DE"}>
            <body className={cn("bg-background font-sans antialiased", inter.variable, playfair.variable)}>
                <div className={"container"}>
                    <Header menu={navigationLinks} logo={<Logo />} />
                    {children}
                </div>
                <div className="mt-12">
                    <Footer sections={footerColumns} />
                    <AssistantWidget />
                </div>
            </body>
        </html>
    );
}
