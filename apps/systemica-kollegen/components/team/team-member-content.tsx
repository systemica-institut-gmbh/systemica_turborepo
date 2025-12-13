"use client";
import * as React from "react";
import { notFound } from "next/navigation";
import { use } from "react";
import Link from "next/link";
import { ChevronRight, Mail, Phone } from "lucide-react";
import { getTeamMemberById } from "@/config/team-members-detailed";
import { MemberLanguages } from "@/components/team/languages-component";
import { Heading, Text } from "@/utils/typography";

interface ComponentProps {
    params: Promise<{ id: string }>;
}

export default function TeamMemberContent({ params }: ComponentProps) {
    const { id } = use(params);
    const member = getTeamMemberById(id);

    if (!member) {
        notFound();
    }

    const getOptimizedImageSrc = (memberId: string) => {
        return `/providers/${memberId}`;
    };

    const getMemberImageAltText = (member: any) => {
        const location = member.locations?.[0] || "";
        const cleanName = member.namen || member.name.split(",")[0].trim();

        return `${member.title} ${cleanName} ${location}`;
    };

    return (
        <>
            {/* Hero Section - Full Width Portrait Image */}
            <section className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen overflow-hidden">
                <div className="relative h-screen w-full">
                    <picture>
                        <source
                            type="image/avif"
                            srcSet={`${getOptimizedImageSrc(member.id)}-w320.avif 320w,
                                    ${getOptimizedImageSrc(member.id)}-w384.avif 384w,
                                    ${getOptimizedImageSrc(member.id)}-w480.avif 480w,
                                    ${getOptimizedImageSrc(member.id)}-w640.avif 640w,
                                    ${getOptimizedImageSrc(member.id)}-w768.avif 768w,
                                    ${getOptimizedImageSrc(member.id)}-w960.avif 960w,
                                    ${getOptimizedImageSrc(member.id)}-w1200.avif 1200w,
                                    ${getOptimizedImageSrc(member.id)}-w1600.avif 1600w`}
                            sizes="100vw"
                        />
                        <source
                            type="image/webp"
                            srcSet={`${getOptimizedImageSrc(member.id)}-w320.webp 320w,
                                    ${getOptimizedImageSrc(member.id)}-w384.webp 384w,
                                    ${getOptimizedImageSrc(member.id)}-w480.webp 480w,
                                    ${getOptimizedImageSrc(member.id)}-w640.webp 640w,
                                    ${getOptimizedImageSrc(member.id)}-w768.webp 768w,
                                    ${getOptimizedImageSrc(member.id)}-w960.webp 960w,
                                    ${getOptimizedImageSrc(member.id)}-w1200.webp 1200w,
                                    ${getOptimizedImageSrc(member.id)}-w1600.webp 1600w`}
                            sizes="100vw"
                        />
                        <img
                            src={`${getOptimizedImageSrc(member.id)}-w1200.webp`}
                            alt={getMemberImageAltText(member)}
                            className="h-full w-full object-cover object-top"
                            loading="eager"
                        />
                    </picture>
                </div>
            </section>

            {/* Main Content */}
            <main className="min-h-screen w-full bg-white pb-12 pt-12 md:pt-16 lg:pt-20">
                <div className="space-y-12 md:space-y-16 lg:mx-0 lg:px-4 xl:px-16 2xl:px-24">
                    {/* Name and Title Section */}
                    <section className="space-y-6">
                        <Heading
                            level="h1"
                            className="font-[family-name:var(--font-playfair)] text-[36px] font-semibold leading-[47px] text-primary-text md:text-[42px] md:leading-[52px]"
                        >
                            {member.name}
                        </Heading>
                        <div className="space-y-1">
                            <Text variant="body" className="text-primary-text">
                                {member.academicDegree}
                            </Text>
                            {member.title.includes(",") ? (
                                member.title.split(",").map((title, index) => (
                                    <Text as="p" key={index} variant="body" className="text-primary-text">
                                        {title.trim()}
                                    </Text>
                                ))
                            ) : (
                                <Text variant="body" className="text-primary-text">
                                    {member.title}
                                </Text>
                            )}
                        </div>
                    </section>

                    {/* Contact Grid Section */}
                    <section className="grid gap-12 md:grid-cols-2">
                        {/* Standort */}
                        <div className="flex flex-col gap-4">
                            <Heading level="h3" className="text-primary-text">
                                Standort
                            </Heading>
                            <div className="space-y-1">
                                {member.locations.map((location, index) => (
                                    <Text as="p" key={index} variant="body" className="text-primary-text">
                                        {location}
                                    </Text>
                                ))}
                            </div>
                            <Link
                                href={`/standort/${member.locationId}`}
                                rel="noopener noreferrer"
                                className="text-primary flex items-center font-medium hover:opacity-70"
                            >
                                Standort
                                <ChevronRight width={20} height={20} />
                            </Link>
                        </div>

                        {/* Telefon */}
                        <div className="flex flex-col gap-4">
                            <Heading level="h3" className="text-primary-text">
                                Telefon
                            </Heading>
                            <Link
                                href={`tel:${member.telephone}`}
                                className="text-primary flex items-center gap-2 hover:opacity-75"
                            >
                                <Phone width={18} className="text-primary" />
                                <Text variant="body">{member.telephone}</Text>
                            </Link>
                        </div>

                        {/* Sprachen */}
                        <div className="flex flex-col gap-4">
                            <MemberLanguages languages={member.languages} />
                        </div>

                        {/* E-Mail */}
                        <div className="flex flex-col gap-4">
                            <Heading level="h3" className="text-primary-text">
                                E-Mail
                            </Heading>
                            <Link
                                href={`mailto:${member.mail}`}
                                className="text-primary flex items-center gap-2 hover:opacity-75"
                            >
                                <Mail width={18} className="text-primary" />
                                <Text variant="body">Email schreiben</Text>
                            </Link>
                        </div>
                    </section>

                    {/* Description Section */}
                    <section className="space-y-6">
                        <Heading level="h2" className="text-primary-text">
                            Beschreibung
                        </Heading>
                        <Text variant="body" className="text-primary-text">
                            {member.description}
                        </Text>
                    </section>

                    {/* Qualifications Section */}
                    <section className="space-y-6">
                        <Heading level="h2" className="text-primary-text">
                            Qualifikationen
                        </Heading>
                        <ul className="list-disc space-y-2 pl-5">
                            {member.qualifications.map((qualification, index) => (
                                <li key={index} className="marker:text-primary">
                                    <Text variant="body" className="text-primary-text">
                                        {qualification}
                                    </Text>
                                </li>
                            ))}
                        </ul>
                    </section>

                    {/* Focus Areas Section */}
                    <section className="space-y-6">
                        <Heading level="h2" className="text-primary-text">
                            Schwerpunkte
                        </Heading>
                        <ul className="list-disc space-y-2 pl-5">
                            {member.focusAreas.map((area, index) => (
                                <li key={index} className="marker:text-primary">
                                    <Text variant="body" className="text-primary-text">
                                        {area}
                                    </Text>
                                </li>
                            ))}
                        </ul>
                    </section>

                    {/* Education Section */}
                    <section className="space-y-6">
                        <Heading level="h2" className="text-primary-text">
                            Ausbildung
                        </Heading>
                        <ul className="list-disc space-y-2 pl-5">
                            {member.education.map((item, index) => (
                                <li key={index} className="marker:text-primary">
                                    <Text variant="body" className="text-primary-text">
                                        {item}
                                    </Text>
                                </li>
                            ))}
                        </ul>
                    </section>

                    {/* Memberships Section */}
                    <section className="space-y-6">
                        <Heading level="h2" className="text-primary-text">
                            Mitgliedschaften
                        </Heading>
                        <ul className="list-disc space-y-2 pl-5">
                            {member.memberships.map((membership, index) => (
                                <li key={index} className="marker:text-primary">
                                    <Text variant="body" className="text-primary-text">
                                        {membership}
                                    </Text>
                                </li>
                            ))}
                        </ul>
                    </section>
                </div>
            </main>
        </>
    );
}
