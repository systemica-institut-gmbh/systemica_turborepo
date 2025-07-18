import Image from "next/image";

import { Badge } from "@repo/ui-shadcn/badge";
import { teamMembers } from "@/config/team-member";

const TeamWithFour = () => {
    return (
        <section>
            <div className="flex flex-col gap-6">
                <h2 className="text-xl leading-tight tracking-tight md:text-2xl lg:text-3xl">
                    Das sind Rotter & Kollegen
                </h2>
            </div>
            <div className="mt-10 flex flex-wrap items-start gap-6 sm:grid-cols-2 md:mt-10 lg:grid-cols-4">
                {teamMembers.map((member) => (
                    <div key={member.name} className="group flex w-[320px] flex-col">
                        <div className="h-[312px] w-[320px] overflow-hidden rounded-sm">
                            <Image
                                src={member.image}
                                alt={member.name}
                                width={320}
                                height={312}
                                className="h-full w-full object-cover object-top" // Cuts off excess from the bottom
                            />
                        </div>

                        <div className="mt-6 flex flex-col gap-2">
                            <h3 className="text-base font-semibold">{member.name}</h3>
                            <p className="text-muted-foreground-subtle tracking-[-0.32px]">{member.title}</p>
                            <p className="text-muted-foreground text-sm">{member.location}</p>
                            <div className="mt-2 flex flex-wrap gap-2">
                                {member.specializations?.slice(0, 3).map((spec) => (
                                    <Badge key={spec} className="rounded-full" variant="outline">
                                        {spec}
                                    </Badge>
                                ))}
                            </div>

                            <p className="text-muted-foreground mt-3 line-clamp-3 text-sm">{member.bio}</p>

                            {member.languages && (
                                <div className="mt-2 flex items-center gap-2 text-xs">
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
/**
 * <h3 className="text-base font-semibold">{member.name}</h3>
                            <p className="text-muted-foreground text-sm">{member.title}</p>
                            <p className="text-muted-foreground text-sm">{member.location}</p>
                            <blockquote className="text-muted mt-2 text-sm italic text-indigo-700">
                                “{member.quote}”
                            </blockquote>
                            <ul className="text-muted-foreground mt-2 space-y-1 text-sm">
                                {member.highlights.map((highlight, index) => (
                                    <li key={index}>• {highlight}</li>
                                ))}
                            </ul>
 */
