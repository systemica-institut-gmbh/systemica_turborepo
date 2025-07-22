import Link from "next/link";

import { Check } from "lucide-react";
import { Button } from "@repo/ui-shadcn/button";
import { cn } from "@repo/utils";

import { metropolis } from "@/fonts/metropolis";

interface BannerProps {
    title?: string;
    description?: string;
    buttonText?: string;
    buttonUrl?: string;
    items?: string[];
}

const Banner = ({ title, description, buttonText, buttonUrl, items }: BannerProps) => {
    return (
        <section
            className={cn(
                "bg-tertiary mt-12 flex flex-col items-start justify-between gap-2 py-10 md:flex-row lg:px-20",
                !items && "items-center px-0"
            )}
        >
            <div
                className={cn(
                    "flex flex-col items-start gap-4 md:w-1/2",
                    !items && "items-center px-6 text-center md:w-full md:px-32"
                )}
            >
                <h1
                    className={cn(
                        "text-secondary mb-1 text-xl leading-tight tracking-tight md:text-2xl lg:text-3xl",
                        metropolis.className
                    )}
                >
                    {title}
                </h1>
                <p className={"text-secondary text-paragraph tracking-[-0.32px]"}>{description}</p>
                <Button className={"mt-6 font-semibold text-white"} asChild>
                    <Link href={buttonUrl}>{buttonText}</Link>
                </Button>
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
