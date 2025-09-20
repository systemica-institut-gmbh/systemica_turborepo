import React from "react";
import Image from "next/image";

interface OptimizedImageProps {
    src: string;
    alt: string;
    className?: string;
    width?: number;
    height?: number;
    sizes?: string;
    priority?: boolean;
    quality?: number;
    placeholder?: "blur";
    loading?: "lazy" | "eager";
}

const OptimizedImage: React.FC<OptimizedImageProps> = ({
    src,
    alt,
    className,
    width = 520,
    height = 300,
    sizes = "100vw",
    priority = false,
    quality = 85,
    placeholder,
    loading = "lazy",
}) => {
    return (
        <picture className={className}>
            <source srcSet={`/pages/${src}.avif`} type="image/avif" />
            <source srcSet={`/pages/${src}.webp`} type="image/webp" />
            <Image
                src={`/pages/${src}.webp`}
                alt={alt}
                width={width}
                height={height}
                sizes={sizes}
                priority={priority}
                quality={quality}
                className="object-cover"
                placeholder={placeholder}
                loading={loading}
            />
        </picture>
    );
};

export default OptimizedImage;
