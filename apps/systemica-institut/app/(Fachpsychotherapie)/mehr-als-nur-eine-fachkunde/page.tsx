
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";

import HeaderCarousel from "@/components/header/carousel/HeaderCarousel";
import { carouselCards, gridSectionsData, heroSection } from "./data";
import MainSection from "@/components/custom/MainSection";
import SectionComponentSwitch from "@/components/custom/SectionComponentSwitch";

const seoData = createSEO({
    title: "Mehr als nur eine Fachkunde - Verklammerte Weiterbildung | Systemica Institut",
    description:
        "Verklammerte fachpsychotherapeutische Weiterbildung in mehr als nur einem Richtlinienverfahren. Systemisch-integrative Ausrichtung bei Systemica.",
    canonical: `${seoConfig.siteUrl}/mehr-als-nur-eine-fachkunde`,
    openGraph: {
        title: "Mehr als nur eine Fachkunde - Verklammerte Weiterbildung",
        description:
            "Unser systemisch-integratives Aus-, Fort- und Weiterbildungsangebot gibt Einblicke in andere psychotherapeutische Verfahren und ordnet diese in den systemischen Kontext ein.",
        type: "website",
        url: `${seoConfig.siteUrl}/mehr-als-nur-eine-fachkunde`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/photos/scale-head-wood.png`,
                width: 800,
                height: 600,
                alt: "Mehr als nur eine Fachkunde",
            },
        ],
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "EducationalEvent",
            "@id": `${seoConfig.siteUrl}/mehr-als-nur-eine-fachkunde#event`,
            name: "Verklammerte Fachpsychotherapeutische Weiterbildung",
            description:
                "Systemisch-integrative Weiterbildung mit Einblicken in verschiedene psychotherapeutische Verfahren",
            organizer: {
                "@type": "EducationalOrganization",
                "@id": `${seoConfig.siteUrl}#organization`,
            },
            teaches: [
                "Systemische Therapie",
                "Tiefenpsychologisch fundierte Psychotherapie",
                "Verhaltenstherapie",
                "Integrative Psychotherapie",
            ],
            keywords: [
                "Mehrere Fachkunden",
                "Systemisch-integrativ",
                "Richtlinienverfahren",
                "Psychotherapie Verfahren",
                "Verklammerte Weiterbildung",
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const MehrAlsNurEineFachkunde = () => {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
        <div className="bg-[#fff]">
            <HeaderCarousel cards={carouselCards} />

            <div>
                <MainSection
                    section={heroSection}
                    wide={2}
                    index={0}
                    hasCta
                    ctaType={3}
                    ctaTransition={false}
                    customClasses="mb-0 [&_.image-div]:-mt-[4rem] md:[&_.image-div]:-mt-[5rem] lg:[&_.image-div]:-mt-[7rem]"
                />
            </div>

            <SectionComponentSwitch gridSectionsData={gridSectionsData} />
        </div>
        </>
    );
};

export default MehrAlsNurEineFachkunde;
