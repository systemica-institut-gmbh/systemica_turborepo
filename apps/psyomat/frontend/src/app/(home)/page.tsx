import type { Metadata } from "next";
import Cooperation from "@components/landing/cooperation";
import FAQ from "@components/landing/faq";
import FormOverView from "@components/landing/formOverview";
import Team from "@components/landing/team";
import Image from "next/image";

export const metadata: Metadata = {
    title: "Home - Psyomat",
    description:
        "Für die Wahl des Richtlinienverfahrens für die psychotherapeutische Aus- und Weiterbildung. Der Psy-o-mat® ist eine internetbasierte Entscheidungshilfe für die Wahl des passenden Richtlinienverfahrens für die Aus- oder Weiterbildung zur Psychotherapeut:in. Psychologiestudierenden und designierten Psychotherapeut:innen bietet der Psy-o-mat® die Möglichkeit, unkompliziert Ihre Übereinstimmung mit den verschiedenen Richtlinienverfahren zu ermitteln. Die Bearbeitung ist kostenfrei möglich.",
    keywords: "psychotherapie, therapie, ausbildung, weiterbildung, psy-o-mat, entscheidungshilfe",
    openGraph: {
        title: "Home - Psyomat",
        description:
            "Für die Wahl des Richtlinienverfahrens für die psychotherapeutische Aus- und Weiterbildung. Der Psy-o-mat® ist eine internetbasierte Entscheidungshilfe für die Wahl des passenden Richtlinienverfahrens für die Aus- oder Weiterbildung zur Psychotherapeut:in.",
        type: "website",
        url: "/",
    },
    twitter: {
        card: "summary_large_image",
        title: "Home - Psyomat",
        description:
            "Für die Wahl des Richtlinienverfahrens für die psychotherapeutische Aus- und Weiterbildung. Der Psy-o-mat® ist eine internetbasierte Entscheidungshilfe für die Wahl des passenden Richtlinienverfahrens für die Aus- oder Weiterbildung zur Psychotherapeut:in.",
    },
};

export default function HomePage() {
    return (
        <div>
            <div className="bg-[#F8F9FA] pt-[38px] md:pt-[53px]">
                <div className="m-auto max-w-[1440px] items-end md:flex">
                    <div className="px-[16px] pt-[60px] text-left md:w-[50%] md:pb-[56px] md:pl-[28px] md:pt-[74px] lg:pl-[56px]">
                        <h1 className="text-[30px] font-bold leading-[38px] text-[#282828] md:mb-[12px] md:text-[38px] md:leading-[50px]">
                            Psy-o-mat®
                        </h1>
                        <p className="my-[16px] text-base font-semibold text-[#EA3B4A]">
                            Für die Wahl des Richtlinienverfahrens für die psychotherapeutische Aus- und Weiterbildung
                        </p>
                        <p className="text-base font-normal text-[#646464] md:max-w-[650px]">
                            Der Psy-o-mat® ist eine internetbasierte Entscheidungshilfe für die Wahl des passenden
                            Richtlinienverfahrens für die Aus- oder Weiterbildung zur Psychotherapeut:in.
                            Psychologiestudierenden und designierten Psychotherapeut:innen bietet der Psy-o-mat® die
                            Möglichkeit, unkompliziert Ihre Übereinstimmung mit den verschiedenen Richtlinienverfahren
                            zu ermitteln. Die Bearbeitung ist kostenfrei möglich.
                        </p>
                    </div>
                    <Image
                        src="/Assets/Images/Psyomat_Laecheln4.png"
                        width={477}
                        height={500}
                        alt="psyomatgirl"
                        className="w-[380px] lg:w-[477px]"
                    />
                </div>
            </div>

            <Cooperation />

            <FormOverView />

            <Team />

            <FAQ />
        </div>
    );
}
