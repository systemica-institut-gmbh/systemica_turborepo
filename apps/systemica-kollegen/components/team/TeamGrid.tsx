import React from "react";
import Link from "next/link";
import { teamMembers } from "@/config/team-members";
import { Heading, Text } from "@/components/ui/typography";

export function TeamGrid() {
    return (
        <div className="-mx-[calc((100vw-100%)/2)] bg-white px-[calc((100vw-100%)/2)] py-16 md:py-20">
            <div className="lg:mx-auto lg:px-4 xl:px-16 2xl:px-24">
                <div className="lg:mx-0">
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {teamMembers.map((member, index) => {
                            // Add accent cards at specific positions
                            const cards = [];

                            // Add team member card
                            cards.push(
                                <Link
                                    key={member.id}
                                    href={`/team/${member.id}`}
                                    className="bg-light-teal block min-h-[200px] p-6 md:min-h-[240px] md:p-8"
                                >
                                    <Heading
                                        level="h3"
                                        className="text-primary-text mb-2 font-[family-name:var(--font-playfair)] text-[28px] leading-[36px]"
                                    >
                                        {member.name}
                                    </Heading>
                                    <Text
                                        variant="caption"
                                        className="font-[family-name:var(--font-poppins)] text-[14px] leading-[20px]"
                                    >
                                        {member.title}
                                    </Text>
                                </Link>
                            );

                            // Add first accent card after 2nd team member (index 1)
                            if (index === 1) {
                                cards.push(
                                    <div
                                        key="accent-1"
                                        className="flex min-h-[200px] items-center justify-center bg-[hsl(var(--orange-accent))] p-6 md:min-h-[240px] md:p-8"
                                    >
                                        <Heading
                                            level="h3"
                                            className="text-center font-[family-name:var(--font-playfair)] text-[24px] leading-[30px] text-white"
                                        >
                                            Mit Offenheit, Empathie und Vertrauen stehen wir Ihnen als
                                            Psychotherapeut:innen zur Seite
                                        </Heading>
                                    </div>
                                );
                            }

                            // Add second accent card after 8th team member (index 7)
                            if (index === 7) {
                                cards.push(
                                    <div
                                        key="accent-2"
                                        className="flex min-h-[200px] items-center justify-center bg-[hsl(var(--orange-accent))] p-6 md:min-h-[240px] md:p-8"
                                    >
                                        <Heading
                                            level="h3"
                                            className="text-center font-[family-name:var(--font-playfair)] text-[24px] leading-[30px] text-white"
                                        >
                                            Wir freuen uns, Sie auf den Weg in ein für Sie erfüllendes Leben zu
                                            begleiten.
                                        </Heading>
                                    </div>
                                );
                            }

                            return cards;
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}
