
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";

import HeaderCarousel from "@/components/header/carousel/HeaderCarousel";
import {
    carouselCards,
    formInputGroups,
    gridSectionsData,
    gridSectionsData2,
    heroSection,
    misalignedGridSectionCards,
} from "./data";
import MainSection from "@/components/custom/MainSection";
import SectionComponentSwitch from "@/components/custom/SectionComponentSwitch";
import MisalignedGridBlueSection from "../fachpsychotherapie-fuer-erwachsene/MisalignedGridBlueSection";
import CustomFormAndCard from "@/components/custom/CustomFormAndCard";
import PagePopup from "./PagePopup";
import { submissionEmailMap } from "@/utils/lib";

const seoData = createSEO({
    title: "Fachpsychotherapie für Kinder und Jugendliche | Systemica Institut",
    description:
        "Systemisch-integrative fachpsychotherapeutische Weiterbildung für Kinder und Jugendliche. Geplante Weiterbildung in Voll- und Teilzeit bei Systemica.",
    canonical: `${seoConfig.siteUrl}/fachpsychotherapie-fuer-kinder-und-jugendliche`,
    openGraph: {
        title: "Fachpsychotherapie für Kinder und Jugendliche",
        description:
            "Die systemisch-integrative psychotherapeutische Weiterbildung für Kinder und Jugendliche führt zur Fachkunde in Systemischer Therapie für junge Patient:innen.",
        type: "website",
        url: `${seoConfig.siteUrl}/fachpsychotherapie-fuer-kinder-und-jugendliche`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/photos/trio-puppets.png`,
                width: 800,
                height: 600,
                alt: "Fachpsychotherapie für Kinder und Jugendliche",
            },
        ],
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Course",
            "@id": `${seoConfig.siteUrl}/fachpsychotherapie-fuer-kinder-und-jugendliche#course`,
            name: "Fachpsychotherapie für Kinder und Jugendliche",
            description:
                "Systemisch-integrative psychotherapeutische Weiterbildung in Fachpsychotherapie für Kinder und Jugendliche mit Fachkunde in Systemischer Therapie",
            provider: {
                "@type": "EducationalOrganization",
                "@id": `${seoConfig.siteUrl}#organization`,
            },
            hasCourseInstance: {
                "@type": "CourseInstance",
                courseMode: ["Vollzeit", "Teilzeit"],
                duration: "PT5Y",
            },
            audience: {
                "@type": "EducationalAudience",
                educationalRole: "Approbierte Psychotherapeut:innen",
            },
            educationalCredentialAwarded: "Fachpsychotherapeut:in für Kinder und Jugendliche",
            keywords: [
                "Fachpsychotherapie Kinder Jugendliche",
                "Systemische Therapie Kinder",
                "Jugendlichenpsychotherapie",
                "Kinderpsychotherapie Weiterbildung",
                "Systemica Kinder",
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const FachpsychotherapieFuerKinderUndJugendliche = () => {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
        <div className="grid gap-2 bg-[#fff]">
            <HeaderCarousel cards={carouselCards} />
            <PagePopup />

            <div>
                <MainSection
                    section={heroSection}
                    wide={1}
                    index={0}
                    hasCta
                    ctaType={3}
                    ctaTransition={false}
                    customClasses="mb-0"
                />
            </div>

            <SectionComponentSwitch gridSectionsData={gridSectionsData} />

            <MisalignedGridBlueSection cards={misalignedGridSectionCards} />

            <SectionComponentSwitch gridSectionsData={gridSectionsData2} />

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

export default FachpsychotherapieFuerKinderUndJugendliche;
