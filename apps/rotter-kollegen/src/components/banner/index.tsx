import { ArrowRight, Check } from "lucide-react";
import { Button } from "@repo/ui-shadcn/button";
import { cn } from "@repo/utils";
import Link from "next/link";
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
                "bg-primary flex flex-col items-start justify-between gap-8 rounded-lg py-10 text-white md:flex-row lg:px-20 lg:py-16",
                !items && "items-center px-0"
            )}
        >
            <div
                className={cn(
                    "flex flex-col items-start gap-4 md:w-1/2",
                    !items && "items-center px-6 text-center md:w-full md:px-32"
                )}
            >
                <h1 className="mb-1 text-3xl leading-tight tracking-tight text-white md:text-4xl lg:text-6xl">
                    {title}
                </h1>
                <p className="text-muted-foreground-subtle tracking-[-0.32px]">{description}</p>
                <Button variant={"secondary"} className="mt-6 text-base font-normal uppercase text-white" asChild>
                    <Link href={"/kontakt"}>{buttonText}</Link>
                </Button>
            </div>
            {items && (
                <div className={cn(items && "md:w-1/3")}>
                    <ul className="flex flex-col space-y-2 text-sm font-medium">
                        {items.map((item, idx) => (
                            <li className="flex items-center" key={idx}>
                                <Check className="mr-4 size-4 flex-shrink-0" />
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
