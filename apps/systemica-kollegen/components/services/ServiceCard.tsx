import React from "react";
import Image from "next/image";

interface ServiceCardProps {
    title: string;
    description: string;
    imageSrc: string;
    imageAlt: string;
    imagePosition?: "left" | "right";
    subtitle?: string;
}

export function ServiceCard({
    title,
    description,
    imageSrc,
    imageAlt,
    imagePosition = "left",
    subtitle,
}: ServiceCardProps) {
    return (
        <div
            className={`flex w-full max-w-6xl flex-col gap-8 lg:flex-row ${subtitle ? "lg:items-start" : "lg:items-center"} lg:gap-16 xl:gap-24 ${
                imagePosition === "right" ? "lg:flex-row-reverse" : ""
            }`}
        >
            {/* Image Section */}
            <div className="flex w-full items-center justify-center lg:w-1/2">
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                    <Image
                        src={imageSrc}
                        alt={imageAlt}
                        fill
                        className="object-cover"
                    />
                </div>
            </div>

            {/* Text Content Section */}
            <div className="flex w-full lg:w-1/2 lg:self-stretch">
                {subtitle ? (
                    <div className="flex w-full flex-col gap-6">
                        <p
                            className="font-poppins text-[16px] font-light uppercase leading-[16px]"
                            style={{ color: "rgb(225, 113, 65)", letterSpacing: "0.3em" }}
                        >
                            {subtitle}
                        </p>
                        <h2
                            className="font-playfair"
                            style={{
                                fontSize: "54px",
                                lineHeight: "65px",
                                fontWeight: 400,
                                color: "rgb(32, 53, 65)",
                            }}
                        >
                            {title}
                        </h2>
                        <p
                            className="font-poppins text-[16px] font-light leading-[24px]"
                            style={{ color: "rgb(75, 85, 99)" }}
                        >
                            {description}
                        </p>
                    </div>
                ) : (
                    <div className="flex w-full gap-4 lg:self-stretch">
                        <div
                            className="w-1 flex-shrink-0"
                            style={{ backgroundColor: "rgb(225, 113, 65)" }}
                        />
                        <div className="flex flex-col gap-6 justify-center">
                            <h3
                                className="font-playfair font-semibold"
                                style={{
                                    fontSize: "32px",
                                    lineHeight: "42px",
                                    fontWeight: 600,
                                    color: "rgb(32, 53, 65)",
                                }}
                            >
                                {title}
                            </h3>
                            <p
                                className="font-poppins text-[16px] font-light leading-[24px]"
                                style={{ color: "rgb(75, 85, 99)" }}
                            >
                                {description}
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

// Compact version: Just the image without text content
export function ServiceCardCompact({
    imageSrc,
    imageAlt,
}: Omit<ServiceCardProps, "description" | "imagePosition" | "title">) {
    return (
        <div className="relative aspect-[16/9] w-full overflow-hidden">
            <Image src={imageSrc} alt={imageAlt} fill className="object-cover" />
        </div>
    );
}
