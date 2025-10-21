"use client";

import { useState, useEffect } from "react";
import { Button } from "@repo/ui-shadcn/button";
import { Text } from "@/components/ui/typography";
import { cn } from "@repo/utils";
import { renderText } from "../render-text";

interface CookieBannerProps {
    isGermany?: boolean;
}

// Cookie utility functions
const setCookie = (name: string, value: string, days: number) => {
    const expires = new Date();
    expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000);
    document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/;SameSite=Lax`;
};

const getCookie = (name: string): string | null => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop()?.split(";").shift() || null;
    return null;
};

export function CookieBanner({ isGermany }: CookieBannerProps) {
    const [showBanner, setShowBanner] = useState(false);

    useEffect(() => {
        if (
            typeof window !== "undefined" &&
            (window.location.hostname === "rotter-kollegen.de" || window.location.hostname === "localhost")
        ) {
            const consent = getCookie("cookie-consent");
            if (!consent) {
                setShowBanner(true);
            } else if (consent === "accepted") {
                loadGoogleAnalytics();
            }
        }
    }, []);

    // Update CSS variable with responsive height
    // Add CSS variable to control header position AND content padding
    useEffect(() => {
        const updateHeight = () => {
            if (showBanner) {
                // Measure actual banner height
                const banner = document.querySelector("[data-cookie-banner]");
                if (banner) {
                    const height = banner.getBoundingClientRect().height;
                    document.documentElement.style.setProperty("--cookie-banner-height", `${height}px`);

                    // Add the banner height to the default content padding
                    // Default padding: 128px (pt-32) mobile, 160px (pt-40) desktop
                    const isMobile = window.innerWidth < 1024; // lg breakpoint
                    const baseContentPadding = isMobile ? 128 : 160;
                    const totalPadding = baseContentPadding + height;
                    document.documentElement.style.setProperty("--content-padding-top", `${totalPadding}px`);
                } else {
                    // Fallback heights if banner not found
                    const isMobile = window.innerWidth < 1024;
                    const bannerHeight = isMobile ? 120 : 80;
                    const baseContentPadding = isMobile ? 128 : 160;

                    document.documentElement.style.setProperty("--cookie-banner-height", `${bannerHeight}px`);
                    document.documentElement.style.setProperty(
                        "--content-padding-top",
                        `${baseContentPadding + bannerHeight}px`
                    );
                }
            } else {
                document.documentElement.style.setProperty("--cookie-banner-height", "0px");
                // Reset to default padding when cookie banner is hidden
                const isMobile = window.innerWidth < 1024;
                const baseContentPadding = isMobile ? 128 : 160;
                document.documentElement.style.setProperty("--content-padding-top", `${baseContentPadding}px`);
            }
        };

        updateHeight();
        window.addEventListener("resize", updateHeight);

        return () => {
            const isMobile = window.innerWidth < 1024;
            const baseContentPadding = isMobile ? 128 : 160;
            document.documentElement.style.setProperty("--cookie-banner-height", "0px");
            document.documentElement.style.setProperty("--content-padding-top", `${baseContentPadding}px`);
            window.removeEventListener("resize", updateHeight);
        };
    }, [showBanner]);

    const loadGoogleAnalytics = () => {
        const script1 = document.createElement("script");
        script1.async = true;
        script1.src = "https://www.googletagmanager.com/gtag/js?id=G-M311B5DWML";
        document.head.appendChild(script1);

        const script2 = document.createElement("script");
        script2.innerHTML = `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-M311B5DWML');
    `;
        document.head.appendChild(script2);
    };

    const acceptCookies = () => {
        setCookie("cookie-consent", "accepted", 365); // 12 months expiration
        setShowBanner(false);
        loadGoogleAnalytics();
    };

    const declineCookies = () => {
        setCookie("cookie-consent", "declined", 365); // 12 months expiration
        setShowBanner(false);
    };

    if (!showBanner) return null;

    return (
        <div data-cookie-banner className="bg-secondary fixed left-0 right-0 top-0 z-[60] text-white">
            <div className="container">
                <div className="py-4 md:px-24">
                    <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
                        <div className="flex-1">
                            <Text as="div" variant="body" className="text-white">
                                <Text as="div" variant="medium" className="text-white">
                                    {renderText(
                                        "Um Ihnen eine angenehmere Nutzung unserer Website zu ermöglichen und diese zu verbessern, nutzen wir Cookies. Möchten Sie diese akzeptieren?",
                                        isGermany
                                    )}
                                </Text>
                            </Text>
                        </div>
                        <div className="flex flex-col gap-3 md:flex-row">
                            <Button
                                onClick={acceptCookies}
                                size="custom"
                                className={cn(
                                    "bg-primary text-primary-foreground hover:bg-primary/90 font-normal uppercase transition-colors",
                                    "whitespace-nowrap px-6 py-2 text-sm md:text-base"
                                )}
                            >
                                {renderText("Cookies akzeptieren", isGermany)}
                            </Button>
                            <Button
                                onClick={declineCookies}
                                size="custom"
                                variant="outline"
                                className={cn(
                                    "border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent font-normal uppercase transition-colors",
                                    "whitespace-nowrap px-6 py-2 text-sm md:text-base"
                                )}
                            >
                                {renderText("Cookies ablehnen", isGermany)}
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
