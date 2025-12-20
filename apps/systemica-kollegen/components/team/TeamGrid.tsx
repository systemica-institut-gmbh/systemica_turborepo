import React from "react";
import Link from "next/link";
import { teamMembers } from "@/config/team-members";
import { Heading, Text } from "@/components/ui/typography";

export function TeamGrid() {
    const gridItems = [];

    // Row 1: practitioner - practitioner - orange box
    teamMembers.slice(0, 2).forEach((member) => {
        gridItems.push(
            <Link
                key={member.id}
                href={`/team/${member.id}`}
                className="bg-light-teal block aspect-[7/3] w-full p-6 md:aspect-[5/3] md:p-8"
            >
                <Heading
                    level="h3"
                    className="text-primary-text mb-2 font-[family-name:var(--font-playfair)] text-[28px] leading-[36px]"
                >
                    {member.name}
                </Heading>
                <Text variant="caption" className="font-[family-name:var(--font-poppins)] text-[14px] leading-[20px]">
                    {member.title}
                </Text>
            </Link>
        );
    });

    // First orange box (end of row 1)
    gridItems.push(
        <div
            key="accent-1"
            className="flex aspect-[7/3] w-full items-center justify-center bg-[hsl(var(--orange-accent))] p-6 md:aspect-[5/3] md:p-8"
        >
            <Heading level="orangebox" className="text-center text-white">
                Mit Offenheit, Empathie und Vertrauen stehen wir Ihnen als Psychotherapeut:innen zur Seite
            </Heading>
        </div>
    );

    // Row 2: orange box - practitioner
    gridItems.push(
        <div
            key="accent-2"
            className="flex aspect-[7/3] w-full items-center justify-center bg-[hsl(var(--orange-accent))] p-6 md:aspect-[5/3] md:p-8"
        >
            <Heading level="orangebox" className="text-center text-white">
                Wir freuen uns, Sie auf den Weg in ein für Sie erfüllendes Leben zu begleiten.
            </Heading>
        </div>
    );

    // Third practitioner (row 2, column 2)
    if (teamMembers[2]) {
        gridItems.push(
            <Link
                key={teamMembers[2].id}
                href={`/team/${teamMembers[2].id}`}
                className="bg-light-teal block aspect-[7/3] w-full p-6 md:aspect-[5/3] md:p-8"
            >
                <Heading
                    level="h3"
                    className="text-primary-text mb-2 font-[family-name:var(--font-playfair)] text-[28px] leading-[36px]"
                >
                    {teamMembers[2].name}
                </Heading>
                <Text variant="caption" className="font-[family-name:var(--font-poppins)] text-[14px] leading-[20px]">
                    {teamMembers[2].title}
                </Text>
            </Link>
        );
    }

    return (
        <div className="-mx-[calc((100vw-100%)/2)] bg-white px-[calc((100vw-100%)/2)] pt-0 pb-16 md:pb-24 lg:pb-32">
            <div className="lg:mx-auto lg:px-4 xl:px-16 2xl:px-24">
                <div className="lg:mx-0">
                    <div className="grid auto-rows-fr grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">{gridItems}</div>
                </div>
            </div>
        </div>
    );
}
