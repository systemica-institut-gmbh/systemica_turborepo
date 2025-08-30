import React from "react";
import Image from "next/image";
import { Text } from "./typography";

export default function TeamMemberCard({
    image,
    name,
    role,
    location,
}: {
    image: string;
    name: string;
    role: string;
    location: string;
}) {
    return (
        <div className={"mb-8 w-full px-2 sm:w-1/2 md:w-1/3 lg:w-1/4"}>
            <div className={"aspect-[3/4] overflow-hidden bg-black"}>
                <Image src={image} alt={name} className={"h-full w-full object-cover"} />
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
