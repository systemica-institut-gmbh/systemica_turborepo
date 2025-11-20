
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";

import { blueSectionData, gridSectionsData, heroSection, sectionCardData } from "./data";
import MainSection from "@/components/custom/MainSection";
import SectionComponentSwitch from "@/components/custom/SectionComponentSwitch";
import MainBlueSection from "@/components/custom/MainBlueSection";
import CustomFormAndCard from "@/components/custom/CustomFormAndCard";
import { submissionEmailMap } from "@/utils/lib";

const seoData = createSEO({
    title: "Kooperation bei externer Weiterbildungsstätte - Systemica Institut",
    description:
        "Kooperation mit Systemica als koordinierendes Weiterbildungsinstitut. Alle Bestandteile der fachpsychotherapeutischen Weiterbildung aus einer Hand.",
    canonical: `${seoConfig.siteUrl}/kooperation-bei-externer-weiterbildungsstaette`,
    openGraph: {
        title: "Kooperation bei externer Weiterbildungsstätte",
        description:
            "Systemica bietet anderen Weiterbildungsstätten Kooperation im Rahmen der theoretischen Weiterbildung, der Selbsterfahrung und der Supervision an.",
        type: "website",
        url: `${seoConfig.siteUrl}/kooperation-bei-externer-weiterbildungsstaette`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/photos/green-brown-note.png`,
                width: 800,
                height: 600,
                alt: "Kooperation Weiterbildung",
            },
        ],
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${seoConfig.siteUrl}/kooperation-bei-externer-weiterbildungsstaette#service`,
            name: "Kooperation für Fachpsychotherapie Weiterbildung",
            description:
                "Weiterbildungsstättenübergreifende Kooperation zur Erbringung aller Weiterbildungsbestandteile für die fachpsychotherapeutische Weiterbildung",
            provider: {
                "@type": "EducationalOrganization",
                "@id": `${seoConfig.siteUrl}#organization`,
            },
            serviceType: ["Theoretische Weiterbildung", "Selbsterfahrung", "Supervision", "Weiterbildungskoordination"],
            areaServed: {
                "@type": "Country",
                name: "Deutschland",
            },
            audience: {
                "@type": "Audience",
                audienceType: ["Weiterbildungsstätten", "Externe Psychotherapeut:innen"],
            },
            keywords: [
                "Weiterbildungskooperation",
                "Externe Weiterbildungsstätte",
                "Theorie Selbsterfahrung Supervision",
                "MWBO-P Kooperation",
                "Weiterbildungsverbund",
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const KooperationBeiExternerWeiterbildungsstaette = () => {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
        <div className="bg-[#fff]">
            <div>
                <MainSection
                    section={heroSection}
                    wide={3}
                    index={0}
                    hasCta
                    ctaType={3}
                    customClasses="pb-10 md:pb-20 md:pt-0"
                />
            </div>

            <SectionComponentSwitch gridSectionsData={gridSectionsData} />

            <MainBlueSection section={blueSectionData} imageClasses="md:-mt-[20%]" />

            <div className="bg-[#f8f9fa] pt-10 md:hidden"></div>
            <CustomFormAndCard
                heading="Wir freuen uns auf Ihre Kontaktaufnahme"
                text=""
                card={sectionCardData}
                submissionEmail={submissionEmailMap.fachpsychotherapie}
            />
        </div>
        </>
    );
};

export default KooperationBeiExternerWeiterbildungsstaette;
