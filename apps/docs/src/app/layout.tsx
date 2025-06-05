import type { Metadata } from 'next';
import '../styles/globals.css';
import { ThemeProvider } from '@components/themeProvider';
import { FormProvider } from "@context/forms.context";
import { LoadingProvider } from "@context/loading.context";
import LayoutContent from '../components/layoutContent';
import { Toaster } from 'react-hot-toast';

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
        <html lang="de">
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