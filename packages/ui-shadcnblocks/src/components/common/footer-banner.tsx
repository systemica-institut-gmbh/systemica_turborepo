interface FooterBannerProps {
    title: string;
    boosterKeywords: string[];
    links: string[];
    img?: string;
}

function FooterBanner({ title, boosterKeywords, links }: FooterBannerProps) {
    function styleText(text: string) {
        boosterKeywords.forEach((keyword) => {
            text = text.replace(keyword, `<strong class="text-[--primary]">${keyword}</strong>`);
        });
        return text;
    }
    return (
        <>
            <div className={"bg-[--accent] pb-2"}>
                <div className={"bg-[--chart-4]"}>
                    <p
                        className={"container mx-auto px-8 py-6 sm:px-14 md:px-16 lg:px-[6.5rem]"}
                        dangerouslySetInnerHTML={{ __html: styleText(title) }}
                    ></p>
                </div>
                <div
                    className={
                        "container mx-auto h-24 items-end justify-between px-8 sm:px-14 md:flex md:px-16 lg:px-[6.5rem]"
                    }
                >
                    {links.map((link) => (
                        <p className={"text-sm"} key={link}>
                            {link}
                        </p>
                    ))}
                </div>
            </div>
        </>
    );
}

export { FooterBanner };
