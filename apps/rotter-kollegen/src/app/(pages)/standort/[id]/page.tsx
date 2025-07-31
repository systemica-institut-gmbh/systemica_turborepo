import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import React from "react";

import { Calendar, Mail, Phone } from "lucide-react";

import { getLocationById } from "@/config/location";
import { openingHours } from "@/config/opening-hours";
import { contactUs } from "@/config/contact-us";
import { UnderlineLink } from "@/components/underlink";

interface Props {
    params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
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

async function page({ params }: Props) {
    const { id } = await params;
    const location = getLocationById(id);

    if (!location) {
        notFound();
    }

    const LucideIcons = {
        Phone: Phone,
        Mail: Mail,
        Calendar: Calendar,
        // Add any other Lucide icons you might need here
    };

    return (
        <div className={"mt-44 px-24"}>
            <div className={"mt-10 grid grid-cols-5"}>
                <div className={"col-span-2"}>
                    <h1
                        className={
                            "text-secondary font-serif text-3xl font-bold leading-tight tracking-tight md:text-4xl lg:text-6xl"
                        }
                    >
                        Ambulanz {location.name}
                    </h1>
                    <div className={"mt-16 flex flex-col gap-14"}>
                        <div className={"flex flex-col gap-4"}>
                            <h1 className={"text-md text-secondary font-semibold"}>Psychotherapie {location.name}:</h1>
                            <div className={"md:text-paragraph items-center justify-start gap-2"}>
                                {location.address.map((address, index) => (
                                    <p key={index} className={"text-md text-[#6F7680]"}>
                                        {address}
                                    </p>
                                ))}
                            </div>
                            <Link
                                href={location.navigationLink}
                                target={"_blank"}
                                rel={"noopener noreferrer"}
                                className={
                                    "md:text-paragraph text-primary flex items-center justify-start gap-2 font-medium hover:opacity-70"
                                }
                            >
                                Navigation
                                <Image src={"/ChevronRight.svg"} width={7} height={12} alt={"ChevronRight"} />
                            </Link>
                        </div>
                        <div className={"flex flex-col gap-4"}>
                            <h1 className={"text-md text-secondary font-semibold"}>Öffnungszeiten:</h1>
                            <ul className={"grid gap-x-7 text-gray-700 md:w-1/2"}>
                                {openingHours.map((item, index) => (
                                    <li key={index} className={"flex items-center justify-between py-2"}>
                                        <span className={"font-medium text-gray-700"}>{item.day}</span>
                                        <span className={"text-gray-600"}>{item.hours}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className={"flex flex-col gap-4"}>
                            <h1 className={"text-md text-secondary font-semibold"}>Kontaktdaten</h1>
                            <ul className={"space-y-3"}>
                                {contactUs.map((item, index) => {
                                    const IconComponent = LucideIcons[item.icon];
                                    return (
                                        <li
                                            key={index}
                                            className={"text-primary-foreground flex items-center space-x-2"}
                                        >
                                            <IconComponent className={"h-5 w-5"} />

                                            <UnderlineLink href={item.href} className={"text-primary-foreground"}>
                                                {item.text}
                                            </UnderlineLink>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={"col-span-3 ml-auto px-4"}>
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
