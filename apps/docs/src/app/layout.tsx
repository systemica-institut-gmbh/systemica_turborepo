import type { Metadata } from 'next';
import '../styles/globals.css';
import Header from '@ui-mui/header';
import Footer from '@ui-mui/footer';
import { ThemeProvider } from '../components/themeProvider';
import { FormProvider } from "../context/forms.context";

export const metadata: Metadata = {
    title: 'Systemica Institut',
    description: 'Systemica Documentation Portal',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const navigationLinks = [
        {
            text: "Institut",
            href: "https://systemica-institut.de",
            title: "Systemica Institut",
            target: "_blank",
            rel: "noreferrer"
        },
        {
            text: "Ambulanz",
            href: "https://systemica-ambulanz.de",
            title: "Systemica Ambulanz",
            target: "_blank",
            rel: "noreferrer"
        },
        {
            text: "Psychofy®",
            href: "https://psychofy.de",
            title: "Psychofy®",
            target: "_blank",
            rel: "noreferrer"
        }
    ]

    const footerLinks = [
        {
            text: "Institut",
            href: "https://systemica-institut.de",
            title: "Systemica Institut",
            target: "_blank",
            rel: "noreferrer",
            showSeparator: true
        },
        {
            text: "Ambulanz",
            href: "https://systemica-ambulanz.de",
            title: "Systemica Ambulanz",
            target: "_blank",
            rel: "noreferrer",
            showSeparator: true
        },
        {
            text: "Kontakt",
            href: "https://systemica-institut.de/kontakt",
            title: "Kontakt",
            target: "_blank",
            rel: "noreferrer",
            showSeparator: true
        },
        {
            text: "Datenschutz",
            href: 'https://systemica-institut.de/datenschutz',
            title: "Datenschutz",
            target: "_blank",
            rel: "noreferrer",
            showSeparator: true
        },
        {
            text: "Impressum",
            href: 'https://systemica-institut.de/impressum',
            title: "Impressum",
            target: "_blank",
            rel: "noreferrer",
            showSeparator: false
        }
    ]

    return (
        <html lang="de">
            <body suppressHydrationWarning={true}>
                <ThemeProvider>
                    <FormProvider>
                        <Header navigationLinks={navigationLinks} />
                        <main>
                            {children}
                        </main>
                        <Footer footerLinks={footerLinks} />
                    </FormProvider>
                </ThemeProvider>
            </body>
        </html>
    );
}