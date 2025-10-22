"use client";
import Image from "next/image";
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
                                            <picture className="absolute inset-0 h-full w-full">
                                                <source
                                                    srcSet={`${getOptimizedImageSrc(member.id)}.avif`}
                                                    type="image/avif"
                                                />
                                                <source
                                                    srcSet={`${getOptimizedImageSrc(member.id)}.webp`}
                                                    type="image/webp"
                                                />
                                                <Image
                                                    src={`${getOptimizedImageSrc(member.id)}.webp`}
                                                    alt={getMemberImageAltText(member)}
                                                    fill
                                                    className={"object-cover"}
                                                    sizes="(max-width: 768px) 312px, 312px"
                                                    quality={75}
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
