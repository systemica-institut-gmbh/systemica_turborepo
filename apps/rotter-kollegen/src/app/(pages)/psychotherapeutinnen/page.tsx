import React from "react";
import Link from "next/link";
import Image from "next/image";

import { Card } from "@/components/psychotherapeutinnen/card";
import { teamMembers } from "@/config/team-members";

function page() {
    return (
        <div className={"mt-4 md:mt-6 md:px-24"}>
            <h1
                className={
                    "text-primary-text font-serif text-xl font-bold leading-tight tracking-tight md:text-2xl lg:text-3xl"
                }
            >
                Teammitglieder
            </h1>

            {/* Mobile List View */}
            <div className={"mt-10 space-y-2 md:hidden"}>
                {teamMembers.map((member, index) => (
                    <Link
                        key={index}
                        href={`/psychotherapeutinnen/${member.id}`}
                        className={
                            "border-border bg-background hover:border-primary/50 block rounded-lg border p-3 transition-all duration-200 hover:shadow-md"
                        }
                    >
                        <div className={"flex items-center gap-3"}>
                            <div className={"relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-full"}>
                                <Image
                                    src={member.image || "/placeholder.svg"}
                                    alt={member.name}
                                    fill
                                    className={"object-cover"}
                                    sizes={"48px"}
                                />
                            </div>

                            <div className={"min-w-0 flex-1"}>
                                <h3 className={"text-primary-text text-md truncate font-medium leading-tight"}>
                                    {member.namen || member.name}
                                </h3>
                                <p className={"text-secondary-text/70 text-md mt-1 truncate"}>{member.location}</p>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>

            {/* Desktop Card View */}
            <div
                className={
                    "mt-10 hidden flex-wrap items-start gap-6 sm:grid-cols-2 md:mt-10 md:flex md:gap-4 lg:grid-cols-4"
                }
            >
                {teamMembers.map((member, index) => (
                    <Card
                        key={index}
                        id={member.id}
                        name={member.name}
                        title={member.title}
                        location={member.location}
                        image={member.image}
                    />
                ))}
            </div>
        </div>
    );
}

export default page;
