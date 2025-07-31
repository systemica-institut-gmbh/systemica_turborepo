"use client";
import Image from "next/image";
import React from "react";
import Link from "next/link";

import AutoScroll from "embla-carousel-auto-scroll";
import { Carousel, CarouselContent, CarouselItem } from "@repo/ui-shadcn/carousel";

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

    return (
        <section className={"overflow-hidden"}>
            <div className={"flex flex-col gap-6"}>
                <h2
                    className={
                        "text-secondary font-serif text-xl font-bold leading-tight tracking-tight md:text-2xl lg:text-3xl"
                    }
                >
                    {renderText(title, isGermany)}
                </h2>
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
                                    <Link href={`unser-team/${member.id}`}>
                                        <div className={"relative h-[320px] w-[312px]"}>
                                            <Image
                                                src={member.image}
                                                alt={member.title}
                                                fill
                                                className={"object-cover"}
                                                sizes={"312px"}
                                                quality={85}
                                                loading={"lazy"}
                                            />
                                        </div>
                                    </Link>
                                    <div className={"mt-2 flex flex-col gap-1"}>
                                        <Link href={`unser-team/${member.id}`}>
                                            <h3 className={"text-md text-secondary font-bold uppercase"}>
                                                {renderText(member.name, isGermany)}
                                            </h3>
                                            <p className={"text-secondary-foreground text-base leading-5"}>
                                                {renderText(member.title, isGermany)}
                                            </p>
                                        </Link>
                                        <Link href={`standort/${member.location.toLowerCase()}`}>
                                            <p className={"text-secondary-foreground text-base leading-5"}>
                                                {renderText(member.location, isGermany)}
                                            </p>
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
