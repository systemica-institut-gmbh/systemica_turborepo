"use client";

import Link from "next/link";

import { cn } from "@repo/utils";

interface TeamMember {
    id: string;
    name: string;
    namen: string;
    title: string;
    image: string;
    location: string;
}

interface TeamMemberSidebarProps {
    members: TeamMember[];
    currentMemberId: string;
}

export function TeamMemberSidebar({ members, currentMemberId }: TeamMemberSidebarProps) {
    const getOptimizedImageSrc = (memberId: string) => {
        return `/providers/${memberId}`;
    };
    // Helper function to create proper alt text for team member images
    const getMemberImageAltText = (member: TeamMember) => {
        // Map member IDs to their locations
        const memberLocations: Record<string, string> = {
            "dominik-rotter": "Ulm",
            "tonino-jahn": "Stuttgart",
            "fabian-neuchel": "Karlsruhe",
        };

        const location = memberLocations[member.id] || member.location || "";
        const cleanName = member.namen || member.name.split(",")[0].trim();

        return `${member.title} ${cleanName} ${location}`;
    };

    return (
        <div className={"flex h-full flex-col"}>
            <div className={"space-y-2"}>
                {members.map((member) => (
                    <Link
                        key={member.id}
                        href={`/team/${member.id}`}
                        className={cn(
                            "block rounded-lg border p-2 transition-all duration-200 hover:shadow-md",
                            currentMemberId === member.id
                                ? "bg-primary/5 border-primary shadow-sm"
                                : "bg-background border-border hover:border-primary/50"
                        )}
                    >
                        <div className={"flex items-center gap-3"}>
                            <div className={"relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-full"}>
                                <picture>
                                    <source
                                        type="image/avif"
                                        srcSet={`${getOptimizedImageSrc(member.id)}-w320.avif 320w,
                                                ${getOptimizedImageSrc(member.id)}-w384.avif 384w`}
                                        sizes="48px"
                                    />
                                    <source
                                        type="image/webp"
                                        srcSet={`${getOptimizedImageSrc(member.id)}-w320.webp 320w,
                                                ${getOptimizedImageSrc(member.id)}-w384.webp 384w`}
                                        sizes="48px"
                                    />
                                    <img
                                        src={`${getOptimizedImageSrc(member.id)}-w320.webp`}
                                        alt={getMemberImageAltText(member)}
                                        className="absolute inset-0 h-full w-full object-cover"
                                        loading="lazy"
                                    />
                                </picture>
                            </div>

                            <div className={"min-w-0 flex-1"}>
                                <h3
                                    className={cn(
                                        "text-md truncate font-medium leading-tight",
                                        currentMemberId === member.id ? "text-primary" : "text-primary-text"
                                    )}
                                >
                                    {member.namen}
                                </h3>
                                <p className={"text-secondary-text/70 text-md truncate"}>{member.location}</p>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
