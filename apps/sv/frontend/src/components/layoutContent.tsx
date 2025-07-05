'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import Header from '@ui-mui/header';
import Footer from '@ui-mui/footer';
import Loader from '@ui-mui/loader';
import { useLoading } from '@context/loading.context';
import { useAuth } from '@context/auth.context';

interface LayoutContentProps {
    children: React.ReactNode;
}

const LayoutContent: React.FC<LayoutContentProps> = ({ children }) => {
    const { loading } = useLoading();
    const { state } = useAuth();
    const router = useRouter();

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
    ];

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
    ];

    // Logout button content to pass as panelContent
    const panelContent = state?.isLoggedin ? (
        <button
            type='button'
            style={{ marginRight: -10 }}
            className='text-white-700 border-none text-white font-medium rounded-lg text-sm p-2.5 text-center inline-flex items-center mr-2 cursor-pointer'
            onClick={() => router.push("/logout")}
        >
            <svg
                width='16'
                height='16'
                viewBox='0 0 16 16'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
            >
                <path
                    fillRule='evenodd'
                    clipRule='evenodd'
                    d='M9.6 0.8C9.6 0.389731 9.90883 0.0515947 10.3067 0.00538254L10.4 0H13.6C14.8781 0 15.9229 0.999136 15.9959 2.25898L16 2.4V13.6C16 14.8781 15.0009 15.9229 13.741 15.9959L13.6 16H10.4C9.95817 16 9.6 15.6418 9.6 15.2C9.6 14.7897 9.90883 14.4516 10.3067 14.4054L10.4 14.4H13.6C14.0103 14.4 14.3484 14.0912 14.3946 13.6933L14.4 13.6L14.4 2.4C14.4 1.98973 14.0912 1.65159 13.6933 1.60538L13.6 1.6H10.4C9.95817 1.6 9.6 1.24183 9.6 0.8ZM11.1713 7.78721L11.1912 7.88123L11.1968 7.92797L11.2 8L11.1978 8.06019L11.1838 8.16058L11.1602 8.24971L11.1251 8.33858L11.0832 8.41657L11.0242 8.50036L10.9657 8.56569L6.96569 12.5657C6.65327 12.8781 6.14673 12.8781 5.83431 12.5657C5.54593 12.2773 5.52374 11.8235 5.76776 11.5097L5.83431 11.4343L8.468 8.8H0.8C0.358172 8.8 0 8.44183 0 8C0 7.58973 0.308832 7.25159 0.706703 7.20538L0.8 7.2L8.468 7.2L5.83431 4.56569C5.54593 4.2773 5.52374 3.82351 5.76776 3.50968L5.83431 3.43431C6.1227 3.14593 6.57649 3.12374 6.89032 3.36776L6.96569 3.43431L10.9657 7.43431C10.994 7.46263 11.0197 7.49254 11.0429 7.52376L11.1003 7.61275L11.143 7.70293L11.1713 7.78721Z'
                    fill='white'
                />
            </svg>
            <span className='sr-only'>Systemica</span>
        </button>
    ) : null;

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
                <Header
                    navigationLinks={navigationLinks}
                    panelContent={panelContent}
                />
                <main>
                    {children}
                </main>
                <Footer footerLinks={footerLinks} />
            </div>
        </>
    );
};

export default LayoutContent; 