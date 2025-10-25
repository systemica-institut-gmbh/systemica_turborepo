import React from "react";
import { Text } from "./typography";

export default function TeamMemberCard({
    image,
    name,
    role,
    location,
    memberId,
}: {
    image: string;
    name: string;
    role: string;
    location: string;
    memberId?: string;
}) {
    const getOptimizedImageSrc = (id: string) => {
        return `/providers/${id}`;
    };

    return (
        <div className={"mb-8 w-full px-2 sm:w-1/2 md:w-1/3 lg:w-1/4"}>
            <div className={"relative aspect-[3/4] overflow-hidden bg-black"}>
                {memberId ? (
                    <picture>
                        <source
                            type="image/avif"
                            srcSet={`${getOptimizedImageSrc(memberId)}-w320.avif 320w,
                                    ${getOptimizedImageSrc(memberId)}-w384.avif 384w,
                                    ${getOptimizedImageSrc(memberId)}-w480.avif 480w,
                                    ${getOptimizedImageSrc(memberId)}-w640.avif 640w`}
                            sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 25vw"
                        />
                        <source
                            type="image/webp"
                            srcSet={`${getOptimizedImageSrc(memberId)}-w320.webp 320w,
                                    ${getOptimizedImageSrc(memberId)}-w384.webp 384w,
                                    ${getOptimizedImageSrc(memberId)}-w480.webp 480w,
                                    ${getOptimizedImageSrc(memberId)}-w640.webp 640w`}
                            sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 25vw"
                        />
                        <img
                            src={`${getOptimizedImageSrc(memberId)}-w384.webp`}
                            srcSet={`${getOptimizedImageSrc(memberId)}-w320.webp 320w,
                                    ${getOptimizedImageSrc(memberId)}-w384.webp 384w,
                                    ${getOptimizedImageSrc(memberId)}-w480.webp 480w,
                                    ${getOptimizedImageSrc(memberId)}-w640.webp 640w`}
                            sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 25vw"
                            alt={name}
                            width="384"
                            height="512"
                            className="absolute inset-0 h-full w-full object-cover"
                            loading="lazy"
                        />
                    </picture>
                ) : (
                    <img
                        src={image}
                        alt={name}
                        className="absolute inset-0 h-full w-full object-cover"
                        loading="lazy"
                    />
                )}
            </div>
            <div className={"mt-3"}>
                <Text variant="caption" weight="bold" className="uppercase leading-tight">
                    {name}
                </Text>
                <Text variant="caption">{role}</Text>
                <Text variant="caption">{location}</Text>
            </div>
        </div>
    );
}
