import React from "react";
import Link from "next/link";

interface FooterBannerProps {
    title: string;
    boosterKeywords?: string[];
    links?: string[] | Array<{ text: string; href?: string }>;
}

function FooterBanner({ title, boosterKeywords = [], links = [] }: FooterBannerProps) {
    // Define specific hrefs for certain keywords
    const keywordLinks: Record<string, string> = {
        Terminvereinbarung: "/terminvereinbarung",
        terminvereinbarung: "/terminvereinbarung",
        Kontakt: "/terminvereinbarung",
        kontakt: "/terminvereinbarung",
        rufen: "tel:+4973171886250",
        anrufen: "tel:4973171886250",
    };

    function styleText(text: string): React.ReactNode {
        // Use a more specific type that flatMap can work with
        let result: (string | React.ReactElement)[] = [text];

        boosterKeywords.forEach((keyword, index) => {
            result = result.flatMap((segment, segIndex) => {
                // Type guard: only process strings
                if (typeof segment !== "string") return [segment];

                const regex = new RegExp(`(${keyword})`, "gi");
                const parts = segment.split(regex);

                return parts.map((part, partIndex) => {
                    const isKeyword = regex.test(part);
                    const lowerPart = part.toLowerCase();

                    if (isKeyword && keywordLinks[lowerPart]) {
                        return (
                            <Link
                                key={`${segIndex}-${partIndex}-${index}`}
                                href={keywordLinks[lowerPart]}
                                className="text-secondary font-bold underline-offset-4 transition-all duration-300"
                            >
                                {part}
                            </Link>
                        );
                    } else if (isKeyword) {
                        return (
                            <span key={`${segIndex}-${partIndex}-${index}`} className="font-bold">
                                {part}
                            </span>
                        );
                    }
                    // Return the part as a string (this is the key fix)
                    return part;
                }) as (string | React.ReactElement)[]; // Type assertion to ensure compatibility
            });
        });

        return result;
    }

    return (
        <div className="bg-tertiary relative left-1/2 -mt-14 w-screen -translate-x-1/2">
            {/* Content container that follows the same grid pattern as main content */}
            <div className="container relative py-4 md:py-6">
                <div className="grid w-full md:px-24">
                    <div className="max-w-2xl">
                        <h4 className="text-md md:text-paragraph text-secondary-text font-semibold leading-tight tracking-tight">
                            {styleText(title)}
                        </h4>
                    </div>

                    {/* Image positioned absolutely at bottom right - moved up slightly to hover more in green region */}
                    <div className="absolute bottom-0 right-6 hidden h-[24rem] translate-y-24 md:right-12 md:h-[26rem] md:translate-y-28 lg:right-16 lg:h-[28rem] lg:translate-y-32 xl:right-24 xl:block xl:h-[32rem] xl:translate-y-36">
                        <picture>
                            <source srcSet="/footerbanner/terminvereinbarung-psychotherapie.avif" type="image/avif" />
                            <source srcSet="/footerbanner/terminvereinbarung-psychotherapie.webp" type="image/webp" />
                            <img
                                src="/footerbanner/terminvereinbarung-psychotherapie.webp"
                                alt="Terminvereinbarung Psychotherapie"
                                className="block h-full w-auto"
                                loading="lazy"
                            />
                        </picture>
                    </div>
                </div>
            </div>
        </div>
    );
}

export { FooterBanner };
