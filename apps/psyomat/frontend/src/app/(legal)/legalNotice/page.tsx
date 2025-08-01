import React from "react";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Impressum - Psyomat",
    description:
        "Der Psy-o-mat® ist eine internetbasierte Entscheidungshilfe für die Wahl des passenden Richtlinienverfahrens für die Aus- oder Weiterbildung zur Psychotherapeut:in. Psychologiestudierenden und designierten Psychotherapeut:innen bietet der Psy-o-mat® die Möglichkeit, unkompliziert Ihre Übereinstimmung mit den verschiedenen Richtlinienverfahren zu ermitteln. Die Bearbeitung ist kostenfrei möglich.",
    keywords: "impressum, psy-o-mat, datenschutzerklärung",
    openGraph: {
        title: "Impressum - Psyomat",
        description:
            "Der Psy-o-mat® ist eine internetbasierte Entscheidungshilfe für die Wahl des passenden Richtlinienverfahrens für die Aus- oder Weiterbildung zur Psychotherapeut:in. Psychologiestudierenden und designierten Psychotherapeut:innen bietet der Psy-o-mat® die Möglichkeit, unkompliziert Ihre Übereinstimmung mit den verschiedenen Richtlinienverfahren zu ermitteln. Die Bearbeitung ist kostenfrei möglich.",
        type: "website",
        url: "/impressum",
    },
    twitter: {
        card: "summary_large_image",
        title: "Impressum - Psyomat",
        description:
            "Der Psy-o-mat® ist eine internetbasierte Entscheidungshilfe für die Wahl des passenden Richtlinienverfahrens für die Aus- oder Weiterbildung zur Psychotherapeut:in. Psychologiestudierenden und designierten Psychotherapeut:innen bietet der Psy-o-mat® die Möglichkeit, unkompliziert Ihre Übereinstimmung mit den verschiedenen Richtlinienverfahren zu ermitteln. Die Bearbeitung ist kostenfrei möglich.",
    },
};
const LegalNotice = () => {
    return (
        <div className="m-auto max-w-[1440px] pt-[38px] md:pt-[53px]">
            <div className="p-[31px_16px_60px_16px] md:p-[31px_0px_120px_56px]">
                <div>
                    <h1 className="text-[28px] font-bold leading-[36px] text-[#282828] md:text-[36px] md:leading-[47px]">
                        Kontakt
                    </h1>
                    <p className="mt-[8px] text-base font-normal leading-[24px] text-[#646464]">
                        Wir freuen uns auf Ihre Kontaktaufnahme.
                    </p>

                    <div className="mt-[32px]">
                        <h3 className="text-lg font-bold leading-[24px] text-[#282828]">Dominik Rotter</h3>
                        <p className="text-lg font-normal leading-[24px] text-[#646464] md:mt-[8px]">
                            Einsteinstraße 35
                            <br />
                            89077 Ulm
                        </p>
                        <p className="mt-[18px] max-w-[420px] text-lg font-normal leading-[24px] text-[#646464]">
                            Anfragen nehmen wir vorzugsweise per Email an{" "}
                            <Link
                                href="mailto:hallo@psyomat.de"
                                className="font-medium text-[#EA3B4A] hover:text-[#EA3B4A]"
                            >
                                hallo@psyomat.de
                            </Link>{" "}
                            entgegen.
                        </p>
                    </div>
                </div>

                <div className="mt-[40px] md:mt-[80px]">
                    <h1 className="text-[28px] font-bold leading-[36px] text-[#282828] md:text-[36px] md:leading-[47px]">
                        Impressum
                    </h1>
                    <p className="mt-[8px] max-w-[420px] text-base font-normal leading-[24px] text-[#646464]">
                        Psy-o-mat® ist eine eingetragene Marke in Deutschland und/ oder anderen Ländern.
                    </p>
                </div>

                <div className="mt-[24px] md:mt-[48px]">
                    <h1 className="text-[22px] font-bold leading-[28px] text-[#282828] md:text-[28px] md:leading-[36.62px]">
                        Haftung
                    </h1>
                    <p className="mt-[12px] max-w-[420px] text-base font-normal !leading-[24px] text-[#646464]">
                        Alle Texte und Inhalte auf dieser Website wurden gründlich und gewissenhaft geprüft. Dennoch
                        übernehmen wir keine Gewährleistung oder Garantie auf Richtigkeit, Vollständigkeit und
                        Aktualität der Angaben. Links zu Webseiten von Dritten werden als reine Serviceleistung bzw. als
                        Hinweis dargeboten. Für alle verlinkten Inhalte sind die Anbieter:innen der jeweiligen Webseiten
                        selbst verantwortlich.
                    </p>
                </div>

                <div className="mt-[24px] md:mt-[48px]">
                    <h1 className="text-[22px] font-bold leading-[28px] text-[#282828] md:text-[28px] md:leading-[36.62px]">
                        Urheber- und Nutzungsrechte
                    </h1>
                    <p className="mt-[12px] max-w-[420px] text-base font-normal !leading-[24px] text-[#646464]">
                        Die Urheber- und Nutzungsrechte an Inhalten, Bildern, Fotos oder anderen Dateien auf meiner
                        Website liegen ausschließlich bei uns.
                    </p>
                </div>

                <h1 className="mt-[40px] text-[28px] font-bold leading-[36px] text-[#282828] md:mt-[80px] md:text-[36px] md:leading-[47px]">
                    Links
                </h1>

                <div>
                    <h1 className="mt-[24px] text-[22px] font-bold leading-[28px] text-[#282828] md:mt-[48px] md:text-[28px] md:leading-[36.62px]">
                        Kooperation
                    </h1>
                    <p className="mt-[12px] max-w-[420px] text-base font-normal !leading-[24px] text-[#646464]">
                        <Link
                            href="https://systemica-institut.de/Approbation/"
                            target="_blank"
                            className="font-medium text-[#EA3B4A] hover:text-[#EA3B4A] focus:text-[#EA3B4A]"
                        >
                            Psychotherapieausbildung
                        </Link>{" "}
                        sowie Fort- und Weiterbildung mit systemisch-integrativem Fokus in Ulm, Stuttgart und Karlsruhe.
                        Systemica ist eine staatlich anerkannte Ausbildungsstätte für Psychologische Psychotherapie und
                        Kinder- und Jugendlichentherapie{" "}
                    </p>

                    <p className="mt-[24px] text-base font-medium leading-[24px] text-[#646464]">
                        Mail:{" "}
                        <Link
                            href="mailto:kontakt@systemica-institut.de"
                            className="font-medium text-[#EA3B4A] hover:text-[#EA3B4A] focus:text-[#EA3B4A]"
                        >
                            kontakt@systemica-institut.de
                        </Link>
                    </p>
                    <p className="text-base font-medium leading-[24px] text-[#646464]">
                        Homepage:{" "}
                        <Link
                            href="https://systemica-institut.de/"
                            target="_blank"
                            className="font-medium text-[#EA3B4A] hover:text-[#EA3B4A] focus:text-[#EA3B4A]"
                        >
                            www.systemica-institut.de
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LegalNotice;
