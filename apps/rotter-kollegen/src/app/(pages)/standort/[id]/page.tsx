import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import React from "react";

import { Calendar, ChevronLeft, ChevronRight, Mail, Phone } from "lucide-react";

import { getLocationById } from "@/config/location";
import { openingHours } from "@/config/opening-hours";
import { contactUs } from "@/config/contact-us";
import { Heading, Text } from "@/components/ui/typography";
import { teamMembers } from "@/config/team-members";

interface Props {
    params: Promise<{ id: string }>;
    searchParams: Promise<{ memberId?: string }>;
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
    const { id } = await params;
    const location = getLocationById(id);

    if (!location) {
        notFound();
    }

    return {
        title: {
            default: `${location.name} | Rotter Kollegen`,
            template: "Rotter Kollegen",
        },
        description: `Besuchen Sie Rotter & Kollegen in ${location.name}, Deutschland. Unser Büro befindet sich in zentraler Lage: ${location.address.join(", ") + ", Deutschland"}. Entdecken Sie unsere fachkundigen Rechts- und Unternehmensberatungsdienste, speziell zugeschnitten auf den deutschen Markt. Kontaktieren Sie uns für professionelle Beratung in ${location.name}.`,
    };
}

async function page({ params, searchParams }: Props) {
    const { id } = await params;
    const { memberId } = await searchParams;
    const location = getLocationById(id);

    if (!location) {
        notFound();
    }

    // Find the team member - prioritize memberId from searchParams, then by location match
    const teamMember = memberId
        ? teamMembers.find((member) => member.id === memberId)
        : teamMembers.find((member) => member.location === location.name);

    const backHref = teamMember ? `/psychotherapeutinnen/${teamMember.id}` : "/psychotherapeutinnen";

    const LucideIcons = {
        Phone: Phone,
        Mail: Mail,
        Calendar: Calendar,
    };

    return (
        <div className={"mt-4 md:mt-6 md:px-24"}>
            <Link href={backHref} className={"md:text-paragraph text-primary flex w-fit items-center font-medium"}>
                <ChevronLeft />
                Zurück
            </Link>
            <div className={"mt-10 grid lg:grid-cols-2"}>
                <div className={"relative mb-8 aspect-[3/2.5] w-full md:hidden"}>
                    <Image
                        src={location.image}
                        alt={location.name}
                        fill
                        className={"object-cover"}
                        sizes={"437.5px"}
                        quality={85}
                        loading={"lazy"}
                    />
                </div>
                <div className={"lg:col-span-1"}>
                    <Heading as="h1" level="h1">
                        Rotter & Kolleg:innen in {location.name}
                    </Heading>
                    <div className={"mt-10 flex flex-col gap-10"}>
                        <div className={"flex flex-col gap-5"}>
                            <div className={"md:text-paragraph text-secondary-text items-center justify-start gap-5"}>
                                {location.address.map((address, index) => (
                                    <Text key={index} variant="body">
                                        {address}
                                    </Text>
                                ))}
                            </div>
                            <Link
                                href={location.navigationLink}
                                target={"_blank"}
                                rel={"noopener noreferrer"}
                                className={
                                    "md:text-paragraph text-primary flex items-center justify-start font-medium hover:opacity-70"
                                }
                            >
                                Navigation
                                <ChevronRight width={20} height={20} />
                            </Link>
                        </div>
                        <div className={"relative hidden h-[478px] w-[520px] md:block lg:hidden"}>
                            <Image
                                src={location.image}
                                alt={location.name}
                                fill
                                className={"object-cover"}
                                sizes={"478px"}
                                quality={85}
                                loading={"lazy"}
                            />
                        </div>
                        <div className={"md:text-paragraph flex flex-col gap-5"}>
                            <Heading level="h2">Öffnungszeiten:</Heading>
                            <ul className={"text-secondary-text grid gap-x-7 sm:w-1/2"}>
                                {openingHours.map((item, index) => (
                                    <li key={index} className={"flex items-center justify-between py-2"}>
                                        <Text variant="body" weight="medium" className={"text-primary-text"}>
                                            {item.day}
                                        </Text>
                                        <Text variant="body">{item.hours}</Text>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className={"md:text-paragraph flex flex-col gap-5"}>
                            <Heading level="h2">Kontaktdaten</Heading>
                            <ul className={"space-y-3"}>
                                {contactUs.map((item, index) => {
                                    const IconComponent = LucideIcons[item.icon];
                                    return (
                                        <li key={index} className={"text-primary flex items-center space-x-2"}>
                                            <IconComponent className={"h-5 w-5"} />

                                            <Link
                                                href={item.href}
                                                className={"text-primary text-md md:text-paragraph hover:opacity-75"}
                                            >
                                                <Text variant="body" className="text-secondary">
                                                    {item.text}
                                                </Text>
                                            </Link>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={"ml-auto hidden px-4 lg:col-span-1 lg:block"}>
                    <div className={"relative h-[478px] w-[520px]"}>
                        <Image
                            src={location.image}
                            alt={location.name}
                            fill
                            className={"object-cover"}
                            sizes={"478px"}
                            quality={85}
                            loading={"lazy"}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default page;
