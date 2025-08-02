import React from "react";
import Image from "next/image";
import { Metadata } from "next";
import { PButton } from "@components/button/button";

export const metadata: Metadata = {
    title: "Mit psychofy® zur digitalen psychotherapeutischen Fort- und Weiterbildung | Psy-o-mat®",
    description:
        "Mit psychofy® von zu Hause aus an digitalen und akkreditierten spannenden Impulsvorträgen im Bereich Psychologie und Psychotherapie teilnehmen.",
    keywords: "psychofy, psychotherapeutische Fort- und Weiterbildung, digital, Impulsvorträge",
    openGraph: {
        title: "Mit psychofy® zur digitalen psychotherapeutischen Fort- und Weiterbildung | Psy-o-mat®",
        description:
            "Mit psychofy® von zu Hause aus an digitalen und akkreditierten spannenden Impulsvorträgen im Bereich Psychologie und Psychotherapie teilnehmen.",
        type: "website",
        url: "/shadowcontent",
    },
    twitter: {
        card: "summary_large_image",
        title: "Mit psychofy® zur digitalen psychotherapeutischen Fort- und Weiterbildung | Psy-o-mat®",
        description:
            "Mit psychofy® von zu Hause aus an digitalen und akkreditierten spannenden Impulsvorträgen im Bereich Psychologie und Psychotherapie teilnehmen.",
    },
};

const Shadowcontent = () => {
    return (
        <>
            <div className="bg-[#F8F9FA] pt-[46px] md:pt-[56px]">
                <div className="m-auto max-w-[1440px] px-[16px] text-center md:px-0">
                    <h1 className="text-[35px] font-bold text-[#282828] md:text-[38px]">H1</h1>
                    <h3 className="pt-[8px] text-[13px] font-bold text-[#EA3B4A] md:text-base">H3</h3>
                    <p className="m-auto mt-[16px] max-w-[680px] text-[13px] font-normal text-[#646464] md:text-base">
                        Bequem und live von zuhause aus an innovativen und schulenübergreifenden psychologischen und
                        psychotherapeutischen digitalen Vorträgen teilnehmen und Dozent:innen weitergehende Fragen
                        stellen.
                    </p>
                    <div className="my-[28px] md:my-[32px]">
                        <PButton
                            text="Mehr erfahren"
                            href="/"
                            classname="py-[8px] px-[16px] text-base font-medium m-auto"
                            chvron={false}
                        />
                    </div>

                    <Image
                        src="/Assets/Images/adobestack.png"
                        width={593}
                        height={395}
                        alt="Adobe Stack Image"
                        className="m-auto"
                    />
                </div>
            </div>

            <div className="m-auto max-w-[1440px]">
                <div className="px-[16px] py-[70px] md:px-[56px] md:py-[80px]">
                    <div>
                        <h2 className="text-[33px] font-bold text-[#282828] md:text-[36px]">H2</h2>
                        <p className="mt-[8px] max-w-[640px] text-[13px] font-normal text-[#646464] md:text-base">
                            Die Weiterbildung Psychotherapie richtet sich an psychologische, pädagogische und ärztliche
                            Kolleg:innen, die sich psychotherapeutisch aus-, fort- und weiterbilden lassen möchten.
                            Systemica bietet den verschiedenen Berufsgruppen die jeweils gesetzlich notwendige oder in
                            der Weiterbildungsordnung definierte Qualifizierung zur Psychotherapeut:in an:
                        </p>
                    </div>
                    <div className="pb-[48px] pt-[80px]">
                        <h2 className="text-[33px] font-bold text-[#282828] md:text-[36px]">H2</h2>
                        <p className="mt-[8px] max-w-[625px] text-[13px] font-normal text-[#646464] md:text-base">
                            Psycom ist eine eingetragene Marke in Deutschland und/ oder anderen Ländern. Eingetragener
                            Firmensitz: Systemica Institut GmbH, Einsteinstraße 35, 89077 Ulm, Deutschland. Eingetragen
                            im Handelsregister, HRB: 739461. Geschäftsführung: Patrick Rotter
                        </p>
                    </div>
                    <div>
                        <h2 className="text-[33px] font-bold text-[#282828] md:text-[36px]">H4</h2>
                        <p className="mt-[8px] max-w-[640px] text-[13px] font-normal text-[#646464] md:text-base">
                            Alle Texte und Inhalte auf dieser Website wurden gründlich und gewissenhaft geprüft. Dennoch
                            übernehmen wir keine Gewährleistung oder Garantie auf Richtigkeit, Vollständigkeit und
                            Aktualität der Angaben. Links zu Webseiten von Dritten werden als reine Serviceleistung bzw.
                            als Hinweis dargeboten. Für alle verlinkten Inhalte sind die Anbieter:innen der jeweiligen
                            Webseiten selbst verantwortlich.
                        </p>
                    </div>
                </div>
            </div>

            <div className="bg-[#FFF1DD]">
                <div className="m-auto flex max-w-[1440px] flex-col gap-[32px] lg:flex-row">
                    <div className="p-[20px] md:p-[56px_0px_0px_57px] lg:p-[56px_0px_56px_57px]">
                        <h1 className="max-w-[500px] text-[20px] font-bold leading-[30px] text-[#363F4A] md:max-w-[550px] md:text-[36px] md:leading-[50px]">
                            Mit psychofy® zur digitalen psychotherapeutischen Fort- und Weiterbildung
                        </h1>
                        <p className="max-w-[650px] pb-[32px] pt-[16px] text-[13px] font-normal text-[#6F7680] md:text-base">
                            Mit psychofy® von zu Hause aus an digitalen und akkreditierten spannenden Impulsvorträgen
                            im Bereich Psychologie und Psychotherapie teilnehmen.
                        </p>
                        <div className="flex flex-wrap gap-[13px]">
                            <PButton
                                text="Zu psychofy®"
                                href=""
                                classname="py-[8px] px-[16px] text-base font-normal"
                                chvron={false}
                            />
                            <button className="rounded-full bg-[#F2F4F5] px-[16px] py-[8px] text-base font-normal text-[#363F4A] outline-none">
                                Zu Psy-o-mat®
                            </button>
                        </div>
                    </div>
                    <Image
                        src="/Assets/Images/Psychofy.png"
                        width={314}
                        height={387}
                        alt="Psychofy"
                        className="m-auto lg:m-0"
                    />
                </div>
            </div>

            <div className="m-auto max-w-[1440px]">
                <div className="px-[16px] py-[70px] md:px-[56px] md:py-[80px]">
                    <div>
                        <h2 className="text-[33px] font-bold text-[#282828] md:text-[36px]">H2</h2>
                        <p className="mt-[8px] max-w-[640px] text-[13px] font-normal text-[#646464] md:text-base">
                            Die Weiterbildung Psychotherapie richtet sich an psychologische, pädagogische und ärztliche
                            Kolleg:innen, die sich psychotherapeutisch aus-, fort- und weiterbilden lassen möchten.
                            Systemica bietet den verschiedenen Berufsgruppen die jeweils gesetzlich notwendige oder in
                            der Weiterbildungsordnung definierte Qualifizierung zur Psychotherapeut:in an:
                        </p>
                    </div>
                    <div className="pt-[60px] md:pt-[80px]">
                        <h2 className="text-[33px] font-bold text-[#282828] md:text-[36px]">H2</h2>
                        <p className="mt-[8px] max-w-[625px] text-[13px] font-normal text-[#646464] md:text-base">
                            Psycom ist eine eingetragene Marke in Deutschland und/ oder anderen Ländern. Eingetragener
                            Firmensitz: Systemica Institut GmbH, Einsteinstraße 35, 89077 Ulm, Deutschland. Eingetragen
                            im Handelsregister, HRB: 739461. Geschäftsführung: Patrick Rotter
                        </p>
                    </div>
                </div>
            </div>

            <div className="bg-[#F8F9FA]">
                <div className="m-auto max-w-[1440px] p-[20px] md:p-[56px_0px_56px_56px]">
                    <h1 className="text-[33px] font-bold text-[#282828] md:text-[36px]">Psy-o-mat®</h1>
                    <p className="mb-[24px] mt-[16px] max-w-[640px] text-[13px] font-normal text-[#646464] md:text-base">
                        Mit dem Psy-o-mat® ermitteln Sie die Passung zu den verschiedenen Richtlinienverfahren, in
                        denen Sie Ihre psychotherapeutische Aus- oder Weiterbildung absolvieren können.
                    </p>
                    <div className="pt-[12px] md:pt-[32px]">
                        <PButton
                            text="Mehr erfahren"
                            href="/"
                            classname="py-[8px] px-[16px] text-base font-medium"
                            chvron={false}
                        />
                    </div>
                </div>
            </div>
        </>
    );
};

export default Shadowcontent;
