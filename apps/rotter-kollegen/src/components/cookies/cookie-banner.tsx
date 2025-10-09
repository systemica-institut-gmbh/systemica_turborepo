"use client";

import { useState, useEffect } from "react";
import { Button } from "@repo/ui-shadcn/button";
import { Text } from "@/components/ui/typography";
import { cn } from "@repo/utils";
import { renderText } from "../render-text";

interface CookieBannerProps {
    isGermany?: boolean;
}

export function CookieBanner({ isGermany }: CookieBannerProps) {
    const [showBanner, setShowBanner] = useState(false);

    useEffect(() => {
        // Only show on production domain (add localhost for testing)
        if (
            typeof window !== "undefined" &&
            (window.location.hostname === "rotter-kollegen.de" || window.location.hostname === "localhost")
        ) {
            const consent = localStorage.getItem("cookie-consent");
            if (!consent) {
                setShowBanner(true);
            } else if (consent === "accepted") {
                loadGoogleAnalytics();
            }
        }
    }, []);

    const loadGoogleAnalytics = () => {
        // Add gtag script to head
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
        localStorage.setItem("cookie-consent", "accepted");
        setShowBanner(false);
        loadGoogleAnalytics();
    };

    const declineCookies = () => {
        localStorage.setItem("cookie-consent", "declined");
        setShowBanner(false);
    };

    if (!showBanner) return null;

    return (
        <div className="bg-tertiary-foreground fixed bottom-0 left-0 right-0 z-50 text-white shadow-lg">
            <div className="container">
                <div className="py-4 md:px-24">
                    <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
                        <div className="flex-1">
                            <Text as="div" variant="body" className="text-white">
                                {/* <Text as="div" variant="paragraph" weight="bold" className="hidden text-white md:block">
                                    {renderText("Wir schätzen Ihre Privatsphäre.", isGermany)}
                                </Text> */}
                                <Text as="div" variant="medium" className="text-white">
                                    {renderText(
                                        "Cookies ermöglichen uns beispielsweise zu merken, ob Sie bereits einmal hier waren oder Nutzungsstatistiken zu erheben.",
                                        isGermany
                                    )}
                                </Text>
                            </Text>
                        </div>
                        <div className="flex gap-3">
                            <Button
                                onClick={acceptCookies}
                                size="custom"
                                className={cn(
                                    "text-primary bg-white font-normal uppercase transition-colors hover:bg-gray-100",
                                    "px-6 py-2 text-sm md:text-base"
                                )}
                                style={{ textTransform: "uppercase" }}
                            >
                                {renderText("Cookies akzeptieren", isGermany)}
                            </Button>
                            <Button
                                onClick={declineCookies}
                                size="custom"
                                variant="outline"
                                className={cn(
                                    "hover:text-primary border-white bg-transparent font-normal uppercase text-white transition-colors hover:bg-white",
                                    "px-6 py-2 text-sm md:text-base"
                                )}
                                style={{ textTransform: "uppercase" }}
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
