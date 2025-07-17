"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface NavigationLink {
    text: string;
    href: string;
    title: string;
    target?: string;
    rel?: string;
}

interface HeaderProps {
    logoSrc?: string;
    logoAlt?: string;
    logoWidth?: number;
    logoHeight?: number;
    homeUrl?: string;
    loaderStyle?: React.CSSProperties;
    panelContent?: React.ReactNode;
    navigationLinks?: NavigationLink[];
}

const Header: React.FC<HeaderProps> = ({
    logoSrc = "/logo.png",
    logoAlt = "Systemica Docs",
    logoWidth = 150,
    logoHeight = 40,
    homeUrl = "/",
    loaderStyle,
    panelContent,
    navigationLinks = [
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
}) => {
    return (
        <div className="d-header-wrap" style={loaderStyle}>
            <header className="d-header clearfix">
                <div className="wrap">
                    <div className="contents clearfix">
                        <div className="title">
                            <Link href={homeUrl}>
                                <Image
                                    alt={logoAlt}
                                    className="logo"
                                    src={logoSrc}
                                    width={logoWidth}
                                    height={logoHeight}
                                    priority
                                />
                            </Link>
                            <ul className="custom-header-links">
                                {navigationLinks?.map((link, index) => (
                                    <li key={index} className="headerLink vdo institut-custom-header-links">
                                        <a
                                            title={link.title}
                                            href={link.href}
                                            target={link.target}
                                            rel={link.rel}
                                        >
                                            {link.text}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className='panel clearfix'>
                            {panelContent}
                        </div>
                    </div>
                </div>
            </header>
        </div>
    );
};

export default Header;