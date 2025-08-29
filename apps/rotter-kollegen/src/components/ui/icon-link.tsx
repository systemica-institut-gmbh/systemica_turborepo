import Link from "next/link";
import { Text } from "@/components/ui/typography";
import { cn } from "@repo/utils";
import { LucideIcon } from "lucide-react";

const IconLink = ({
    text,
    href,
    icon: Icon,
    color = "text-secondary-text",
    className,
}: {
    text: string;
    href: string;
    icon: LucideIcon;
    color?: string;
    className?: string;
}) => {
    return (
        <Link href={href} className={cn("flex items-center gap-2 transition-colors hover:opacity-75", className)}>
            <Icon className="text-secondary h-4 w-4 flex-shrink-0" />
            <Text variant="body" className={cn("text-secondary leading-normal", color)}>
                {text}
            </Text>
        </Link>
    );
};

export default IconLink;
