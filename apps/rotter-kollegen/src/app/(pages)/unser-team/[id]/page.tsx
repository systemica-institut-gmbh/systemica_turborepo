import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

import { ChevronLeft } from "lucide-react";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@repo/ui-shadcn/accordion";

import { getTeamMemberById } from "@/config/team-members-detailed";
import { UnderlineLink } from "@/components/underlink";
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
        <div className={"mt-44 px-24"}>
            <Link href={"/unser-team"} className={"text-secondary flex uppercase"}>
                <ChevronLeft />
                Zurück
            </Link>
            <div className={"mt-10 grid grid-cols-5"}>
                <div className={"col-span-3"}>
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
                        <div className={"text-md text-secondary"}>
                            <p>{member.academicDegree}</p>
                            <p>{member.title}</p>
                        </div>
                        <div className={"grid grid-cols-2"}>
                            <div className={"flex flex-col"}>
                                <h1 className={"text-md text-secondary font-semibold uppercase"}>Standort:</h1>
                                <Link
                                    href={member.locationNavigation}
                                    target={"_blank"}
                                    rel={"noopener noreferrer"}
                                    className={
                                        "md:text-paragraph text-primary items-center justify-start gap-2 font-medium hover:opacity-70"
                                    }
                                >
                                    {member.locations.map((location, index) => (
                                        <p key={index} className={"text-md text-secondary"}>
                                            {location}
                                        </p>
                                    ))}
                                </Link>
                            </div>
                            <div className={"flex flex-col"}>
                                <h1 className={"text-md text-secondary font-semibold uppercase"}>Telefon:</h1>
                                <UnderlineLink href={`tel:${member.telephone}`}>{member.telephone}</UnderlineLink>
                            </div>
                        </div>
                        <div className={"grid grid-cols-2"}>
                            <MemberLanguages languages={member.languages} />
                            <div className={"flex flex-col"}>
                                <h1 className={"text-md text-secondary font-semibold uppercase"}>E-Mail:</h1>
                                <UnderlineLink href={`mailto:${member.mail}`}>{member.mail}</UnderlineLink>
                            </div>
                        </div>
                        <div className={"space-y-4"}>
                            <div className={"space-y-4"}>
                                <h1
                                    className={
                                        "text-secondary font-serif text-xl font-bold leading-tight tracking-tight md:text-2xl lg:text-3xl"
                                    }
                                >
                                    Vita
                                </h1>
                                <p className={"text-md text-secondary md:text-paragraph"}>{member.description}</p>
                            </div>
                            <>
                                <Accordion type={"single"} collapsible className={"w-full"}>
                                    <AccordionItem value={"qualifications"}>
                                        <AccordionTrigger className={"text-left"}>
                                            <div className={"flex items-center gap-2"}>
                                                <span className={"text-md text-secondary"}>Qualifikationen</span>
                                            </div>
                                        </AccordionTrigger>
                                        <AccordionContent>
                                            <div className={"space-y-3 pt-2"}>
                                                <ul className={"list-disc pl-5"}>
                                                    {member.qualifications.map((qualification, index) => (
                                                        <li key={index} className={"text-md text-secondary"}>
                                                            <div className={"flex items-start gap-2"}>
                                                                {qualification}
                                                            </div>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </AccordionContent>
                                    </AccordionItem>

                                    <AccordionItem value={"focus-areas"}>
                                        <AccordionTrigger className={"text-left"}>
                                            <div className={"flex items-center gap-2"}>
                                                <span className={"text-md text-secondary"}>Schwerpunkte:</span>
                                            </div>
                                        </AccordionTrigger>
                                        <AccordionContent>
                                            <div className={"space-y-3 pt-2"}>
                                                <ul className={"list-disc pl-5"}>
                                                    {member.focusAreas.map((area, index) => (
                                                        <li key={index} className={"text-md text-secondary"}>
                                                            <div className={"flex items-start gap-2"}>{area}</div>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </AccordionContent>
                                    </AccordionItem>

                                    <AccordionItem value={"education"}>
                                        <AccordionTrigger className={"text-left"}>
                                            <div className={"flex items-center gap-2"}>
                                                <span className={"text-md text-secondary"}>Ausbildung:</span>
                                            </div>
                                        </AccordionTrigger>
                                        <AccordionContent>
                                            <div className={"space-y-4 pt-2"}>
                                                <ul className={"list-disc pl-5"}>
                                                    {member.education.map((item, index) => (
                                                        <li key={index} className={"text-md text-secondary"}>
                                                            <div className={"flex items-start gap-2"}>{item}</div>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </AccordionContent>
                                    </AccordionItem>

                                    <AccordionItem value={"memberships"}>
                                        <AccordionTrigger className={"text-left"}>
                                            <div className={"flex items-center gap-2"}>
                                                <span className={"text-md text-secondary"}>Mitgliedschaften</span>
                                            </div>
                                        </AccordionTrigger>
                                        <AccordionContent>
                                            <div className={"space-y-3 pt-2"}>
                                                <ul className={"list-disc pl-5"}>
                                                    {member.memberships.map((membership, index) => (
                                                        <li key={index} className={"text-md text-secondary"}>
                                                            <div className={"flex items-start gap-2"}>{membership}</div>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </AccordionContent>
                                    </AccordionItem>
                                </Accordion>
                            </>
                        </div>
                    </div>
                </div>
                <div className={"col-span-2 ml-auto px-4"}>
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
