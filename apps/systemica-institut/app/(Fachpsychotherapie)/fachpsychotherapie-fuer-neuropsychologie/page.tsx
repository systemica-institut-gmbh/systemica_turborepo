
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
import Image from "next/image";

import HeaderCarousel from "@/components/header/carousel/HeaderCarousel";
import { carouselCards, formInputGroups, gridSectionsData, heroSection } from "./data";
import MainSection from "@/components/custom/MainSection";
import SectionComponentSwitch from "@/components/custom/SectionComponentSwitch";
import CustomFormAndCard from "@/components/custom/CustomFormAndCard";
import MenuCTA from "@/components/header/menuCta";
import Heading from "@/components/custom/Heading";
import { submissionEmailMap } from "@/utils/lib";

const seoData = createSEO({
    title: "Fachpsychotherapie für Neuropsychologie - Systemische Methoden | Systemica Institut",
    description:
        "Anerkennungsfähiges Jahr im Gebiet Systemische Therapie für Neuropsychologische Psychotherapie. Kooperation mit externer Weiterbildungsstätte möglich.",
    canonical: `${seoConfig.siteUrl}/fachpsychotherapie-fuer-neuropsychologie`,
    openGraph: {
        title: "Fachpsychotherapie für Neuropsychologie - Systemische Methoden",
        description:
            "Die Weiterbildung ermöglicht die eigenständige neuropsychologisch psychotherapeutische Tätigkeit in der Prävention, Diagnostik, Therapie und Rehabilitation von Hirnfunktionsstörungen.",
        type: "website",
        url: `${seoConfig.siteUrl}/fachpsychotherapie-fuer-neuropsychologie`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/photos/neuron-robot.png`,
                width: 800,
                height: 600,
                alt: "Fachpsychotherapie für Neuropsychologie",
            },
        ],
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Course",
            "@id": `${seoConfig.siteUrl}/fachpsychotherapie-fuer-neuropsychologie#course`,
            name: "Fachpsychotherapie für Neuropsychologische Psychotherapie",
            description:
                "Weiterbildung für die eigenständige neuropsychologisch psychotherapeutische Tätigkeit in Prävention, Diagnostik, Therapie und Rehabilitation von Hirnfunktionsstörungen",
            provider: {
                "@type": "EducationalOrganization",
                "@id": `${seoConfig.siteUrl}#organization`,
            },
            coursePrerequisites: "Approbation als Psychotherapeut:in",
            teaches: [
                "Systemische Therapie in der Neuropsychologie",
                "Netzwerkarbeit",
                "Psychoedukative Ansätze",
                "Ressourcenorientierte Therapie",
                "Familienarbeit",
            ],
            educationalCredentialAwarded: "Fachpsychotherapeut:in für Neuropsychologische Psychotherapie",
            keywords: [
                "Neuropsychologie Weiterbildung",
                "Systemische Neuropsychologie",
                "Hirnfunktionsstörungen Therapie",
                "Neuropsychologische Psychotherapie",
                "Systemica Neuropsychologie",
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const FachpsychotherapieFuerNeuropsychologie = () => {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
        <div className="grid gap-2 bg-[#fff]">
            <HeaderCarousel cards={carouselCards} />

            <div>
                <div className="md:hidden">
                    <MainSection
                        section={heroSection}
                        wide={1}
                        index={0}
                        hasCta
                        ctaTransition={false}
                        customClasses="mb-0"
                    />
                </div>

                <section className={`hidden text-center md:block ${heroSection.bgColor} mb-0`}>
                    <MenuCTA content={3} transform={false} />
                    <div className="main-section relative mx-auto flex h-full max-w-6xl flex-col justify-between">
                        <div className={`absolute right-0 top-0 mx-auto max-w-xl px-4 text-right`}>
                            <Heading text={heroSection.title} tag={"h1"} />
                            <p
                                className={`mx-auto mb-4 w-full text-[1rem] leading-[1.5] md:mb-6 md:mt-6 md:max-w-2xl md:text-lg lg:max-w-3xl`}
                            >
                                {heroSection.text}
                            </p>
                        </div>

                        {heroSection.image && (
                            <div
                                className={`image-div mx-auto mt-8 grid max-w-4xl items-center justify-center md:mt-4 lg:mt-8`}
                            >
                                <Image
                                    src={heroSection.image}
                                    alt={`${heroSection.title} image`}
                                    className="md:hidden"
                                />
                                <Image
                                    src={heroSection.image}
                                    alt={`${heroSection.title} image`}
                                    className="hidden md:block"
                                />
                            </div>
                        )}
                    </div>
                </section>
            </div>

            <SectionComponentSwitch gridSectionsData={gridSectionsData} />

            <div className="md:-mt-10" id="bewerbung">
                <CustomFormAndCard
                    inputs={formInputGroups}
                    text="Für Ihre Bewerbung senden Sie uns bitte Ihren
              tabellarischen Lebenslauf und eine aktuelle
              Leistungsübersicht zu. Falls Sie Ihre
              Approbationsurkunde als Psychotherapeut:in bereits
              haben, senden Sie diese bitte ebenfalls mit."
                    submissionEmail={submissionEmailMap.fachpsychotherapie}
                />
            </div>
        </div>
        </>
    );
};

export default FachpsychotherapieFuerNeuropsychologie;
