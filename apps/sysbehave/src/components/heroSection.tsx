import Image from "next/image";
import Heading from "@/components/ui/heading";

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
            <div className={`${page === "about" ? "pt-30 pb-12" : "py-26"}`}>
                <div
                    className={`${page === "about" ? "h-36 items-end" : "h-30 w-full items-center"} bg-image-bg flex w-full`}
                >
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-center">
                            <div className="relative">
                                <Image
                                    src={imageSrc}
                                    alt={imageAlt}
                                    width={imageWidth}
                                    height={imageHeight}
                                    className="h-full w-full object-contain"
                                    priority
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <main className="mx-auto max-w-lg px-8 pb-32">
                {/* Main Heading */}
                {heading && (
                    <Heading level={2} className="text-heading-text mb-9 pt-4 text-[32px] leading-[38px]" align="left">
                        {heading}
                    </Heading>
                )}
                {children}
            </main>
        </>
    );
};

export default HeroSection;
