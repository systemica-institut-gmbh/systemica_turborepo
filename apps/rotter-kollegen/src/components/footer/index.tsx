import Link from "next/link";

import { cn } from "@repo/utils";

interface Link {
    name: string;
    href: string;
}

interface Section {
    title: string;
    links: Link[];
}

interface FooterProps {
    contentSections?: Section[];
    administrativeSection?: Section;
}

const Footer = ({ contentSections = [], administrativeSection }: FooterProps) => {
    // Calculate how many columns we need for content (max 3)
    const contentColumns = Math.min(contentSections.length, 3);
    const hasAdmin = !!administrativeSection;

    // Determine the admin column position
    const getAdminPosition = () => {
        if (!hasAdmin) return "";
        if (contentColumns === 0) return "md:col-span-1";
        if (contentColumns === 1) return "md:col-span-1 md:col-start-2";
        if (contentColumns === 2) return "md:col-span-1 md:col-start-3";
        return "lg:col-span-1 lg:col-start-4";
    };

    // Split content sections into columns
    const columns = [];
    for (let i = 0; i < contentColumns; i++) {
        columns.push(contentSections.filter((_, index) => index % contentColumns === i));
    }

    return (
        <section className={"bg-primary border-t text-white"}>
            <div className={"container"}>
                <footer className={"py-20 md:px-24"}>
                    <div
                        className={cn(
                            "grid gap-8 gap-y-16",
                            !hasAdmin && contentColumns === 1 && "md:grid-cols-1",
                            !hasAdmin && contentColumns === 2 && "md:grid-cols-2",
                            !hasAdmin && contentColumns === 3 && "md:grid-cols-3",
                            hasAdmin && contentColumns === 0 && "md:grid-cols-1",
                            hasAdmin && contentColumns === 1 && "md:grid-cols-2",
                            hasAdmin && contentColumns === 2 && "md:grid-cols-3",
                            hasAdmin && contentColumns === 3 && "md:grid-cols-3 lg:grid-cols-4"
                        )}
                    >
                        {/* Content columns */}
                        {columns.map((columnSections, colIndex) => (
                            <div key={colIndex} className={"md:col-span-1"}>
                                {columnSections.map((section, sectionIndex) => (
                                    <SectionContent
                                        key={sectionIndex}
                                        section={section}
                                        className={sectionIndex > 0 ? "mt-8" : ""}
                                    />
                                ))}
                            </div>
                        ))}

                        {/* Administrative section */}
                        {administrativeSection && (
                            <div
                                className={cn(
                                    "order-last", // Mobile: always last
                                    getAdminPosition()
                                )}
                            >
                                <SectionContent section={administrativeSection} />
                            </div>
                        )}
                    </div>
                </footer>
            </div>
        </section>
    );
};

const SectionContent = ({ section, className = "" }: { section: Section; className?: string }) => (
    <div className={cn("mb-8 last:mb-0", className)}>
        <h3 className={"mb-4 font-semibold tracking-[-0.32px]"}>{section.title}</h3>
        <ul className={"space-y-4 tracking-[-0.32px] md:space-y-3"}>
            {section.links.map((link, i) => (
                <li key={i}>
                    <UnderlineLink href={link.href}>{link.name}</UnderlineLink>
                </li>
            ))}
        </ul>
    </div>
);

const UnderlineLink = ({ children, href }: { children: React.ReactNode; href: string }) => (
    <span className={"group relative"}>
        <Link href={href} className={"relative inline-block"}>
            {children}
            <span
                className={
                    "absolute bottom-[-20px] left-0 h-[1px] w-0 bg-current transition-all duration-300 group-hover:w-full"
                }
            />
        </Link>
    </span>
);

export { Footer };
