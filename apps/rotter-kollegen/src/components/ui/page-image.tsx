import React from "react";
import OptimizedImage from "./optimized-image";
import { imageConfig, ImageName } from "@/config/image";

interface PageImageProps {
    imageName: ImageName;
    className?: string;
    // Allow overriding config properties if needed
    overrideStyles?: {
        dimensions?: Partial<{ height: string; width: string }>;
        positioning?: string;
    };
}

const PageImage: React.FC<PageImageProps> = ({ imageName, className = "", overrideStyles }) => {
    const config = imageConfig[imageName];

    if (!config) {
        console.error(`Image config not found for: ${imageName}`);
        return null;
    }

    const dimensions = overrideStyles?.dimensions
        ? { ...config.dimensions, ...overrideStyles.dimensions }
        : config.dimensions;

    const positioning = overrideStyles?.positioning || config.positioning;

    const forcePositioning = positioning
        .split(" ")
        .map((cls) => {
            if (
                cls.includes("-ml-") ||
                cls.includes("-mr-") ||
                cls.includes("-mt-") ||
                cls.includes("-mb-") ||
                cls.includes("-top-") ||
                cls.includes("-bottom-") ||
                cls.includes("-left-") ||
                cls.includes("-right-")
            ) {
                return cls.replace(/^(lg:)?/, "$1!");
            }
            return cls;
        })
        .join(" ");
    const combinedClassName = [
        "relative hidden lg:block",
        forcePositioning,
        dimensions.height,
        dimensions.width,
        className,
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <div className={combinedClassName}>
            <OptimizedImage
                src={imageName}
                alt={config.alt}
                width={1000}
                height={2000}
                sizes="33vw"
                className="h-full w-full object-fill"
            />
        </div>
    );
};

export default PageImage;
