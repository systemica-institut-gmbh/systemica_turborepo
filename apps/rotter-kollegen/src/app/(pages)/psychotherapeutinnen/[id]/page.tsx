import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

import { ChevronLeft, ChevronRight, Mail, Phone } from "lucide-react";

import { getTeamMemberById } from "@/config/team-members-detailed";
import { MemberLanguages } from "@/components/psychotherapeutinnen/languages-component";
import { TeamMemberSidebar } from "@/components/psychotherapeutinnen/team-member-sidebar";
import { teamMembers } from "@/config/team-members";
import { Heading, Text } from "@/components/ui/typography";

interface Props {
    params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { id } = await params;
    const member = getTeamMemberById(id);

    if (!member) {
        notFound();
    }

    return {
        title: {
            default: `${member.name} | Rotter Kollegen`,
            template: "Rotter Kollegen",
        },
        description: `Profil von ${member.name}, ${member.title} - Standort: ${member.locations.join(", ")}`,
    };
}

async function page({ params }: Props) {
    const { id } = await params;
    const member = getTeamMemberById(id);

    if (!member) {
        notFound();
    }

    return (
        <div className={"mt-4 md:mt-6 md:px-24"}>
            <div className={"flex w-full justify-between"}>
                {/* Mobile - goes to /psychotherapeutinnen */}
                <Link
                    href={"/psychotherapeutinnen"}
                    className={"md:text-paragraph text-primary flex w-fit items-center font-medium md:hidden"}
                >
                    <ChevronLeft />
                    Zurück
                </Link>
                {/* Desktop - goes to home */}
                <Link
                    href={"/"}
                    className={"md:text-paragraph text-primary hidden w-fit items-center font-medium md:flex"}
                >
                    <ChevronLeft />
                    Zurück
                </Link>
            </div>

            <div className={"mt-10 grid gap-6 lg:grid-cols-9 2xl:gap-8"}>
                <div className={"relative mb-5 aspect-[3/2.5] w-full md:hidden"}>
                    <Image
                        src={member.image}
                        alt={member.title}
                        fill
                        className={"object-cover"}
                        sizes={"437.5px"}
                        quality={85}
                        loading={"lazy"}
                    />
                </div>
                <div className={"bg-background hidden lg:col-span-2 lg:block"}>
                    <TeamMemberSidebar members={teamMembers} currentMemberId={id} />
                </div>
                <div className={"lg:col-span-7 xl:col-span-4"}>
                    <>
                        <Heading as="h1" level="h1">
                            {member.name}
                        </Heading>
                    </>

                    <div className={"mt-10 flex flex-col gap-10"}>
                        <div className={"text-md md:text-paragraph text-secondary-text"}>
                            <Text as="p" variant="body">
                                {member.academicDegree}
                            </Text>
                            <Text as="p" variant="body">
                                {member.title}
                            </Text>
                        </div>
                        <div className={"grid gap-10 sm:grid-cols-2 sm:gap-0"}>
                            <div className={"flex flex-col"}>
                                <Text variant="lead" weight="bold" className={"text-primary-text font-serif"}>
                                    Standort
                                </Text>
                                <div className={"mt-5"}>
                                    {member.locations.map((location, index) => (
                                        <Text
                                            as="p"
                                            key={index}
                                            variant="body"
                                            className={"md:text-paragraph items-center justify-start"}
                                        >
                                            {location}
                                        </Text>
                                    ))}
                                </div>
                                <Link
                                    href={`/standort/${member.locationId}`}
                                    rel={"noopener noreferrer"}
                                    className={
                                        "md:text-paragraph text-primary flex items-center justify-start font-medium hover:opacity-70"
                                    }
                                >
                                    Standort
                                    <ChevronRight width={20} height={20} />
                                </Link>
                            </div>

                            <div className={"md:text-paragraph flex flex-col gap-5"}>
                                <Text variant="lead" weight="bold" className={"text-primary-text font-serif"}>
                                    Telefon
                                </Text>
                                <Link
                                    href={`tel:${member.telephone}`}
                                    className={"text-secondary flex items-center gap-2 hover:opacity-75"}
                                >
                                    <Phone width={18} />
                                    {member.telephone}
                                </Link>
                            </div>
                        </div>
                        <div className={"grid gap-10 sm:grid-cols-2 sm:gap-0"}>
                            <MemberLanguages languages={member.languages} />
                            <div className={"md:text-paragraph flex flex-col gap-5"}>
                                <Text variant="lead" weight="bold" className={"text-primary-text font-serif"}>
                                    E-Mail
                                </Text>
                                <Link
                                    href={`mailto:${member.mail}`}
                                    className={"text-secondary flex items-center gap-2 hover:opacity-75"}
                                >
                                    <Mail className={"h-5 w-5"} />
                                    <span className={"md:text-paragraph text-secondary"}>{member.mail}</span>
                                </Link>
                            </div>
                        </div>
                        <div className={"relative hidden h-[437.5px] w-[332px] md:block xl:hidden"}>
                            <Image
                                src={member.image}
                                alt={member.title}
                                fill
                                className={"object-cover"}
                                sizes={"437.5px"}
                                quality={85}
                                loading={"lazy"}
                            />
                        </div>
                        <div className={"space-y-10"}>
                            <div className={"space-y-5"}>
                                <Heading level="h2">Beschreibung</Heading>
                                <Text variant="body">{member.description}</Text>
                            </div>
                            <div className={"space-y-5"}>
                                <Heading level="h2">Qualifikationen</Heading>
                                <ul className={"[&>li::marker]:text-primary list-disc space-y-2 pl-4 sm:pl-5"}>
                                    {member.qualifications.map((qualification, index) => (
                                        <li key={index} className={"marker:text-primary"}>
                                            <Text variant="body" className={"flex items-start gap-2"}>
                                                {qualification}
                                            </Text>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className={"space-y-5"}>
                                <Heading level="h2">Schwerpunkte</Heading>
                                <ul className={"list-disc space-y-2 pl-4 sm:pl-5"}>
                                    {member.focusAreas.map((area, index) => (
                                        <li key={index} className={"marker:text-primary"}>
                                            <Text variant="body" className={"flex items-start gap-2"}>
                                                {area}
                                            </Text>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className={"space-y-5"}>
                                <Heading level="h2">Ausbildung</Heading>
                                <ul className={"list-disc space-y-2 pl-4 sm:pl-5"}>
                                    {member.education.map((item, index) => (
                                        <li key={index} className={"marker:text-primary"}>
                                            <Text variant="body" className={"flex items-start gap-2"}>
                                                {item}
                                            </Text>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className={"space-y-5"}>
                                <Heading level="h2">Mitgliedschaften</Heading>
                                <ul className={"list-disc space-y-2 pl-4 sm:pl-5"}>
                                    {member.memberships.map((membership, index) => (
                                        <li key={index} className={"marker:text-primary"}>
                                            <Text variant="body" className={"flex items-start gap-2"}>
                                                {membership}
                                            </Text>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div className={"ml-auto hidden px-4 xl:col-span-3 xl:block"}>
                    <div className={"relative h-[437.5px] w-[332px]"}>
                        <Image
                            src={member.image}
                            alt={member.title}
                            fill
                            className={"object-cover"}
                            sizes={"437.5px"}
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
