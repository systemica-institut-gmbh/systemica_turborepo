const UnderlineLink = ({ children, href }: { children: React.ReactNode; href: string }) => {
    return (
        <span className={"group relative"}>
            <a href={href} className={"text-md text-secondary relative inline-block"}>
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
