interface FooterBannerProps {
    title: string;
    boosterKeywords?: string[];
    links?: string[] | Array<{ text: string; href?: string }>;
}

function FooterBanner({ title, boosterKeywords = [], links = [] }: FooterBannerProps) {
    function styleText(text: string): string {
        return boosterKeywords.reduce((styledText, keyword) => {
            const regex = new RegExp(`(${keyword})`, "gi");
            return styledText.replace(regex, `<span class="font-bold">$1</span>`);
        }, text);
    }

    return (
        <div className="relative left-1/2 w-screen -translate-x-1/2 bg-gray-100">
            {/* Create a standard content container that should align with your main content */}
            <div className="relative mx-auto max-w-screen-xl px-6 py-4 md:px-12 md:py-8 lg:px-16">
                <h4
                    className="text-primary-text mb-6 text-left font-serif text-base leading-tight tracking-tight md:text-lg"
                    dangerouslySetInnerHTML={{ __html: styleText(title) }}
                />
                {/* Image positioned absolutely at bottom right */}
                <div className="absolute bottom-0 right-6 hidden h-[16rem] translate-y-11 md:right-12 md:block lg:right-16 lg:h-[18rem]">
                    <img src="/Bottom-Picture.png" alt="Footer decoration" className="block h-full w-auto" />
                </div>
            </div>
        </div>
    );
}

export { FooterBanner };
