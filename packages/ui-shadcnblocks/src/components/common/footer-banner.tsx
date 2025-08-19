import { Button } from "@repo/ui-shadcn/button";

interface FooterBannerProps {
    title: string;
    boosterKeywords?: string[];
    links?: string[] | Array<{ text: string; href?: string }>;
}

function FooterBanner({ title, boosterKeywords = [], links = [] }: FooterBannerProps) {
    function styleText(text: string): string {
        return boosterKeywords.reduce((styledText, keyword) => {
            const regex = new RegExp(`(${keyword})`, "gi");

            // Determine the href based on the keyword
            let href = "";
            if (keyword.toLowerCase() === "kontaktformular") {
                href = "/kontakt";
            } else if (keyword.toLowerCase() === "rufen") {
                href = "tel:+49"; // You can replace with actual phone number
            }

            if (href) {
                return styledText.replace(
                    regex,
                    `<a href="${href}" class="text-[--primary] font-bold underline">$1</a>`
                );
            } else {
                return styledText.replace(regex, `<strong class="text-[--primary]">$1</strong>`);
            }
        }, text);
    }

    return (
        <div className="relative left-1/2 w-screen -translate-x-1/2 bg-gray-100">
            <div className="relative mx-auto w-full max-w-6xl p-4 md:px-6 md:py-8 lg:px-8">
                <p
                    className="mb-6 text-center font-medium text-gray-700 md:text-left"
                    dangerouslySetInnerHTML={{ __html: styleText(title) }}
                />
                {/* <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-start">
                    {links.map((link, index) => {
                        const linkText = typeof link === "string" ? link : link.text;
                        const linkHref = typeof link === "object" ? link.href : undefined;

                        return (
                            <Button
                                key={`footer-link-${index}`}
                                variant="outline"
                                size={"custom"}
                                asChild={!!linkHref}
                                className="bg-primary border-gray-300 font-semibold text-white hover:bg-gray-50 hover:text-gray-900"
                            >
                                {linkHref ? <a href={linkHref}>{linkText}</a> : <span>{linkText}</span>}
                            </Button>
                        );
                    })}
                </div> */}
                {/* Image positioned absolutely at bottom right, touching the bottom */}
                <div className="absolute bottom-0 right-0 hidden h-[16rem] translate-y-11 md:block lg:h-[18rem]">
                    <img src="/Bottom-Picture.png" alt="Footer decoration" className="block h-full w-auto" />
                </div>
            </div>
        </div>
    );
}

export { FooterBanner };
