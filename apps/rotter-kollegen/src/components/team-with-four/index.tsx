"use client";
import React from "react";
import Link from "next/link";

import AutoScroll from "embla-carousel-auto-scroll";
import { Carousel, CarouselContent, CarouselItem } from "@repo/ui-shadcn/carousel";
import { Heading, Text } from "../ui/typography";
import { renderText } from "../render-text";

interface ITeamMember {
    id: string;
    name: string;
    title: string;
    location: string;
    image: string;
}

interface TeamWithFourProps {
    teamMembers: ITeamMember[];
    title?: string;
    isGermany?: boolean;
}

const TeamWithFour = ({
    teamMembers,
    title = "Das sind Rotter & Kolleg:innen",
    isGermany = false,
}: TeamWithFourProps) => {
    const autoScroll = React.useRef(
        AutoScroll({
            speed: 1, // Adjust speed as needed
            stopOnInteraction: false, // Continue scrolling after user interaction
            stopOnMouseEnter: true, // This is the key option to pause on hover
            playOnInit: true,
        })
    );

    const getOptimizedImageSrc = (memberId: string) => {
        return `/providers/${memberId}`;
    };
    // Helper function to create proper alt text for team member images
    const getMemberImageAltText = (member: ITeamMember) => {
        // Map member IDs to their locations
        const memberLocations: Record<string, string> = {
            "dominik-rotter": "Ulm",
            "tonino-jahn": "Stuttgart",
            "fabian-neuchel": "Karlsruhe",
        };

        const location = memberLocations[member.id] || member.location || "";
        const cleanName = member.name.includes(",") ? member.name.split(",")[0].trim() : member.name;

        return `${member.title} ${cleanName} ${location}`;
    };

    return (
        <section className={"overflow-hidden"}>
            <div className={"flex flex-col gap-6"}>
                <Heading level="h2">{renderText(title, isGermany)}</Heading>
            </div>
            <div className={"mt-10"}>
                <Carousel
                    plugins={[autoScroll.current]}
                    opts={{
                        align: "start",
                        loop: true,
                    }}
                    className={"w-full"}
                >
                    <CarouselContent className={"space-x-2"}>
                        {teamMembers.map((member, index) => (
                            <CarouselItem key={index} className={"ml-2 basis-[312px] lg:ml-0"}>
                                <div className={"group flex flex-col"}>
                                    <Link href={`team/${member.id}`}>
                                        {/* Fixed aspect ratio to prevent CLS */}
                                        <div className={"relative w-[312px] overflow-hidden"} style={{ aspectRatio: "312/320" }}>
                                            <picture>
                                                {/* AVIF format with responsive sizes */}
                                                <source
                                                    type="image/avif"
                                                    srcSet={`${getOptimizedImageSrc(member.id)}-w320.avif 320w,
                                                            ${getOptimizedImageSrc(member.id)}-w384.avif 384w,
                                                            ${getOptimizedImageSrc(member.id)}-w480.avif 480w,
                                                            ${getOptimizedImageSrc(member.id)}-w640.avif 640w`}
                                                    sizes="312px"
                                                />
                                                {/* WebP format with responsive sizes */}
                                                <source
                                                    type="image/webp"
                                                    srcSet={`${getOptimizedImageSrc(member.id)}-w320.webp 320w,
                                                            ${getOptimizedImageSrc(member.id)}-w384.webp 384w,
                                                            ${getOptimizedImageSrc(member.id)}-w480.webp 480w,
                                                            ${getOptimizedImageSrc(member.id)}-w640.webp 640w`}
                                                    sizes="312px"
                                                />
                                                {/* Fallback image */}
                                                <img
                                                    src={`${getOptimizedImageSrc(member.id)}-w384.webp`}
                                                    alt={getMemberImageAltText(member)}
                                                    className="absolute inset-0 h-full w-full object-cover"
                                                    loading="lazy"
                                                />
                                            </picture>
                                        </div>
                                    </Link>
                                    <div className={"mt-2 flex flex-col gap-1"}>
                                        <Link href={`team/${member.id}`}>
                                            <Text as="h3" variant="medium" weight="bold" className="uppercase">
                                                {renderText(member.name, isGermany)}
                                            </Text>
                                            {member.title.includes(",") ? (
                                                member.title.split(",").map((title, titleIndex) => (
                                                    <Text
                                                        key={titleIndex}
                                                        variant="muted"
                                                        className="text-base leading-5"
                                                    >
                                                        {renderText(title.trim(), isGermany)}
                                                    </Text>
                                                ))
                                            ) : (
                                                <Text variant="muted" className="text-base leading-5">
                                                    {renderText(member.title, isGermany)}
                                                </Text>
                                            )}
                                        </Link>
                                        <Link href={`standort/${member.location.toLowerCase()}`}>
                                            <Text variant="muted" className="text-base leading-5">
                                                {renderText(member.location, isGermany)}
                                            </Text>
                                        </Link>
                                    </div>
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                </Carousel>
            </div>
        </section>
    );
};

export { TeamWithFour };
