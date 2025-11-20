import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
import Image from "next/image";

import MainSection from "@/components/custom/MainSection";
import HeaderCarousel from "@/components/header/carousel/HeaderCarousel";
import { checkedGridsData, heroSection } from "./data";

import checkMarkIcon from "@/public/images/icons/green-check.svg";
import CustomFormAndCard from "@/components/custom/CustomFormAndCard";
import { formInputGroups, sectionCardData } from "../formData";
import { submissionEmailMap } from "@/utils/lib";

const seoData = createSEO({
    title: "Bewerbung für Psychotherapie Ausbildung - Systemica Institut",
    description:
        "Bewerben Sie sich ganzjährig für die systemisch-integrative Approbationsausbildung am Systemica Institut. Faire Vergütung, kleine Ausbildungsgruppen und PiA-orientierte Kosten. Jetzt bewerben!",
    canonical: `${seoConfig.siteUrl}/bewerbung`,
    openGraph: {
        title: "Bewerbung für Psychotherapie Ausbildung - Systemica Institut",
        description:
            "Bewerben Sie sich ganzjährig für die systemisch-integrative Approbationsausbildung am Systemica Institut. Faire Vergütung, kleine Ausbildungsgruppen und PiA-orientierte Kosten.",
        type: "website",
        url: `${seoConfig.siteUrl}/bewerbung`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/people/systemica-trio.png`,
                width: 800,
                height: 600,
                alt: "Bewerbung für Psychotherapie Ausbildung am Systemica Institut",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Bewerbung für Psychotherapie Ausbildung - Systemica Institut",
        description:
            "Bewerben Sie sich ganzjährig für die systemisch-integrative Approbationsausbildung am Systemica Institut.",
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "AdmissionProcess",
            "@id": `${seoConfig.siteUrl}/bewerbung#admission`,
            name: "Bewerbung Approbationsausbildung Systemica Institut",
            description:
                "Bewerbungsverfahren für die systemisch-integrative Approbationsausbildung in Psychologischer Psychotherapie und Kinder- und Jugendlichenpsychotherapie",
            provider: {
                "@type": "EducationalOrganization",
                name: seoConfig.businessInfo.name,
                url: seoConfig.siteUrl,
                telephone: seoConfig.businessInfo.telephone,
                email: seoConfig.businessInfo.email,
                address: {
                    "@type": "PostalAddress",
                    streetAddress: seoConfig.businessInfo.locations[0].streetAddress,
                    addressLocality: seoConfig.businessInfo.locations[0].city,
                    postalCode: seoConfig.businessInfo.locations[0].postalCode,
                    addressCountry: seoConfig.businessInfo.locations[0].country,
                },
            },
            applicationDeadline: "Ganzjährig möglich",
            applicationMethod: "Online-Bewerbung und persönliches Auswahlgespräch",
            applicationRequirement: [
                "Tabellarischer Lebenslauf",
                "Diplom- oder Masterzeugnis oder aktuelle Leistungsübersicht",
                "Motivationsschreiben (optional)",
                "Abgeschlossenes Psychologiestudium",
                "Approbationsberechtigung",
            ],
            admissionProcess: [
                {
                    "@type": "Action",
                    name: "Einreichung der Bewerbungsunterlagen",
                    description: "Online-Bewerbung mit erforderlichen Dokumenten",
                },
                {
                    "@type": "Action",
                    name: "Prüfung der Unterlagen",
                    description: "Positive Prüfung der eingereichten Bewerbungsunterlagen",
                },
                {
                    "@type": "Action",
                    name: "Auswahlgespräch",
                    description: "Kostenloses persönliches Auswahlgespräch",
                },
            ],
            offers: [
                "Systemisch-integrative Theorie und Praxis",
                "Zusatzqualifikationen: PMR, AT, Hypnose, EMDR, Gruppenpsychotherapie",
                "Kleine Ausbildungsgruppen",
                "Faire Vergütung der Ambulanzstunden",
                "Transparente, PiA-orientierte Kosten",
                "Schnelle Hilfe und Unterstützung",
                "Wohnortnahe Ausbildung mit Lehrpraxen",
                "Kooperationen mit Kliniken",
                "Jährliches Weiterbildungsbudget",
            ],
        },
        {
            "@context": "https://schema.org",
            "@type": "Course",
            "@id": `${seoConfig.siteUrl}/bewerbung#course-admission`,
            name: "Approbationsausbildung Systemische Psychotherapie",
            description:
                "Systemisch-integrative Ausbildung mit PiA-fairen Bedingungen und umfassenden Zusatzqualifikationen",
            provider: {
                "@type": "EducationalOrganization",
                name: seoConfig.businessInfo.name,
                url: seoConfig.siteUrl,
            },
            courseMode: "blended",
            educationalLevel: "Professional Development",
            timeRequired: "P4Y",
            inLanguage: "de-DE",
            availableLanguage: "German",
            coursePrerequisites: [
                "Abgeschlossenes Psychologiestudium (Diplom oder Master)",
                "Approbationsberechtigung nach dem Psychotherapeutengesetz",
                "Erfolgreiche Bewerbung und Auswahlgespräch",
            ],
            educationalCredentialAwarded: "Approbation als Psychotherapeut/in",
            teaches: [
                "Systemische Psychotherapie",
                "Progressive Muskelrelaxation (PMR)",
                "Autogenes Training (AT)",
                "Hypnose",
                "EMDR",
                "Gruppenpsychotherapie",
                "Psychologische Psychotherapie",
                "Kinder- und Jugendlichenpsychotherapie",
            ],
            courseWorkload: "Vollzeit oder Teilzeit",
            isAccessibleForFree: false,
            financialAid: [
                "Faire Vergütung der Ambulanzstunden",
                "Jährliches Weiterbildungsbudget",
                "Transparente Kostenstruktur",
            ],
        },
        {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
                {
                    "@type": "ListItem",
                    position: 1,
                    name: "Home",
                    item: seoConfig.siteUrl,
                },
                {
                    "@type": "ListItem",
                    position: 2,
                    name: "Approbation",
                    item: `${seoConfig.siteUrl}/approbation`,
                },
                {
                    "@type": "ListItem",
                    position: 3,
                    name: "Bewerbung",
                    item: `${seoConfig.siteUrl}/bewerbung`,
                },
            ],
        },
        {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
                {
                    "@type": "Question",
                    name: "Wann kann ich mich bewerben?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Eine Bewerbung ist ganzjährig möglich. Nach der positiven Prüfung Ihrer Unterlagen laden wir Sie in der Regel zeitnah zu einem kostenlosen Auswahlgespräch ein.",
                    },
                },
                {
                    "@type": "Question",
                    name: "Welche Unterlagen benötige ich für die Bewerbung?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Für Ihre Bewerbung senden Sie uns bitte Ihren tabellarischen Lebenslauf und Ihr Diplom- oder Masterzeugnis, beziehungsweise eine aktuelle Leistungsübersicht zu. Ein Motivationsschreiben ist optional.",
                    },
                },
                {
                    "@type": "Question",
                    name: "Welche Zusatzqualifikationen sind im Curriculum enthalten?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Das Curriculum umfasst PMR (Progressive Muskelrelaxation), AT (Autogenes Training), Hypnose, EMDR und Gruppenpsychotherapie.",
                    },
                },
                {
                    "@type": "Question",
                    name: "Wie wird die Ausbildung vergütet?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Wir bieten eine faire Vergütung Ihrer Ambulanzstunden sowie transparente, PiA-orientierte Kosten und ein jährliches Weiterbildungsbudget.",
                    },
                },
            ],
        },
        {
            "@context": "https://schema.org",
            "@type": "EducationalOrganization",
            "@id": `${seoConfig.siteUrl}#organization`,
            name: seoConfig.businessInfo.name,
            alternateName: "Systemica Institut",
            url: seoConfig.siteUrl,
            telephone: seoConfig.businessInfo.telephone,
            email: seoConfig.businessInfo.email,
            address: {
                "@type": "PostalAddress",
                streetAddress: seoConfig.businessInfo.locations[0].streetAddress,
                addressLocality: seoConfig.businessInfo.locations[0].city,
                postalCode: seoConfig.businessInfo.locations[0].postalCode,
                addressRegion: seoConfig.businessInfo.locations[0].region,
                addressCountry: seoConfig.businessInfo.locations[0].country,
            },
            foundingDate: seoConfig.businessInfo.foundingDate,
            founder: {
                "@type": "Person",
                name: seoConfig.businessInfo.founder,
            },
            hasCredential: [
                {
                    "@type": "EducationalOccupationalCredential",
                    credentialCategory: "Approbation",
                    educationalLevel: "Postgraduate",
                    recognizedBy: {
                        "@type": "Organization",
                        name: "Landespsychotherapeutenkammer Baden-Württemberg",
                    },
                },
            ],
            serviceArea: {
                "@type": "Country",
                name: "Deutschland",
            },
            educationalCredentialAwarded: [
                "Approbation als Psychologischer Psychotherapeut",
                "Approbation als Kinder- und Jugendlichenpsychotherapeut",
                "Zusatzqualifikation EMDR",
                "Zusatzqualifikation Hypnose",
                "Zusatzqualifikation Gruppenpsychotherapie",
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const Bewerbung = () => {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
            <div className="grid gap-2 bg-[#fff]">
            <HeaderCarousel />

            <MainSection
                section={heroSection}
                wide={2}
                index={0}
                ctaType={4}
                ctaTransition={false}
                customClasses="pb-10 md:pb-16"
            />

            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 px-4 py-10 md:grid-cols-3 md:gap-y-8 md:px-8 md:py-16 lg:gap-y-14 lg:py-32">
                {checkedGridsData.map((item, index) => (
                    <div key={index}>
                        <div className="mb-3 w-6">
                            <Image src={checkMarkIcon} alt="green chekc mark" />
                        </div>

                        <div className="md:text-lg">
                            <h5 className="mb-2 font-bold text-[#363f4a]">{item.title}</h5>
                            <p>{item.content}</p>
                        </div>
                    </div>
                ))}
            </div>

            <CustomFormAndCard
                heading="Psychotherapie gemeinsam gestalten"
                text="Für Ihre Bewerbung senden Sie uns bitte Ihren tabellarischen Lebenslauf und Ihr Diplom- oder Masterzeugnis, beziehungsweise eine aktuelle Leistungsübersicht zu. Ein Motivationsschreiben ist optional."
                inputs={formInputGroups}
                card={sectionCardData}
                submissionEmail={submissionEmailMap.approbation}
            />
            </div>
        </>
    );
};

export default Bewerbung;
