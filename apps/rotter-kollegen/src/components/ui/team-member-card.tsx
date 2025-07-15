import React from "react";
import Image from "next/image";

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
    <div className="w-full sm:w-1/2 md:w-1/3 lg:w-1/4 px-2 mb-8">
      <div className="overflow-hidden aspect-[3/4] bg-black">
        <Image src={image} alt={name} className="object-cover w-full h-full" />
      </div>
      <div className="mt-3">
        <p className="font-bold uppercase text-sm leading-tight">{name}</p>
        <p className="text-sm text-gray-700">{role}</p>
        <p className="text-sm text-gray-700">{location}</p>
      </div>
    </div>
  );
}
