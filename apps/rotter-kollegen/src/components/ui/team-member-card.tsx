import React from "react";
import Image from "next/image";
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
                        <source srcSet={`${getOptimizedImageSrc(memberId)}.avif`} type="image/avif" />
                        <source srcSet={`${getOptimizedImageSrc(memberId)}.webp`} type="image/webp" />
                        <Image
                            src={`${getOptimizedImageSrc(memberId)}.webp`}
                            alt={name}
                            fill
                            className={"object-cover"}
                            sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 25vw"
                            loading="lazy"
                            quality={75}
                        />
                    </picture>
                ) : (
                    <Image
                        src={image}
                        alt={name}
                        fill
                        className={"object-cover"}
                        sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 25vw"
                        loading="lazy"
                        quality={75}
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
