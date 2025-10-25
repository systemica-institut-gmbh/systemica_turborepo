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
    sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 640px",
    priority = false,
    quality = 85,
    placeholder,
    loading = "lazy",
}) => {
    return (
        <picture className={className}>
            <source
                srcSet={`/pages/${src}-w320.avif 320w,
                        /pages/${src}-w384.avif 384w,
                        /pages/${src}-w480.avif 480w,
                        /pages/${src}-w640.avif 640w,
                        /pages/${src}-w768.avif 768w,
                        /pages/${src}-w960.avif 960w,
                        /pages/${src}-w1200.avif 1200w`}
                sizes={sizes}
                type="image/avif"
            />
            <source
                srcSet={`/pages/${src}-w320.webp 320w,
                        /pages/${src}-w384.webp 384w,
                        /pages/${src}-w480.webp 480w,
                        /pages/${src}-w640.webp 640w,
                        /pages/${src}-w768.webp 768w,
                        /pages/${src}-w960.webp 960w,
                        /pages/${src}-w1200.webp 1200w`}
                sizes={sizes}
                type="image/webp"
            />
            <Image
                src={`/pages/${src}-w640.webp`}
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
