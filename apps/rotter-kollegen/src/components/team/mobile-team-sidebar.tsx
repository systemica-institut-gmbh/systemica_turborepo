import React from "react";
import Image from "next/image";
import { cn } from "@repo/utils";

interface TeamMember {
    id: string;
    name: string;
    namen: string;
    title: string;
    image: string;
    location: string;
}

interface Props {
    params: Promise<{ id: string }>;
}
function MobileTeamSidebar({
    members,
    currentMemberId,
    onMemberClick,
}: {
    members: TeamMember[];
    currentMemberId: string;
    onMemberClick: (memberId: string) => void;
}) {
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
        <div className="space-y-2">
            {members.map((member) => (
                <button
                    key={member.id}
                    onClick={() => onMemberClick(member.id)}
                    className={cn(
                        "block w-full rounded-lg border p-3 text-left transition-all duration-200 hover:shadow-md",
                        currentMemberId === member.id
                            ? "bg-primary/5 border-primary shadow-sm"
                            : "bg-background border-border hover:border-primary/50"
                    )}
                >
                    <div className="flex items-center gap-3">
                        <div
                            className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-full"
                            style={{ position: "relative" }}
                        >
                            <picture>
                                <source srcSet={`${getOptimizedImageSrc(member.id)}.avif`} type="image/avif" />
                                <source srcSet={`${getOptimizedImageSrc(member.id)}.webp`} type="image/webp" />
                                <Image
                                    src={`${getOptimizedImageSrc(member.id)}.webp`}
                                    alt={getMemberImageAltText(member)}
                                    fill
                                    className="object-cover"
                                    sizes="48px"
                                    quality={70}
                                    loading="lazy"
                                />
                            </picture>
                        </div>

                        <div className="min-w-0 flex-1">
                            <h3
                                className={cn(
                                    "text-md truncate font-medium leading-tight",
                                    currentMemberId === member.id ? "text-primary" : "text-primary-text"
                                )}
                            >
                                {member.namen || member.name}
                            </h3>
                            <p className="text-secondary-text/70 text-md mt-1 truncate">{member.location}</p>
                        </div>
                    </div>
                </button>
            ))}
        </div>
    );
}
export default MobileTeamSidebar;
