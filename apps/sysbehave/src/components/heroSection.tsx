import Image from "next/image";
import Heading from "@repo/ui-shadcn/heading";

interface HeroSectionProps {
    imageSrc: string;
    imageAlt: string;
    imageWidth?: number;
    imageHeight?: number;
    heading?: string;
    children?: React.ReactNode;
    page?: string;
}

const HeroSection = ({
    imageSrc,
    imageAlt,
    imageWidth = 306,
    imageHeight = 306,
    heading,
    children,
    page,
}: HeroSectionProps) => {
    return (
        <>
            <div
                className={
                    page === "about" ? "pt-35 sm:pt-30 pb-8 sm:pb-12 xl:pt-36 2xl:pt-20" : "xl:py-26 2xl:py-18 py-24"
                }
            >
                {/* Mobile: Background stripe with centered image */}
                <div className="flex items-center justify-center sm:hidden">
                    <div
                        className={`${
                            page === "about" ? "items-end" : "items-center"
                        } bg-image-bg-dark h-30 flex w-full items-center justify-center`}
                    >
                        <Image
                            src={imageSrc}
                            alt={imageAlt}
                            width={imageWidth}
                            height={imageHeight}
                            className="object-contain"
                            priority
                        />
                    </div>
                </div>

                {/* Desktop: Original background layout */}
                <div
                    className={`${
                        page === "about" ? "items-end" : "items-center"
                    } bg-image-bg-dark xs:h-20 2xl:h-45 hidden w-full sm:flex sm:h-20 md:h-32`}
                >
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-center">
                            <Image
                                src={imageSrc}
                                alt={imageAlt}
                                width={imageWidth}
                                height={imageHeight}
                                className="object-contain"
                                priority
                            />
                        </div>
                    </div>
                </div>
            </div>

            <main className="mx-auto max-w-lg px-6 pb-32 sm:px-8">
                {/* Main Heading */}
                {heading && (
                    <Heading
                        level={2}
                        className="text-heading-text mb-9 pt-4 !text-[28px] leading-[38px] sm:!text-[32px]"
                        align="left"
                    >
                        {heading}
                    </Heading>
                )}
                {children}
            </main>
        </>
    );
};

export default HeroSection;
