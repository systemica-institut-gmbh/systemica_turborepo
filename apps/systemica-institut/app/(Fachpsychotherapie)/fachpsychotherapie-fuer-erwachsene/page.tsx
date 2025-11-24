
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
import MisalignedGridBlueSection from "./MisalignedGridBlueSection";
import CustomFormAndCard from "@/components/custom/CustomFormAndCard";
import { submissionEmailMap } from "@/utils/lib";

const seoData = createSEO({
    title: "Fachpsychotherapie für Erwachsene - Systemische Therapie | Systemica Institut",
    description:
        "Systemisch-integrative Weiterbildung in Fachpsychotherapie für Erwachsene. Dreijährige ambulante Weiterbildungsbefugnis bei Systemica in Ulm. Voll- oder Teilzeit.",
    canonical: `${seoConfig.siteUrl}/fachpsychotherapie-fuer-erwachsene`,
    openGraph: {
        title: "Fachpsychotherapie für Erwachsene - Systemische Therapie",
        description:
            "Die systemisch-integrative psychotherapeutische Weiterbildung führt zur Fachkunde in Systemischer Therapie und ermöglicht die eigenständige psychotherapeutische Tätigkeit.",
        type: "website",
        url: `${seoConfig.siteUrl}/fachpsychotherapie-fuer-erwachsene`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/people/systemica-trio.png`,
                width: 800,
                height: 600,
                alt: "Fachpsychotherapie für Erwachsene",
            },
        ],
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Course",
            "@id": `${seoConfig.siteUrl}/fachpsychotherapie-fuer-erwachsene#course`,
            name: "Fachpsychotherapie für Erwachsene",
            description:
                "Systemisch-integrative psychotherapeutische Weiterbildung in Fachpsychotherapie für Erwachsene mit Fachkunde in Systemischer Therapie",
            provider: {
                "@type": "EducationalOrganization",
                "@id": `${seoConfig.siteUrl}#organization`,
            },
            hasCourseInstance: {
                "@type": "CourseInstance",
                courseMode: ["Vollzeit", "Teilzeit"],
                duration: "PT5Y",
                location: {
                    "@type": "Place",
                    name: "Systemica Institut Ulm",
                    address: {
                        "@type": "PostalAddress",
                        addressLocality: "Ulm",
                        addressRegion: "Baden-Württemberg",
                        addressCountry: "DE",
                    },
                },
            },
            teaches: [
                "Systemische Therapie",
                "Verhaltenstherapie",
                "Tiefenpsychologisch fundierte Psychotherapie",
                "Gruppenpsychotherapie",
                "EMDR",
                "Übende und suggestive Verfahren",
                "Hypnose",
                "Schematherapie",
                "Paartherapie",
                "Psychoonkologie",
            ],
            educationalCredentialAwarded: "Fachpsychotherapeut:in für Erwachsene",
            keywords: [
                "Fachpsychotherapie Erwachsene",
                "Systemische Therapie Erwachsene",
                "Ambulante Weiterbildung",
                "LPK BW",
                "Psychotherapeut Erwachsene werden",
                "Systemica Ulm",
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const FachpsychotherapieFuerErwachsene = () => {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
        <div className="grid gap-2 bg-[#fff]">
            <HeaderCarousel cards={carouselCards} />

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

            <div id="bewerbung">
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

export default FachpsychotherapieFuerErwachsene;
