import Link from "next/link";
import { Text } from "@/components/ui/typography";
import { cn } from "@repo/utils";
import { ExternalLink } from "lucide-react";

const NavLink = ({
    text = "Navigation",
    href,
    inline = false,
    color = "text-orange-accent",
    target = "_blank",
    className,
}: {
    text?: string;
    href: string;
    target?: string;
    inline?: boolean;
    color?: string;
    className?: string;
}) => {
    return (
        <Link
            href={href}
            target={target}
            className={cn("inline-flex items-center gap-2 font-medium transition-colors hover:opacity-70", className)}
        >
            <Text variant="legal" weight="medium" className={cn("inline items-center", color)}>
                {text}
                {inline && <ExternalLink className="ml-1 inline h-3 w-3 flex-shrink-0" />}
            </Text>
            {!inline && <ExternalLink className="h-4 w-4 flex-shrink-0" />}
        </Link>
    );
};

export default NavLink;
