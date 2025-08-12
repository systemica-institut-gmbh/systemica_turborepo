import Link from "next/link";

interface StyledLinkProps {
    href: string;
    children: React.ReactNode;
    className?: string;
    target?: string;
}

const StyledLink = ({ href, children, className = "", target }: StyledLinkProps) => {
    const baseClasses = "text-primary";
    const combinedClasses = `${baseClasses} ${className}`.trim();

    return (
        <Link href={href} className={combinedClasses} target={target}>
            {children}
        </Link>
    );
};

export default StyledLink;
