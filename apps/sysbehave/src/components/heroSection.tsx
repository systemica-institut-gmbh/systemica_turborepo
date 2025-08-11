import Image from "next/image";

interface HeroSectionProps {
    imageSrc: string;
    imageAlt: string;
    imageWidth?: number;
    imageHeight?: number;
    heading: string;
    children?: React.ReactNode;
}

const HeroSection = ({
    imageSrc,
    imageAlt,
    imageWidth = 306,
    imageHeight = 306,
    heading,
    children,
}: HeroSectionProps) => {
    return (
        <>
            <div className="py-26">
                <div className="bg-image-bg h-30 flex w-full items-center">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-center">
                            <div className="h-77 w-77 relative">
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
                <h2 className="text-heading-text mb-8 pt-4 text-left text-[32px] font-bold leading-[38px]">
                    {heading}
                </h2>
                {children}
            </main>
        </>
    );
};

export default HeroSection;
