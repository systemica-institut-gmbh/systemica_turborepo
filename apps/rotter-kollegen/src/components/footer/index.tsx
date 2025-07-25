import Link from "next/link";

interface Link {
    name: string;
    href: string;
}

interface Section {
    title: string;
    links: Link[];
}

interface FooterProps {
    sections?: Section[];
}

const Footer = ({ sections }: FooterProps) => {
    return (
        <section className={"bg-primary border-t text-white"}>
            <div className={"container"}>
                <footer className={"pb-20 pt-10 md:px-24"}>
                    <div className={"grid gap-8 gap-y-16 md:grid-cols-2 lg:grid-cols-4"}>
                        {sections?.map((section, sectionIdx) => (
                            <div key={sectionIdx}>
                                <h3 className={"mb-4 font-semibold tracking-[-0.32px]"}>{section.title}</h3>
                                <ul className={"space-y-4 tracking-[-0.32px] md:space-y-3"}>
                                    {section.links.map((link, linkIdx) => (
                                        <li key={linkIdx}>
                                            <UnderlineLink href={link.href}>{link.name}</UnderlineLink>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </footer>
            </div>
        </section>
    );
};

const UnderlineLink = ({ children, href }: { children: React.ReactNode; href: string }) => (
    <span className={"group relative"}>
        <Link href={href} className={"relative inline-block"}>
            {children}
            <span
                className={
                    "absolute bottom-[-20px] left-0 h-[1px] w-0 bg-current transition-all duration-300 group-hover:w-full"
                }
            />
        </Link>
    </span>
);

export { Footer };
