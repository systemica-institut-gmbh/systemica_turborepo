import React from "react";
import Image from "next/image";

interface MobileFullWidthBackgroundProps {
    src: string;
    alt: string;
    height?: {
        mobile?: string;
        tablet?: string;
    };
    className?: string;
    priority?: boolean;
}

export function MobileFullWidthBackground({
    src,
    alt,
    height = {
        mobile: "h-[400px]",
        tablet: "md:h-[500px]",
    },
    className = "",
    priority = false,
}: MobileFullWidthBackgroundProps) {
    return (
        <section
            className={`md:hidden w-screen relative left-[50%] right-[50%] -ml-[50vw] -mr-[50vw] ${height.mobile} ${height.tablet} ${className}`}
        >
            <Image
                src={src}
                alt={alt}
                fill
                className="object-cover block"
                priority={priority}
            />
        </section>
    );
}
