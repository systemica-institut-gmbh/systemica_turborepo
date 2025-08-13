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
        <a href={href} className={combinedClasses} target={target}>
            {children}
        </a>
    );
};

export default StyledLink;
