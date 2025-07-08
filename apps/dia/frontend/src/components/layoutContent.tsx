'use client';

import React from 'react';
import Header from '@ui-mui/header';
import Footer from '@ui-mui/footer';
import Loader from '@ui-mui/loader';
import { useLoading } from '@context/loading.context';

interface LayoutContentProps {
    children: React.ReactNode;
}

const LayoutContent: React.FC<LayoutContentProps> = ({ children }) => {
    const { loading } = useLoading();

    const navigationLinks = [
        {
            text: "Ambulanz",
            href: "https://systemica-ambulanz.de",
            title: "Systemica Ambulanz",
            target: "_blank",
            rel: "noreferrer"
        }
    ];

    const footerLinks = [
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
    ];

    return (
        <>
            <Loader loading={loading} />
            <div
                style={{
                    overflow: loading ? 'hidden' : 'auto',
                    height: loading ? '100vh' : 'auto',
                    pointerEvents: loading ? 'none' : 'auto'
                }}
            >
                <Header navigationLinks={navigationLinks} />
                <main>
                    {children}
                </main>
                <Footer footerLinks={footerLinks} />
            </div>
        </>
    );
};

export default LayoutContent; 