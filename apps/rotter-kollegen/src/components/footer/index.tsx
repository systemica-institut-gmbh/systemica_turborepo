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
        <section className={"border-t"}>
            <div className={"container"}>
                <footer className={"pb-20 pt-10 md:px-24"}>
                    <div className={"grid grid-cols-2 gap-8 lg:grid-cols-4"}>
                        {sections?.map((section, sectionIdx) => (
                            <div key={sectionIdx}>
                                <h3 className={"text-secondary mb-4 font-semibold tracking-[-0.32px]"}>
                                    {section.title}
                                </h3>
                                <ul className={"text-secondary space-y-4 tracking-[-0.32px]"}>
                                    {section.links.map((link, linkIdx) => (
                                        <li key={linkIdx} className={"hover:text-primary"}>
                                            <a href={link.href}>{link.name}</a>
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

export { Footer };
