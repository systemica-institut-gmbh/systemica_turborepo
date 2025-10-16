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
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
import { locationContent } from "@/config/location-content";

interface Props {
    params: Promise<{ id: string }>;
    searchParams: Promise<{ memberId?: string }>;
}

function generateSEOData(id: string) {
    const location = getLocationById(id);

    if (!location) {
        return null;
    }

    const title = `Privatpraxis für Psychotherapie in ${location.name}`;
    const description = `Private Psychotherapie, Beratung & Coaching in ${location.name}. Zentrale Lage: ${location.address.join(", ")}. Kurzfristige Termine bei Rotter & Kolleg:innen.`;
    const canonical = `${seoConfig.siteUrl}/standort/${String(id).toLowerCase()}`;

    return createSEO({
        title,
        description,
        canonical,
        openGraph: {
            title,
            description,
            type: "website",
            url: canonical,
            images: [
                {
                    url: `${seoConfig.siteUrl}${location.image}`,
                    width: 800,
                    height: 600,
                    alt: `Rotter & Kolleg:innen Standort ${location.name}`,
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            site: seoConfig.twitter.site,
        },
        structuredData: [
            {
                "@context": "https://schema.org",
                "@type": "Place",
                "@id": `${canonical}#place`,
                name: `Rotter & Kolleg:innen ${location.name}`,
                description: description,
                address: {
                    "@type": "PostalAddress",
                    streetAddress: location.address[0],
                    addressLocality: location.name,
                    addressCountry: "DE",
                },
                telephone: seoConfig.businessInfo.telephone,
                url: canonical,
                image: `${seoConfig.siteUrl}${location.image}`,
                openingHours: ["Mo-Fr 08:00-18:00", "Sa 09:00-13:00"],
                priceRange: "€€€",
                paymentAccepted: ["Private Krankenversicherung", "Selbstzahler:innen"],
            },
            {
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                itemListElement: [
                    {
                        "@type": "ListItem",
                        position: 1,
                        name: "Home",
                        item: seoConfig.siteUrl,
                    },
                    {
                        "@type": "ListItem",
                        position: 2,
                        name: "Standorte",
                        item: `${seoConfig.siteUrl}/standort`,
                    },
                    {
                        "@type": "ListItem",
                        position: 3,
                        name: location.name,
                        item: canonical,
                    },
                ],
            },
        ],
    });
}

export async function generateMetadata({ params }: Props) {
    const resolvedParams = await params;
    const id = Array.isArray(resolvedParams.id) ? resolvedParams.id[0] : resolvedParams.id;
    const seoData = generateSEOData(id);

    if (!seoData) {
        return {
            title: "Location Not Found",
            description: "The requested location could not be found.",
        };
    }

    return seoData.metadata;
}

async function page({ params, searchParams }: Props) {
    const { id } = await params;
    const { memberId } = await searchParams;
    const location = getLocationById(id);

    if (!location) {
        notFound();
    }

    const seoData = generateSEOData(id);
    const teamMember = memberId
        ? teamMembers.find((member) => member.id === memberId)
        : teamMembers.find((member) => member.location === location.name);

    const backHref = teamMember ? `/team/${teamMember.id}` : "/team";

    const locationSpecificContent = locationContent[id.toLowerCase()];

    const LucideIcons = {
        Phone: Phone,
        Mail: Mail,
        Calendar: Calendar,
    };

    return (
        <>
            {seoData?.structuredData && <JsonLd data={seoData.structuredData} />}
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
                        sizes="(max-width: 768px) 100vw, 437.5px"
                        quality={75}
                        priority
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

                        {locationSpecificContent && (
                            <>
                                <div className={"md:text-paragraph flex flex-col gap-5"}>
                                    <Heading level="h2">{locationSpecificContent.offers.title}</Heading>
                                    <Text variant="body" className={"text-secondary-text"}>
                                        {locationSpecificContent.offers.content}
                                    </Text>
                                </div>

                                <div className={"md:text-paragraph flex flex-col gap-5"}>
                                    <Heading level="h2">{locationSpecificContent.treatmentFocus.title}</Heading>
                                    <Text variant="body" className={"text-secondary-text mb-3"}>
                                        {locationSpecificContent.treatmentFocus.description}
                                    </Text>
                                    <ul className={"text-secondary-text space-y-2"}>
                                        {locationSpecificContent.treatmentFocus.items.map((item, index) => (
                                            <li key={index} className={"flex items-start"}>
                                                <span className={"text-primary mr-2"}>•</span>
                                                <Text variant="body">{item}</Text>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </>
                        )}

                        <div className={"relative hidden h-[478px] w-[520px] md:block lg:hidden"}>
                            <Image
                                src={location.image}
                                alt={location.name}
                                fill
                                className={"object-cover"}
                                sizes="520px"
                                quality={85}
                                loading="lazy"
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
                                        <li key={index} className={"text-secondary flex items-center space-x-2"}>
                                            <IconComponent className={"h-5 w-5"} />

                                            <Link
                                                href={item.href}
                                                className={"text-secondary text-md md:text-paragraph hover:opacity-75"}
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
                            sizes="520px"
                            quality={85}
                            loading="lazy"
                        />
                    </div>
                </div>
            </div>
            </div>
        </>
    );
}

export default page;
