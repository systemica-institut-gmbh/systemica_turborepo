
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
import Link from "next/link";

import MainSection from "@/components/custom/MainSection";
import HeaderCarousel from "@/components/header/carousel/HeaderCarousel";
import {
    accordionData,
    cardsOnBlueBg,
    carouselCards,
    formInputGroups,
    gridSectionsData,
    gridSectionsData2,
    heroSection,
    heroSubSection,
    therapyClassifications,
    therapyTypes,
} from "./data";
import SectionComponentSwitch from "@/components/custom/SectionComponentSwitch";
import Heading from "@/components/custom/Heading";
import CustomCarousel from "@/components/custom/carousel";
import CarouselCustomCard from "@/components/custom/carousel/CarouselCustomCard";
import CarouselTherapyCard from "@/components/custom/carousel/CarouselTherapyCard";
import CustomAccordion from "@/components/custom/accordion/CustomAccordion";
import SectionFooter from "@/components/custom/SectionFooter";
import robotOpenDoorMediumImg from "@/public/images/photos/robot-open-door-medium.png";
import CustomFormAndCard from "@/components/custom/CustomFormAndCard";
import NavLink from "@/components/custom/NavLink";
import { submissionEmailMap } from "@/utils/lib";

const seoData = createSEO({
    title: "Fachpsychotherapeutische Weiterbildung - Systemisch-integrativ | Systemica Institut",
    description:
        "Systemisch-integrative fachpsychotherapeutische Weiterbildung bei Systemica. Erwachsene, Kinder & Jugendliche oder Neuropsychologie. Voll- oder Teilzeit möglich.",
    canonical: `${seoConfig.siteUrl}/fachpsychotherapeutische-weiterbildung`,
    openGraph: {
        title: "Fachpsychotherapeutische Weiterbildung - Systemisch-integrativ",
        description:
            "Die fachpsychotherapeutische Weiterbildung qualifiziert für die eigenständige Aufnahme einer psychotherapeutischen Tätigkeit in der ambulanten, stationären oder teilstationären Versorgung.",
        type: "website",
        url: `${seoConfig.siteUrl}/fachpsychotherapeutische-weiterbildung`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/photos/robot-aid.png`,
                width: 800,
                height: 600,
                alt: "Fachpsychotherapeutische Weiterbildung",
            },
        ],
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Course",
            "@id": `${seoConfig.siteUrl}/fachpsychotherapeutische-weiterbildung#course`,
            name: "Fachpsychotherapeutische Weiterbildung",
            description:
                "Systemisch-integrative fachpsychotherapeutische Weiterbildung für Erwachsene, Kinder & Jugendliche oder Neuropsychologie",
            provider: {
                "@type": "EducationalOrganization",
                "@id": `${seoConfig.siteUrl}#organization`,
            },
            hasCourseInstance: [
                {
                    "@type": "CourseInstance",
                    name: "Psychotherapie für Erwachsene",
                    courseMode: ["Vollzeit", "Teilzeit"],
                    duration: "PT5Y",
                },
                {
                    "@type": "CourseInstance",
                    name: "Psychotherapie für Kinder und Jugendliche",
                    courseMode: ["Vollzeit", "Teilzeit"],
                    duration: "PT5Y",
                },
                {
                    "@type": "CourseInstance",
                    name: "Neuropsychologische Psychotherapie",
                    courseMode: ["Vollzeit", "Teilzeit"],
                    duration: "PT5Y",
                },
            ],
            teaches: [
                "Systemische Therapie",
                "Verhaltenstherapie",
                "Tiefenpsychologisch fundierte Psychotherapie",
                "Gruppenpsychotherapie",
                "EMDR",
                "Hypnose",
            ],
            educationalCredentialAwarded: "Fachpsychotherapeut:in",
            keywords: [
                "Fachpsychotherapie Weiterbildung",
                "Systemische Therapie",
                "Psychotherapeut werden",
                "Approbierte Psychotherapeuten",
                "Ambulante Weiterbildung",
                "Stationäre Weiterbildung",
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const FachpsychotherapeutischeWeiterbildung = () => {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
        <div className="grid gap-2 bg-[#fff]">
            <HeaderCarousel cards={carouselCards} />

            <div>
                <MainSection
                    section={heroSection}
                    wide={2}
                    index={0}
                    hasCta
                    ctaType={3}
                    ctaTransition={false}
                    customClasses="mb-0 md:mb-0"
                />

                <div className="mb-14 border-y border-[#d0e9e9] bg-[#eff8f8] px-2 py-10 md:mb-0 md:px-0 md:py-5">
                    <div className="mx-auto grid max-w-6xl grid-cols-2 items-start justify-between gap-5 md:grid-cols-4 md:items-center">
                        {heroSubSection.map((item, index) => (
                            <div key={index} className="mt-auto text-center md:text-lg">
                                <h5 className="mb-2 font-semibold text-[#363f4a]">{item.title}</h5>
                                <p>{item.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <SectionComponentSwitch gridSectionsData={gridSectionsData} />

            {/* carousel section */}
            <section className="bg-[#eff8f8] py-4 md:py-10">
                <div className="mx-auto max-w-[90rem]">
                    <Heading
                        text={"Bei uns haben Sie die Wahl"}
                        size="text-2xl pt-5"
                        mdSize="md:text-4xl px-4 text-center"
                    />

                    <p className="mx-auto max-w-2xl p-4 text-center">
                        Systemisch-integrative Weiterbildung zur Fachpsychotherapeut:in für Erwachsene oder für Kinder
                        und Jugendliche
                    </p>

                    <NavLink
                        href="/veranstaltungen"
                        text="Zu unseren Veranstaltungen"
                        target="_self"
                        inline
                        color="text-[#005859] mx-auto w-fit my-4"
                    />

                    <div className="md:hidden">
                        <CustomCarousel cards={cardsOnBlueBg} bg="bg-[#eff8f8]" cardsBg="bg-[#fff]" />
                    </div>

                    <div className="hidden md:mx-10 md:mb-5 md:grid md:grid-cols-3 md:py-10 lg:mx-0">
                        {cardsOnBlueBg.map((card, index) => (
                            <CarouselCustomCard key={index} card={card} cardsBg="bg-[#fff]" />
                        ))}
                    </div>
                </div>
            </section>

            <SectionComponentSwitch gridSectionsData={gridSectionsData2} />

            {/* carousel therapy types section */}
            <section className="py-4 pt-0 md:py-10 md:pt-10">
                <div className="mx-auto max-w-[90rem]">
                    <Heading
                        text={"Wahl des Verfahrens für die fachpsychotherapeutische Weiterbildung"}
                        size="text-2xl"
                        mdSize="md:text-4xl px-4 md:text-center"
                    />

                    <div className="md:hidden">
                        <CustomCarousel cards={therapyTypes} bg="bg-[#fff]" cardsBg="bg-[#eff8f8]" />
                    </div>

                    <div className="hidden md:mx-10 md:mb-5 md:grid md:grid-cols-4 md:py-10 lg:mx-0">
                        <div className="mt-80">
                            {therapyClassifications.map((item, index) => (
                                <div
                                    key={index}
                                    className="mt-1 grid h-36 items-center text-xl font-bold text-[#363f4a]"
                                >
                                    {item}
                                </div>
                            ))}
                        </div>
                        {therapyTypes.map((card, index) => (
                            <CarouselTherapyCard key={index} card={card} />
                        ))}
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-2xl p-4 pb-4 [&_h2]:text-center">
                <CustomAccordion data={accordionData} />
            </section>

            <section className="mx-auto mb-10 p-4 md:mb-24 md:mt-5 md:w-[40rem] md:rounded-xl md:bg-[#f8f9fa]">
                <div className="rounded-xl bg-[#f8f9fa] p-4 md:p-0">
                    <h2 className="mb-4 font-bold text-[#363f4a] md:text-lg">Wurden nicht alle Fragen beantwortet?</h2>
                    <span>
                        Schreiben Sie uns gerne eine{" "}
                        <Link href={"mailto:kontakt@systemica-institut.de"} className="font-[500] text-[#1e9091]">
                            E-Mail
                        </Link>{" "}
                        oder rufen Sie an unter
                        <Link href={"tel:0731 7188 6240"} className="font-[500] text-[#1e9091]">
                            {" "}
                            0731 7188 6240
                        </Link>
                        .
                    </span>
                </div>
            </section>

            <div className="-mb-2 md:mt-52">
                <SectionFooter
                    content={
                        <>
                            Psychotherapie gemeinsam gestalten.{" "}
                            <Link href={"/bewerbung-fachpsychotherapeutin"}>Bewerbung Fachpsychotherapeut:in</Link>{" "}
                            jetzt ausfüllen .
                        </>
                    }
                    image={robotOpenDoorMediumImg}
                    imageAltText="robot open door"
                    imageClasses="-mb-10 -mr-20"
                />
            </div>

            {/* contact form */}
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
        </>
    );
};

export default FachpsychotherapeutischeWeiterbildung;
