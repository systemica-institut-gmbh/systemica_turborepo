import Image from "next/image";

import { Badge } from "@repo/ui-shadcn/badge";
import { cn } from "@repo/utils";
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
        <section>
            <div className={"mt-12 flex flex-col gap-6"}>
                <h2
                    className={cn(
                        "text-secondary font-metropolis text-xl leading-tight tracking-tight md:text-2xl lg:text-3xl",
                        metropolis.className
                    )}
                >
                    {title}
                </h2>
            </div>
            <div className={"mt-10 flex flex-wrap items-start gap-6 sm:grid-cols-2 md:mt-10 md:gap-4 lg:grid-cols-4"}>
                {teamMembers.map((member) => (
                    <div key={member.name} className={"group flex w-[267px] flex-col"}>
                        <div className={"relative aspect-square w-full"}>
                            <Image
                                src={member.image}
                                alt={member.title}
                                fill
                                className={"object-cover"}
                                sizes={"(max-width: 767px) 400px, 520px"}
                                quality={85}
                                loading={"lazy"}
                            />
                        </div>

                        <div className={"mt-2 flex flex-col gap-1"}>
                            <h3 className={"text-md text-secondary font-bold uppercase"}>{member.name}</h3>
                            <p className={"text-secondary text-base leading-5"}>{member.title}</p>
                            <p className={"text-secondary text-base leading-5"}>{member.location}</p>
                            <div className={"flex flex-wrap gap-2"}>
                                {member.specializations?.slice(0, 3).map((spec) => (
                                    <Badge key={spec} className={"rounded-full"} variant={"outline"}>
                                        {spec}
                                    </Badge>
                                ))}
                            </div>

                            <p className={"text-secondary line-clamp-3 text-base leading-5"}>{member.bio}</p>

                            {member.languages && (
                                <div className={"mt-2 flex items-center gap-2 text-base leading-5"}>
                                    <span>Sprachen:</span>
                                    {member.languages.join(", ")}
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};
export { TeamWithFour };
