import React from 'react';
import Image from 'next/image';
import { Box } from '@mui/material';

interface FooterLink {
    text: string;
    href: string;
    title: string;
    target?: string;
    rel?: string;
    showSeparator?: boolean;
}

interface FooterProps {
    copyRight?: string;
    footerLinks?: FooterLink[];
}

export const Footer: React.FC<FooterProps> = ({
    copyRight = "SSL verschlüsselt - © Systemica Institut GmbH. Alle Rechte vorbehalten.",
    footerLinks = [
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
            title: "Systemica Kontakt",
            target: "_blank",
            rel: "noreferrer",
            showSeparator: true
        },
        {
            text: "Datenschutz",
            href: "https://systemica-institut.de/datenschutz",
            title: "Systemica Datenschutz",
            target: "_blank",
            rel: "noreferrer",
            showSeparator: true
        },
        {
            text: "Impressum",
            href: "https://systemica-institut.de/impressum",
            title: "Systemica Impressum",
            target: "_blank",
            rel: "noreferrer",
            showSeparator: false
        }
    ]
}) => {
    return (
        <div className="custom-footer">
            <hr className="bg-footer-gray display h-px border-0 p-0 overflow-visible box-content" />
            <div className="footer-credits text-sm !w-full">
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: { xs: 'column', md: 'row' },
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        width: '100%',
                        gap: { xs: 2, md: 0 },
                        textAlign: { xs: 'left', md: 'initial' },
                    }}
                >
                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'flex-start',
                            gap: 1,
                            width: '100%',
                        }}
                    >
                        <Image
                            src="/lock.png"
                            width={12}
                            height={12}
                            alt="SSL Lock"
                        />
                        <span>{copyRight}</span>
                    </Box>

                    <Box
                        sx={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            justifyContent: { xs: 'flex-start', md: 'flex-end' },
                            alignItems: 'center',
                            gap: 1,
                            width: '100%',
                        }}
                    >
                        {footerLinks?.map((link, index) => (
                            <a
                                key={index}
                                title={link.title}
                                href={link.href}
                                target={link.target}
                                rel={link.rel}
                                style={{
                                    textDecoration: 'none',
                                    color: 'inherit',
                                    marginRight: link.showSeparator ? '8px' : '0',
                                }}
                            >
                                {link.text}
                                {link.showSeparator && ' |'}
                            </a>
                        ))}
                    </Box>
                </Box>
            </div>
        </div>
    );
};