import Link from "next/link";
import { Text } from "@/components/ui/typography";
import { cn } from "@repo/utils";
import { LucideIcon } from "lucide-react";

const IconLink = ({
    text,
    href,
    icon: Icon,
    color = "text-orange-accent",
    className,
}: {
    text: string;
    href: string;
    icon: LucideIcon;
    color?: string;
    className?: string;
}) => {
    return (
        <Link href={href} className={cn("flex items-center gap-2 transition-colors hover:opacity-70", className)}>
            <Icon className="text-orange-accent h-4 w-4 flex-shrink-0" />
            <Text variant="legal" weight="medium" className={cn(color, "leading-normal")}>
                {text}
            </Text>
        </Link>
    );
};

export default IconLink;
