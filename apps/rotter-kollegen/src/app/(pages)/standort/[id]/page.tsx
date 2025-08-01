import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import React from "react";

import { Calendar, ChevronLeft, Mail, Phone } from "lucide-react";

import { getLocationById } from "@/config/location";
import { openingHours } from "@/config/opening-hours";
import { contactUs } from "@/config/contact-us";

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
    };

    return (
        <div className={"mt-24 md:mt-40 md:px-24"}>
            <Link
                href={"/unser-team"}
                className={"md:text-paragraph text-primary flex w-fit items-center gap-2 font-medium"}
            >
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
                    <h1
                        className={
                            "text-secondary font-serif text-3xl font-bold leading-tight tracking-tight md:text-4xl lg:text-6xl"
                        }
                    >
                        Rotter & Kolleg:innen in {location.name}
                    </h1>
                    <div className={"mt-10 flex flex-col gap-10"}>
                        <div className={"flex flex-col gap-5"}>
                            <div
                                className={
                                    "md:text-paragraph text-secondary-foreground items-center justify-start gap-5"
                                }
                            >
                                {location.address.map((address, index) => (
                                    <p key={index}>{address}</p>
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
                            <h2
                                className={
                                    "text-secondary font-serif text-xl font-bold leading-tight tracking-tight md:text-2xl lg:text-3xl"
                                }
                            >
                                Öffnungszeiten:
                            </h2>
                            <ul className={"text-secondary-foreground grid gap-x-7 sm:w-1/2"}>
                                {openingHours.map((item, index) => (
                                    <li key={index} className={"flex items-center justify-between py-2"}>
                                        <span className={"text-secondary font-medium"}>{item.day}</span>
                                        <span>{item.hours}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className={"md:text-paragraph flex flex-col gap-5"}>
                            <h1
                                className={
                                    "text-secondary font-serif text-xl font-bold leading-tight tracking-tight md:text-2xl lg:text-3xl"
                                }
                            >
                                Kontaktdaten
                            </h1>
                            <ul className={"space-y-3"}>
                                {contactUs.map((item, index) => {
                                    const IconComponent = LucideIcons[item.icon];
                                    return (
                                        <li
                                            key={index}
                                            className={"text-primary-foreground flex items-center space-x-2"}
                                        >
                                            <IconComponent className={"h-5 w-5"} />

                                            <Link
                                                href={item.href}
                                                className={
                                                    "text-primary-foreground text-md md:text-paragraph hover:opacity-75"
                                                }
                                            >
                                                {item.text}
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
