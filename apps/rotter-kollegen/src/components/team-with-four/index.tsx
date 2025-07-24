"use client";
import Image from "next/image";

import AutoScroll from "embla-carousel-auto-scroll";
import { cn } from "@repo/utils";
import { Carousel, CarouselContent, CarouselItem } from "@repo/ui-shadcn/carousel";

import { metropolis } from "@/fonts/metropolis";

interface ITeamMember {
    name: string;
    title: string;
    location: string;
    image: string;
    specializations?: string[];
    bio?: string;
    languages?: string[];
    quote?: string;
    highlights?: string[];
}

interface TeamWithFourProps {
    teamMembers: ITeamMember[];
    title?: string;
}

const TeamWithFour = ({ teamMembers, title = "Das sind Rotter & Kollegen" }: TeamWithFourProps) => {
    return (
        <section className={"max-w-screen w-full overflow-hidden"}>
            <div className={"mx-auto w-full max-w-[1440px]"}>
                <div className={"flex flex-col gap-6"}>
                    <h2
                        className={cn(
                            "text-secondary font-metropolis text-xl leading-tight tracking-tight md:text-2xl lg:text-3xl",
                            metropolis.className
                        )}
                    >
                        {title}
                    </h2>
                </div>
                <div className={"mt-10 w-full"}>
                    <Carousel
                        plugins={[
                            AutoScroll({
                                stopOnMouseEnter: true,
                            }),
                        ]}
                        opts={{
                            loop: true,
                        }}
                        className={"w-full"}
                    >
                        <CarouselContent className={"space-x-2"}>
                            {teamMembers.map((member, index) => (
                                <CarouselItem key={index} className={"ml-2 basis-[312px] md:ml-0"}>
                                    <div className={"group flex flex-col"}>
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

                                        <div className={"mt-2 flex flex-col gap-1"}>
                                            <h3 className={"text-md text-secondary font-bold uppercase"}>
                                                {member.name}
                                            </h3>
                                            <p className={"text-secondary-foreground text-base leading-5"}>
                                                {member.title}
                                            </p>
                                            <p className={"text-secondary-foreground text-base leading-5"}>
                                                {member.location}
                                            </p>
                                        </div>
                                    </div>
                                </CarouselItem>
                            ))}
                        </CarouselContent>
                    </Carousel>
                </div>
            </div>
        </section>
    );
};
export { TeamWithFour };
