import { cn } from "@repo/utils";

const UnderlineLink = ({
    children,
    href,
    className,
}: {
    children: React.ReactNode;
    href: string;
    className?: string;
}) => {
    const absoluteHref = href.startsWith("/") ? href : `/${href}`;
    return (
        <span className={"group relative"}>
            <a href={absoluteHref} className={cn("text-md text-secondary relative inline-block", className)}>
                {children}
                <span
                    className={
                        "bg-secondary absolute bottom-[-20px] left-0 h-[1px] w-0 transition-all duration-300 group-hover:w-full"
                    }
                />
            </a>
        </span>
    );
};

export { UnderlineLink };
