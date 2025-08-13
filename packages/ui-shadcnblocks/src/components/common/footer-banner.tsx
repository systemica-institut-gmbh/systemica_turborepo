interface FooterBannerProps {
    title: string;
    boosterKeywords?: string[];
    links?: string[] | Array<{ text: string; href?: string }>;
}

function FooterBanner({ title, boosterKeywords = [], links = [] }: FooterBannerProps) {
    function styleText(text: string): string {
        return boosterKeywords.reduce((styledText, keyword) => {
            const regex = new RegExp(`(${keyword})`, "gi");
            return styledText.replace(regex, `<strong class="text-[--primary]">$1</strong>`);
        }, text);
    }

    return (
        <div className="bg-[--accent] pb-2">
            <div className="bg-[--chart-4]">
                <p
                    className="container mx-auto px-8 py-6 text-center sm:px-14 md:px-16 md:text-left lg:px-[6.5rem]"
                    dangerouslySetInnerHTML={{ __html: styleText(title) }}
                />
            </div>
            <div className="container mx-auto px-8 py-6 sm:px-14 md:px-16 lg:px-[6.5rem]">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    {links.map((link, index) => {
                        const linkText = typeof link === "string" ? link : link.text;
                        const linkHref = typeof link === "object" ? link.href : undefined;

                        return (
                            <div key={`footer-link-${index}`}>
                                {linkHref ? (
                                    <a
                                        href={linkHref}
                                        className="block cursor-pointer text-sm transition-colors hover:text-[--primary]"
                                    >
                                        {linkText}
                                    </a>
                                ) : (
                                    <span className="block text-sm">{linkText}</span>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

export { FooterBanner };
