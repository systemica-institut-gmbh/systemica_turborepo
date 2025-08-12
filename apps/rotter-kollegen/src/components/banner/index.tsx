import React from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@repo/ui-shadcn/button";
import { cn } from "@repo/utils";
import { Heading, Text } from "../ui/typography";
import { renderText } from "../render-text";

interface BannerProps {
    title?: string;
    subtitle?: string;
    description?: string;
    isGermany?: boolean;
    buttonText?: string;
    buttonUrl?: string;
    items?: string[];
}

const Banner = ({ title, subtitle, description, buttonText, buttonUrl, isGermany, items }: BannerProps) => {
    return (
        <section
            className={cn(
                "bg-tertiary flex flex-col items-start justify-between gap-2 py-10 md:flex-row lg:px-20",
                !items && "items-center px-0"
            )}
        >
            <div
                className={cn(
                    "flex flex-col items-start gap-4 md:w-1/2",
                    !items && "px-6 md:w-full md:items-center md:px-32 md:text-center"
                )}
            >
                <Heading level="h2" className="mb-1">
                    {renderText(title, isGermany)}
                </Heading>
                {subtitle && (
                    <Heading
                        level="h3"
                        className="text-secondary-text font-medium leading-tight md:text-base"
                        style={{ lineHeight: "0.9" }}
                    >
                        {renderText(subtitle, isGermany)}
                    </Heading>
                )}
                <Text variant="body">{renderText(description, isGermany)}</Text>
                {buttonText && buttonUrl && (
                    <Link href={buttonUrl}>
                        <Button
                            size={"custom"}
                            className={"text-md text-primary-foreground mt-6 font-normal uppercase"}
                        >
                            {buttonText}
                        </Button>
                    </Link>
                )}
            </div>
            {items && (
                <div className={cn(items && "md:w-1/3")}>
                    <ul className={"flex flex-col space-y-2 text-sm font-medium"}>
                        {items.map((item, idx) => (
                            <li className={"flex items-center"} key={idx}>
                                <Check className={"mr-4 size-4 flex-shrink-0"} />
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </section>
    );
};

export { Banner };
