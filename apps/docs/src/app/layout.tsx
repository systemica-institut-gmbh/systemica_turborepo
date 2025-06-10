import type { Metadata } from 'next';
import { Inter, Inter_Tight } from 'next/font/google';
import localFont from 'next/font/local';
import '../styles/globals.css';
import { ThemeProvider } from '@components/themeProvider';
import { FormProvider } from "@context/forms.context";
import { LoadingProvider } from "@context/loading.context";
import LayoutContent from '../components/layoutContent';
import { Toaster } from 'react-hot-toast';

// Configure Inter font from Google Fonts
const inter = Inter({
    subsets: ['latin'],
    display: 'swap',
    variable: '--font-inter',
});

// Configure Inter Tight font from Google Fonts
const interTight = Inter_Tight({
    subsets: ['latin'],
    display: 'swap',
    variable: '--font-inter-tight',
});

// Configure Metropolis font from local files
const metropolis = localFont({
    src: [
        {
            path: '../fonts/Metropolis-ExtraLight.ttf',
            weight: '200',
            style: 'normal',
        },
        {
            path: '../fonts/Metropolis-Light.ttf',
            weight: '300',
            style: 'normal',
        },
        {
            path: '../fonts/Metropolis-Regular.ttf',
            weight: '400',
            style: 'normal',
        },
        {
            path: '../fonts/Metropolis-SemiBold.ttf',
            weight: '600',
            style: 'normal',
        },
        {
            path: '../fonts/Metropolis-Bold.ttf',
            weight: '700',
            style: 'normal',
        },
        {
            path: '../fonts/Metropolis-ExtraBold.ttf',
            weight: '800',
            style: 'normal',
        },
    ],
    variable: '--font-metropolis',
    display: 'swap',
    fallback: ['system-ui', 'arial'],
    adjustFontFallback: false,
});

export const metadata: Metadata = {
    title: 'Systemica Institut',
    description: 'Systemica Documentation Portal',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="de" className={`${inter.variable} ${interTight.variable} ${metropolis.variable}`}>
            <body suppressHydrationWarning={true}>
                <ThemeProvider>
                    <Toaster position='top-right' />
                    <LoadingProvider>
                        <FormProvider>
                            <LayoutContent>
                                {children}
                            </LayoutContent>
                        </FormProvider>
                    </LoadingProvider>
                </ThemeProvider>
            </body>
        </html>
    );
}