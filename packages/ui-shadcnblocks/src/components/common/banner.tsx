import { Button } from "@repo/ui-shadcn/button";

function Banner({
    title,
    subtitle,
    description,
    activeButton,
    secondaryButton,
}: {
    title: string;
    subtitle: string;
    description: string;
    activeButton: string;
    secondaryButton: string;
}) {
    return (
        <>
            <div className={"bg-[--accent] px-8 py-4 sm:py-10 lg:px-6 lg:py-20"}>
                <div className={"content lg:max-w-[50%]"}>
                    <h3 className={"text-xl font-semibold sm:text-2xl"}>{title}</h3>
                    <h4 className={"py-3 font-semibold sm:text-lg"}>{subtitle}</h4>
                    <p className={"text-sm text-gray-700 sm:text-sm md:text-base"}>{description}</p>
                    <div className={"mt-3 flex flex-col gap-4 sm:flex-row"}>
                        <Button className={"rounded-full bg-[--primary] text-white"}>{activeButton}</Button>
                        <Button variant={"secondary"} className={"rounded-full bg-[--secondary]"}>
                            {secondaryButton}
                        </Button>
                    </div>
                </div>
                {/* <div className="image hidden md:block">
                <img src="" alt="" />
            </div> */}
            </div>
        </>
    );
}

export { Banner };
