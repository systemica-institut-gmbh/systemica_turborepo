import { Metadata } from "next";
import { createMetadata } from "@rrfo/seo/nextjs";
import { seoConfig } from "@/config/seo";

import MainSection from "@/components/custom/MainSection";
import { gridSectionsData, heroSection } from "./data";
import SectionComponentSwitch from "@/components/custom/SectionComponentSwitch";
import Patientinnenportal from "@/app/veranstaltungen/page";

export const fachpsychotherapeutischeEinzelseminareMetadata: Metadata = createMetadata({
    title: "Fachpsychotherapeutische Einzelseminare - Externe Teilnehmer | Systemica Institut",
    description:
        "Theorie und Selbsterfahrung für externe Teilnehmer:innen anderer und kooperierender Weiterbildungsstätten. Systemisch-integrative Seminare bei Systemica.",
    canonical: `${seoConfig.siteUrl}/fachpsychotherapeutische-einzelseminare`,
    openGraph: {
        title: "Fachpsychotherapeutische Einzelseminare - Externe Teilnehmer",
        description:
            "Theorie und Selbsterfahrung für externe Teilnehmer:innen anderer und kooperierender Weiterbildungsstätten. Praxisnahe und theoretisch fundierte Curricula.",
        type: "website",
        url: `${seoConfig.siteUrl}/fachpsychotherapeutische-einzelseminare`,
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "EducationalEvent",
            "@id": `${seoConfig.siteUrl}/fachpsychotherapeutische-einzelseminare#event`,
            name: "Fachpsychotherapeutische Einzelseminare",
            description:
                "Theorie und Selbsterfahrung für externe Teilnehmer:innen anderer und kooperierender Weiterbildungsstätten",
            organizer: {
                "@type": "EducationalOrganization",
                "@id": `${seoConfig.siteUrl}#organization`,
            },
            educationalLevel: "Professional Development",
            teaches: ["Systemische Therapie", "Psychotherapie Theorie", "Selbsterfahrung"],
        },
    ],
});

const FachpsychotherapeutischeEinzelseminare = () => {
    return (
        <div className="bg-[#fff]">
            <MainSection section={heroSection} index={0} hasCta={false} customClasses="py-10 md:pb-16 md:pt-10" />

            <SectionComponentSwitch gridSectionsData={gridSectionsData} />

            <div className="-mt-10 md:-mt-20">
                <Patientinnenportal />
            </div>
        </div>
    );
};

export default FachpsychotherapeutischeEinzelseminare;
