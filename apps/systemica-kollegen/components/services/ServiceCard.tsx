import React from "react";
import Image from "next/image";
import { Heading, Text } from "../ui/typography";

interface ServiceCardProps {
    title: string;
    description: string;
    imageSrc: string;
    imageAlt: string;
    imagePosition?: "left" | "right";
    subtitle?: string;
    titleLevel?: "h1" | "h2" | "h3";
    isFirstCard?: boolean;
}

export function ServiceCard({
    title,
    description,
    imageSrc,
    imageAlt,
    imagePosition = "left",
    subtitle,
    titleLevel,
    isFirstCard = false,
}: ServiceCardProps) {
    // For first card, render differently on mobile vs desktop
    if (isFirstCard) {
        return (
            <>
                {/* Mobile Layout - Full width image + container text */}
                <div className="flex w-full flex-col gap-4 lg:hidden">
                    {/* Full-width image on mobile */}
                    <div className="relative left-[50%] right-[50%] -ml-[50vw] -mr-[50vw] w-screen">
                        <div className="relative aspect-[16/9] w-full overflow-hidden">
                            <Image src={imageSrc} alt={imageAlt} fill className="object-cover" />
                        </div>
                    </div>
                    {/* Text content within container */}
                    <div className="flex w-full flex-col gap-4">
                        <Text variant="subtitle">{subtitle}</Text>
                        <Heading level={titleLevel || "h2"} className="mb-2 text-hero text-primary-text lg:mb-4">
                            {title}
                        </Heading>
                        <Text variant="body" className="text-primary-text">
                            {description}
                        </Text>
                    </div>
                </div>

                {/* Desktop Layout - Side by side */}
                <div
                    className={`hidden w-full max-w-6xl flex-col gap-4 lg:flex lg:flex-row lg:items-start lg:gap-20 xl:gap-32 ${
                        imagePosition === "right" ? "lg:flex-row-reverse" : ""
                    }`}
                >
                    {/* Image Section */}
                    <div className="w-full lg:w-1/2">
                        <div className="relative aspect-[16/9] w-full overflow-hidden">
                            <Image src={imageSrc} alt={imageAlt} fill className="object-cover" />
                        </div>
                    </div>
                    {/* Text Content Section */}
                    <div className="flex w-full lg:w-1/2 lg:self-stretch">
                        <div className="flex w-full flex-col gap-4">
                            <Text variant="subtitle">{subtitle}</Text>
                            <Heading level={titleLevel || "h2"} className="mb-2 text-hero text-primary-text lg:mb-4">
                                {title}
                            </Heading>
                            <Text variant="body" className="text-primary-text">
                                {description}
                            </Text>
                        </div>
                    </div>
                </div>
            </>
        );
    }

    // Regular cards (non-first)
    return (
        <div
            className={`flex w-full max-w-6xl flex-col gap-4 lg:flex-row ${subtitle ? "lg:items-start" : "lg:items-center"} lg:gap-20 xl:gap-32 ${
                imagePosition === "right" ? "lg:flex-row-reverse" : ""
            }`}
        >
            {/* Image Section */}
            <div className="w-full lg:w-1/2">
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                    <Image src={imageSrc} alt={imageAlt} fill className="object-cover" />
                </div>
            </div>
            {/* Text Content Section */}
            <div className="flex w-full lg:w-1/2 lg:self-stretch">
                {subtitle ? (
                    <div className="flex w-full flex-col gap-3">
                        <Text variant="subtitle">{subtitle}</Text>
                        <Heading level={titleLevel || "h2"} className="text-hero text-primary-text">
                            {title}
                        </Heading>
                        <Text variant="body" className="text-primary-text">
                            {description}
                        </Text>
                    </div>
                ) : (
                    <div className="flex w-full gap-4 lg:self-stretch lg:max-w-md">
                        <div className="bg-orange-accent w-1 flex-shrink-0" />
                        <div className="flex flex-col justify-center gap-3">
                            <Heading level={titleLevel || "h3"} className="text-heading-lg text-primary-text">
                                {title}
                            </Heading>
                            <Text variant="body" className="text-primary-text">
                                {description}
                            </Text>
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
