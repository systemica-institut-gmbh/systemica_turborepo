import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Mail, Phone } from "lucide-react";
import { Header } from "@/components/header";
import { Logo } from "@/components/logo";
import { Logo2 } from "@/components/logo2";
import { Logo3 } from "@/components/logo3";
import { MemberLanguages } from "@/components/team/languages-component";
import { Heading, Text } from "@/components/ui/typography";

interface TeamMember {
    id: string;
    name: string;
    namen: string;
    title: string;
    image: string;
    location: string;
}

function MobileMemberDetail({ member, onBack }: { member: any; onBack: () => void }) {
    const getOptimizedImageSrc = (memberId: string) => {
        return `/providers/${memberId}`;
    };
    // Helper function to create proper alt text for team member images
    const getMemberImageAltText = (member: TeamMember) => {
        // Map member IDs to their locations
        const memberLocations: Record<string, string> = {
            "dominik-rotter": "Ulm",
            "tonino-jahn": "Stuttgart",
            "fabian-neuchel": "Karlsruhe",
        };

        const location = memberLocations[member.id] || member.location || "";
        const cleanName = member.namen || member.name.split(",")[0].trim();

        return `${member.title} ${cleanName} ${location}`;
    };

    return (
        <div className="space-y-6">
            <button onClick={onBack} className="text-primary flex items-center font-medium">
                <ChevronLeft />
                Zurück
            </button>

            <div className="relative aspect-[3/2.5] w-full" style={{ position: "relative" }}>
                <picture>
                    <source srcSet={`${getOptimizedImageSrc(member.id)}.avif`} type="image/avif" />
                    <source srcSet={`${getOptimizedImageSrc(member.id)}.webp`} type="image/webp" />
                    <Image
                        src={`${getOptimizedImageSrc(member.id)}.webp`}
                        alt={getMemberImageAltText(member)}
                        fill
                        className="rounded-lg object-cover"
                        sizes="(max-width: 768px) 100vw, 437.5px"
                        quality={85}
                        priority={false}
                    />
                </picture>
            </div>

            <div className="space-y-6">
                <Heading as="h1" level="h1">
                    {member.name}
                </Heading>

                <div className="space-y-6">
                    <div className="text-md text-secondary-text">
                        <Text as="p" variant="body">
                            {member.academicDegree}
                        </Text>
                        <Text as="p" variant="body">
                            {member.title}
                        </Text>
                    </div>

                    <div className="space-y-6">
                        <div className="flex flex-col">
                            <Text variant="lead" weight="bold" className="text-primary-text font-serif">
                                Standort
                            </Text>
                            <div className="mt-3">
                                {member.locations.map((location: string, index: number) => (
                                    <Text as="p" key={index} variant="body" className="items-center justify-start">
                                        {location}
                                    </Text>
                                ))}
                            </div>
                            <Link
                                href={`/standort/${member.locationId}`}
                                rel="noopener noreferrer"
                                className="text-primary mt-2 flex items-center justify-start font-medium hover:opacity-70"
                            >
                                Standort
                                <ChevronRight width={20} height={20} />
                            </Link>
                        </div>

                        <div className="flex flex-col gap-3">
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

                    <div className="space-y-6">
                        <MemberLanguages languages={member.languages} />
                        <div className="flex flex-col gap-3">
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

                    <div className="space-y-6">
                        <div className="space-y-4">
                            <Heading level="h2">Beschreibung</Heading>
                            <Text variant="body">{member.description}</Text>
                        </div>
                        <div className="space-y-4">
                            <Heading level="h2">Qualifikationen</Heading>
                            <ul className="list-disc space-y-2 pl-4">
                                {member.qualifications.map((qualification: string, index: number) => (
                                    <li key={index} className="marker:text-primary">
                                        <Text variant="body">{qualification}</Text>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="space-y-4">
                            <Heading level="h2">Schwerpunkte</Heading>
                            <ul className="list-disc space-y-2 pl-4">
                                {member.focusAreas.map((area: string, index: number) => (
                                    <li key={index} className="marker:text-primary">
                                        <Text variant="body">{area}</Text>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="space-y-4">
                            <Heading level="h2">Ausbildung</Heading>
                            <ul className="list-disc space-y-2 pl-4">
                                {member.education.map((item: string, index: number) => (
                                    <li key={index} className="marker:text-primary">
                                        <Text variant="body">{item}</Text>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="space-y-4">
                            <Heading level="h2">Mitgliedschaften</Heading>
                            <ul className="list-disc space-y-2 pl-4">
                                {member.memberships.map((membership: string, index: number) => (
                                    <li key={index} className="marker:text-primary">
                                        <Text variant="body">{membership}</Text>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default MobileMemberDetail;
