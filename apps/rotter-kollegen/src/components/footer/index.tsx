import Link from "next/link";
import React from "react";

import { cn } from "@repo/utils";

import { renderText } from "../render-text";

interface LinkItem {
    name: string;
    href: string;
}

interface Section {
    title: string;
    links: LinkItem[];
}

interface FooterProps {
    contentSections?: Section[];
    administrativeSection?: Section;
    isGermany?: boolean; // Added isGermany prop
}

export const Footer = ({ contentSections = [], administrativeSection, isGermany }: FooterProps) => {
    const hasContent = contentSections.length > 0;
    const hasAdmin = !!administrativeSection;

    if (!hasContent && !hasAdmin) {
        return null;
    }

    return (
        <section className={"bg-primary text-primary-foreground border-t"}>
            <div className={"container"}>
                <footer className={"py-20 md:px-24"}>
                    {/*
                      ## OUTER GRID
                      This grid's only job is to separate the content area from the admin area.
                      - Mobile: 1 column (content stacks above admin)
                      - sm+: 2 columns (1 for content, 1 for admin)
                      - lg+: 3 columns (2 for content, 1 for admin)
                      - xl+: 4 columns (3 for content, 1 for admin)
                    */}
                    <div
                        className={cn(
                            "grid grid-cols-1 gap-y-16",
                            hasAdmin && hasContent && "sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-3 xl:grid-cols-4"
                        )}
                    >
                        {/*
                          ## CONTENT WRAPPER
                          This wrapper holds all the content sections. It's also a grid itself (the "inner grid").
                          It spans N-1 columns of the OUTER grid, leaving the last column for the admin section.
                        */}
                        {hasContent && (
                            <div
                                className={cn(
                                    "grid grid-cols-1 gap-8",
                                    // The content area gets more columns on wider screens
                                    "lg:grid-cols-2 xl:grid-cols-3",
                                    // These classes make it span the correct number of columns in the outer grid
                                    hasAdmin && "sm:col-span-1 lg:col-span-2 xl:col-span-3"
                                )}
                            >
                                {contentSections.map((section, index) => (
                                    <SectionContent key={index} section={section} isGermany={isGermany} />
                                ))}
                            </div>
                        )}

                        {/*
                          ## ADMINISTRATIVE WRAPPER
                          This is the last item in the OUTER grid, so it automatically
                          takes up the last column on any screen size where the grid is active.
                        */}
                        {administrativeSection && (
                            <div className={cn(!hasContent && "col-span-full")}>
                                <SectionContent section={administrativeSection} isGermany={isGermany} />{" "}
                                {/* Pass isGermany */}
                            </div>
                        )}
                    </div>
                </footer>
            </div>
        </section>
    );
};

// --- Helper Components ---

// Modified to accept isGermany
const SectionContent = ({
    section,
    className = "",
    isGermany,
}: {
    section: Section;
    className?: string;
    isGermany?: boolean;
}) => {
    return (
        <div className={cn("mb-8 last:mb-0", className)}>
            <h3 className={"mb-4 font-semibold tracking-[-0.32px]"}>{renderText(section.title, isGermany)}</h3>{" "}
            {/* Wrap title */}
            <ul className={"space-y-4 tracking-[-0.32px] md:space-y-3"}>
                {section.links.map((link, i) => (
                    <li key={i}>
                        <UnderlineLink href={link.href} isGermany={isGermany}>
                            {renderText(link.name, isGermany)}
                        </UnderlineLink>{" "}
                        {/* Pass isGermany and wrap name */}
                    </li>
                ))}
            </ul>
        </div>
    );
};

// Modified to accept isGermany
const UnderlineLink = ({
    children,
    href,
    isGermany,
}: {
    children: React.ReactNode;
    href: string;
    isGermany?: boolean;
}) => {
    return (
        <span className={"group relative"}>
            <Link href={href} className={"relative inline-block"}>
                {renderText(children, isGermany)}
                <span
                    className={
                        "absolute bottom-[-20px] left-0 h-[1px] w-0 bg-current transition-all duration-300 group-hover:w-full"
                    }
                />
            </Link>
        </span>
    );
};
