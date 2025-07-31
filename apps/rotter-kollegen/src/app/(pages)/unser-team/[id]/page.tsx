import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

import { ChevronLeft, Mail, Phone } from "lucide-react";

import { getTeamMemberById } from "@/config/team-members-detailed";
import { MemberLanguages } from "@/components/unser-team/languages-component";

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
        <div className={"mt-24 md:mt-44 md:px-24"}>
            <Link
                href={"/unser-team"}
                className={"md:text-paragraph text-secondary flex w-fit items-center gap-2 font-medium"}
            >
                <ChevronLeft />
                Zurück
            </Link>
            <div className={"mt-10 grid lg:grid-cols-5"}>
                <div className={"relative mb-8 aspect-[3/2.5] w-full md:hidden"}>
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
                <div className={"lg:col-span-3"}>
                    <>
                        <h1
                            className={
                                "text-secondary font-serif text-3xl font-bold leading-tight tracking-tight md:text-4xl lg:text-6xl"
                            }
                        >
                            {member.name}
                        </h1>
                    </>

                    <div className={"mt-8 flex flex-col gap-8"}>
                        <div className={"text-md md:text-paragraph text-secondary-foreground"}>
                            <p>{member.academicDegree}</p>
                            <p>{member.title}</p>
                        </div>
                        <div className={"grid gap-8 sm:grid-cols-2 sm:gap-0"}>
                            <div className={"flex flex-col gap-2"}>
                                <h2 className={"md:text-paragraph text-secondary font-medium"}>Standort</h2>
                                <a
                                    href={`/standort/${member.locationId}`}
                                    className={
                                        "md:text-paragraph text-secondary-foreground items-center justify-start gap-2 hover:opacity-75"
                                    }
                                >
                                    {member.locations.map((location, index) => (
                                        <p key={index}>{location}</p>
                                    ))}
                                </a>
                            </div>
                            <div className={"md:text-paragraph flex flex-col gap-2"}>
                                <h2 className={"text-secondary font-medium"}>Telefon</h2>
                                <a
                                    href={`tel:${member.telephone}`}
                                    className={"text-secondary-foreground flex gap-2 hover:opacity-75"}
                                >
                                    <Phone width={18} />
                                    {member.telephone}
                                </a>
                            </div>
                        </div>
                        <div className={"grid gap-8 sm:grid-cols-2 sm:gap-0"}>
                            <MemberLanguages languages={member.languages} />
                            <div className={"md:text-paragraph flex flex-col gap-2"}>
                                <h2 className={"text-secondary font-medium"}>E-Mail</h2>
                                <a
                                    href={`mailto:${member.mail}`}
                                    className={"text-secondary-foreground flex gap-2 hover:opacity-75"}
                                >
                                    <Mail width={18} />
                                    {member.mail}
                                </a>
                            </div>
                        </div>
                        <div className={"relative hidden h-[437.5px] w-[332px] md:block lg:hidden"}>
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
                        <div className={"space-y-8"}>
                            <div className={"space-y-4"}>
                                <h2 className={"md:text-paragraph text-secondary font-medium"}>Beschreibung</h2>
                                <p className={"text-md text-secondary-foreground md:text-paragraph"}>
                                    {member.description}
                                </p>
                            </div>
                            <div className={"space-y-4"}>
                                <h2 className={"md:text-paragraph text-secondary font-medium"}>Qualifikationen</h2>
                                <ul className={"list-disc space-y-2 sm:pl-5"}>
                                    {member.qualifications.map((qualification, index) => (
                                        <li
                                            key={index}
                                            className={"text-md text-secondary-foreground md:text-paragraph"}
                                        >
                                            <div className={"flex items-start gap-2"}>{qualification}</div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className={"space-y-4"}>
                                <h2 className={"md:text-paragraph text-secondary font-medium"}>Schwerpunkte</h2>
                                <ul className={"list-disc space-y-2 sm:pl-5"}>
                                    {member.focusAreas.map((area, index) => (
                                        <li
                                            key={index}
                                            className={"text-md text-secondary-foreground md:text-paragraph"}
                                        >
                                            <div className={"flex items-start gap-2"}>{area}</div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className={"space-y-4"}>
                                <h2 className={"md:text-paragraph text-secondary font-medium"}>Ausbildung</h2>
                                <ul className={"list-disc space-y-2 sm:pl-5"}>
                                    {member.education.map((item, index) => (
                                        <li
                                            key={index}
                                            className={"text-md text-secondary-foreground md:text-paragraph"}
                                        >
                                            <div className={"flex items-start gap-2"}>{item}</div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className={"space-y-4"}>
                                <h2 className={"md:text-paragraph text-secondary font-medium"}>Mitgliedschaften</h2>
                                <ul className={"list-disc space-y-2 sm:pl-5"}>
                                    {member.memberships.map((membership, index) => (
                                        <li
                                            key={index}
                                            className={"text-md text-secondary-foreground md:text-paragraph"}
                                        >
                                            <div className={"flex items-start gap-2"}>{membership}</div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div className={"ml-auto hidden px-4 lg:col-span-2 lg:block"}>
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
