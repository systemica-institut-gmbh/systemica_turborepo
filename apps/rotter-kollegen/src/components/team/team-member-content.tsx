"use client";
import * as React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { useState, use } from "react";
import { ChevronLeft, ChevronRight, Mail, Phone } from "lucide-react";
import { getTeamMemberById } from "@/config/team-members-detailed";
import { MemberLanguages } from "@/components/team/languages-component";
import { TeamMemberSidebar } from "@/components/team/team-member-sidebar";
import { teamMembers } from "@/config/team-members";
import { Heading, Text } from "@/components/ui/typography";
import { cn } from "@repo/utils";
import MobileMemberDetail from "@/components/team/mobile-member-detail";
import MobileTeamSidebar from "@/components/team/mobile-team-sidebar";

interface ComponentProps {
    params: Promise<{ id: string }>;
}

export default function TeamMemberContent({ params }: ComponentProps) {
    const { id } = use(params);
    const [showMemberDetail, setShowMemberDetail] = useState(false);
    const [selectedMemberId, setSelectedMemberId] = useState(id);

    const member = getTeamMemberById(id);
    const selectedMember = getTeamMemberById(selectedMemberId);

    if (!member) {
        notFound();
    }

    const handleMemberClick = (memberId: string) => {
        setSelectedMemberId(memberId);
        setShowMemberDetail(true);
    };

    const handleBackToSidebar = () => {
        setShowMemberDetail(false);
    };

    const getOptimizedImageSrc = (memberId: string) => {
        return `/providers/${memberId}`;
    };

    const getMemberImageAltText = (member: any) => {
        const memberLocations: Record<string, string> = {
            "dominik-rotter": "Ulm",
            "tonino-jahn": "Stuttgart",
            "fabian-neuchel": "Karlsruhe",
        };

        const location = memberLocations[member.id] || member.locations?.[0] || "";
        const cleanName = member.namen || member.name.split(",")[0].trim();

        return `${member.title} ${cleanName} ${location}`;
    };

    return (
        <div className="mt-4 md:mt-6 md:px-24">
            <div className="mt-4 grid gap-6 lg:grid-cols-9 2xl:gap-8">
                <div className="-mt-4 md:hidden">
                    {!showMemberDetail ? (
                        <>
                            <h1 className="text-primary-text mb-4 font-serif text-xl font-bold leading-tight tracking-tight">
                                Teammitglieder
                            </h1>
                            <MobileTeamSidebar
                                members={teamMembers}
                                currentMemberId={selectedMemberId}
                                onMemberClick={handleMemberClick}
                            />
                        </>
                    ) : (
                        selectedMember && <MobileMemberDetail member={selectedMember} onBack={handleBackToSidebar} />
                    )}
                </div>

                <div className="bg-background hidden lg:col-span-2 lg:block">
                    <TeamMemberSidebar members={teamMembers} currentMemberId={id} />
                </div>
                <div className="hidden md:block lg:col-span-7 xl:col-span-4">
                    <Heading as="h1" level="h1">
                        {member.name}
                    </Heading>

                    <div className="mt-10 flex flex-col gap-10">
                        <div className="text-md md:text-paragraph text-secondary-text">
                            <Text as="p" variant="body">
                                {member.academicDegree}
                            </Text>
                            {member.title.includes(",") ? (
                                member.title.split(",").map((title, index) => (
                                    <Text as="p" key={index} variant="body">
                                        {title.trim()}
                                    </Text>
                                ))
                            ) : (
                                <Text as="p" variant="body">
                                    {member.title}
                                </Text>
                            )}
                        </div>
                        <div className="grid gap-10 sm:grid-cols-2 sm:gap-0">
                            <div className="flex flex-col">
                                <Text variant="lead" weight="bold" className="text-primary-text font-serif">
                                    Standort
                                </Text>
                                <div className="mt-5">
                                    {member.locations.map((location, index) => (
                                        <Text
                                            as="p"
                                            key={index}
                                            variant="body"
                                            className="md:text-paragraph items-center justify-start"
                                        >
                                            {location}
                                        </Text>
                                    ))}
                                </div>
                                <Link
                                    href={`/standort/${member.locationId}`}
                                    rel="noopener noreferrer"
                                    className="md:text-paragraph text-primary flex items-center justify-start font-medium hover:opacity-70"
                                >
                                    Standort
                                    <ChevronRight width={20} height={20} />
                                </Link>
                            </div>

                            <div className="md:text-paragraph flex flex-col gap-5">
                                <Text variant="lead" weight="bold" className="text-primary-text font-serif">
                                    Telefon
                                </Text>
                                <Link
                                    href={`tel:${member.telephone}`}
                                    className="text-secondary flex items-center gap-2 hover:opacity-75"
                                >
                                    <Phone width={18} className="text-secondary" />
                                    {member.telephone}
                                </Link>
                            </div>
                        </div>
                        <div className="grid gap-10 sm:grid-cols-2 sm:gap-0">
                            <MemberLanguages languages={member.languages} />
                            <div className="md:text-paragraph flex flex-col gap-5">
                                <Text variant="lead" weight="bold" className="text-primary-text font-serif">
                                    E-Mail
                                </Text>
                                <Link
                                    href={`mailto:${member.mail}`}
                                    className="text-secondary flex items-center gap-2 hover:opacity-75"
                                >
                                    <Mail width={18} className="text-secondary" />
                                    Email schreiben
                                </Link>
                            </div>
                        </div>
                        <div className="relative hidden h-[437.5px] w-[332px] md:block xl:hidden">
                            <picture>
                                <source
                                    type="image/avif"
                                    srcSet={`${getOptimizedImageSrc(member.id)}-w320.avif 320w,
                                            ${getOptimizedImageSrc(member.id)}-w384.avif 384w,
                                            ${getOptimizedImageSrc(member.id)}-w480.avif 480w,
                                            ${getOptimizedImageSrc(member.id)}-w640.avif 640w`}
                                    sizes="437.5px"
                                />
                                <source
                                    type="image/webp"
                                    srcSet={`${getOptimizedImageSrc(member.id)}-w320.webp 320w,
                                            ${getOptimizedImageSrc(member.id)}-w384.webp 384w,
                                            ${getOptimizedImageSrc(member.id)}-w480.webp 480w,
                                            ${getOptimizedImageSrc(member.id)}-w640.webp 640w`}
                                    sizes="437.5px"
                                />
                                <img
                                    src={`${getOptimizedImageSrc(member.id)}-w480.webp`}
                                    alt={getMemberImageAltText(member)}
                                    className="absolute inset-0 h-full w-full object-cover"
                                    loading="lazy"
                                />
                            </picture>
                        </div>
                        <div className="space-y-10">
                            <div className="space-y-5">
                                <Heading level="h2">Beschreibung</Heading>
                                <Text variant="body">{member.description}</Text>
                            </div>
                            <div className="space-y-5">
                                <Heading level="h2">Qualifikationen</Heading>
                                <ul className="[&>li::marker]:text-primary list-disc space-y-2 pl-4 sm:pl-5">
                                    {member.qualifications.map((qualification, index) => (
                                        <li key={index} className="marker:text-primary">
                                            <Text variant="body" className="flex items-start gap-2">
                                                {qualification}
                                            </Text>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="space-y-5">
                                <Heading level="h2">Schwerpunkte</Heading>
                                <ul className="list-disc space-y-2 pl-4 sm:pl-5">
                                    {member.focusAreas.map((area, index) => (
                                        <li key={index} className="marker:text-primary">
                                            <Text variant="body" className="flex items-start gap-2">
                                                {area}
                                            </Text>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="space-y-5">
                                <Heading level="h2">Ausbildung</Heading>
                                <ul className="list-disc space-y-2 pl-4 sm:pl-5">
                                    {member.education.map((item, index) => (
                                        <li key={index} className="marker:text-primary">
                                            <Text variant="body" className="flex items-start gap-2">
                                                {item}
                                            </Text>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="space-y-5">
                                <Heading level="h2">Mitgliedschaften</Heading>
                                <ul className="list-disc space-y-2 pl-4 sm:pl-5">
                                    {member.memberships.map((membership, index) => (
                                        <li key={index} className="marker:text-primary">
                                            <Text variant="body" className="flex items-start gap-2">
                                                {membership}
                                            </Text>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="ml-auto hidden px-4 xl:col-span-3 xl:block">
                    <div className="relative h-[437.5px] w-[332px]">
                        <picture>
                            <source
                                type="image/avif"
                                srcSet={`${getOptimizedImageSrc(member.id)}-w320.avif 320w,
                                        ${getOptimizedImageSrc(member.id)}-w384.avif 384w,
                                        ${getOptimizedImageSrc(member.id)}-w480.avif 480w,
                                        ${getOptimizedImageSrc(member.id)}-w640.avif 640w`}
                                sizes="437.5px"
                            />
                            <source
                                type="image/webp"
                                srcSet={`${getOptimizedImageSrc(member.id)}-w320.webp 320w,
                                        ${getOptimizedImageSrc(member.id)}-w384.webp 384w,
                                        ${getOptimizedImageSrc(member.id)}-w480.webp 480w,
                                        ${getOptimizedImageSrc(member.id)}-w640.webp 640w`}
                                sizes="437.5px"
                            />
                            <img
                                src={`${getOptimizedImageSrc(member.id)}-w480.webp`}
                                alt={getMemberImageAltText(member)}
                                className="absolute inset-0 h-full w-full object-cover"
                                loading="eager"
                                fetchPriority="high"
                            />
                        </picture>
                    </div>
                </div>
            </div>
        </div>
    );
}
