import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";

import MainSection from "@/components/custom/MainSection";
import HeaderCarousel from "@/components/header/carousel/HeaderCarousel";
import { gridSectionsData, heroSection } from "./data";
import SectionComponentSwitch from "@/components/custom/SectionComponentSwitch";
import CustomFormAndCard from "@/components/custom/CustomFormAndCard";
import { formInputGroups, sectionCardData } from "../formData";
import { submissionEmailMap } from "@/utils/lib";

const seoData = createSEO({
    title: "Psychologische Psychotherapie Ausbildung - Systemica Institut",
    description:
        "Systemisch-integrative Ausbildung in Psychologischer Psychotherapie am Systemica Institut. Approbation in 3-5 Jahren in Ulm, Stuttgart oder Karlsruhe. Zusatzqualifikationen inklusive.",
    canonical: `${seoConfig.siteUrl}/psychologische-psychotherapie`,
    openGraph: {
        title: "Psychologische Psychotherapie Ausbildung - Systemica Institut",
        description:
            "Systemisch-integrative Ausbildung in Psychologischer Psychotherapie am Systemica Institut. Approbation in 3-5 Jahren in Ulm, Stuttgart oder Karlsruhe.",
        type: "website",
        url: `${seoConfig.siteUrl}/psychologische-psychotherapie`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/photos/duo-robot-dice-discussion.png`,
                width: 800,
                height: 600,
                alt: "Psychologische Psychotherapie Ausbildung am Systemica Institut",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Psychologische Psychotherapie Ausbildung - Systemica Institut",
        description: "Systemisch-integrative Ausbildung in Psychologischer Psychotherapie am Systemica Institut.",
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Course",
            "@id": `${seoConfig.siteUrl}/psychologische-psychotherapie#course`,
            name: "Psychologische Psychotherapie Ausbildung",
            description:
                "Systemisch-integrative Ausbildung in Psychologischer Psychotherapie mit Approbation und kassenärztlich relevanter Fachkunde in Systemischer Therapie",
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
            courseMode: "blended",
            educationalLevel: "Professional Development",
            timeRequired: ["P3Y", "P5Y"],
            duration: ["3 Jahre Vollzeit", "5 Jahre Teilzeit"],
            inLanguage: "de-DE",
            availableLanguage: "German",
            teaches: [
                "Systemische Psychotherapie",
                "Systemtheorie",
                "Ressourcen- und lösungsorientierte Therapie",
                "Übende und suggestive Verfahren",
                "Hypnose",
                "EMDR",
                "Gruppenpsychotherapie",
                "Systemische Denk- und Handlungsweise",
                "Behandlung von Erwachsenen, Kindern und Jugendlichen",
            ],
            coursePrerequisites: [
                "Diplom oder Masterabschluss in Psychologie",
                "Masterabschluss mit 120 ECTS-Punkten",
                "Fach Klinische Psychologie im Studium",
            ],
            educationalCredentialAwarded: "Approbation als Psychologische/r Psychotherapeut/in",
            isAccessibleForFree: false,
            totalTime: "4200 Stunden",
            courseWorkload: "Vollzeit oder Teilzeit",
            locationCreated: [
                {
                    "@type": "Place",
                    name: "Systemica Institut Ulm",
                    address: {
                        "@type": "PostalAddress",
                        addressLocality: "Ulm",
                        addressCountry: "DE",
                    },
                },
                {
                    "@type": "Place",
                    name: "Systemica Institut Stuttgart",
                    address: {
                        "@type": "PostalAddress",
                        addressLocality: "Stuttgart",
                        addressCountry: "DE",
                    },
                },
                {
                    "@type": "Place",
                    name: "Systemica Institut Karlsruhe",
                    address: {
                        "@type": "PostalAddress",
                        addressLocality: "Karlsruhe",
                        addressCountry: "DE",
                    },
                },
            ],
            hasCourseInstance: [
                {
                    "@type": "CourseInstance",
                    courseMode: ["onsite", "blended"],
                    courseSchedule: {
                        "@type": "Schedule",
                        startTime: "Oktober",
                        repeatFrequency: "P1Y",
                    },
                    courseWorkload: ["Vollzeit", "Teilzeit"],
                    startDate: "2025-10-01",
                    location: [
                        {
                            "@type": "Place",
                            name: "Systemica Institut Ulm",
                            address: {
                                "@type": "PostalAddress",
                                streetAddress: seoConfig.businessInfo.locations[0].streetAddress,
                                addressLocality: seoConfig.businessInfo.locations[0].city,
                                postalCode: seoConfig.businessInfo.locations[0].postalCode,
                                addressCountry: seoConfig.businessInfo.locations[0].country,
                            },
                        },
                    ],
                },
            ],
            syllabusSections: [
                {
                    "@type": "Syllabus",
                    name: "Praktische Tätigkeit I und II",
                    description: "Tätigkeit in kooperierenden psychiatrischen und psychosomatischen Kliniken",
                },
                {
                    "@type": "Syllabus",
                    name: "Theoretische Ausbildung",
                    description: "Wochenendseminare zu Systemtheorie und systemischer Psychotherapie",
                },
                {
                    "@type": "Syllabus",
                    name: "Selbsterfahrung",
                    description: "Dreitägige Seminare zur Entwicklung der systemischen Haltung",
                },
                {
                    "@type": "Syllabus",
                    name: "Praktische Ausbildung",
                    description: "Ambulante Behandlung unter Supervision",
                },
                {
                    "@type": "Syllabus",
                    name: "Supervision",
                    description: "Begleitung durch erfahrene Supervisor:innen",
                },
                {
                    "@type": "Syllabus",
                    name: "Freie Spitze",
                    description: "Wahlpflichtbereich mit verschiedenen Möglichkeiten",
                },
            ],
            offers: {
                "@type": "Offer",
                price: "12720",
                priceCurrency: "EUR",
                priceValidUntil: "2025-12-31",
                description: "Kosten für Theoretische Ausbildung und Selbsterfahrung",
                availability: "https://schema.org/InStock",
                additionalProperty: [
                    {
                        "@type": "PropertyValue",
                        name: "Supervision",
                        value: "100-120€ pro Einheit",
                    },
                    {
                        "@type": "PropertyValue",
                        name: "Vergütung Therapiestunden",
                        value: "45-50€ pro Therapiestunde",
                    },
                ],
            },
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
                    name: "Psychologische Psychotherapie",
                    item: `${seoConfig.siteUrl}/psychologische-psychotherapie`,
                },
            ],
        },
        {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
                {
                    "@type": "Question",
                    name: "Was für einen Studienabschluss benötige ich für die Ausbildung in Psychologischer Psychotherapie?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "In der Regel benötigen Sie einen Studienabschluss in Psychologie, in welchem auch die klinische Psychologie geprüft wurde. Mittlerweile gibt es jedoch zahlreiche Besonderheiten und Ausnahmeregelungen.",
                    },
                },
                {
                    "@type": "Question",
                    name: "Kann ich die praktische Ausbildung in einer Lehrpraxis absolvieren?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Prinzipiell sind wir einer Erbringung der praktischen Ausbildung in Lehrpraxen aufgeschlossen. Wir können die externe Erbringung jedoch nicht garantieren, sondern müssen das immer separat über das Landesprüfungsamt und die jeweilige örtliche Kassenärztliche Vereinigung beantragen.",
                    },
                },
                {
                    "@type": "Question",
                    name: "Haben Sie auch Kooperationspartner für die praktische Tätigkeit?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Wir kooperieren mit einer Vielzahl von Kliniken und anderen stationär äquivalenten Einrichtungen.",
                    },
                },
                {
                    "@type": "Question",
                    name: "Würden Sie auch mit meiner Klinik kooperieren?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Wir kooperieren mit jeder Einrichtung und Klinik, die die gesetzlichen Voraussetzungen für die Erbringung der praktischen Tätigkeit erfüllt.",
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
            hasCredential: [
                {
                    "@type": "EducationalOccupationalCredential",
                    credentialCategory: "Approbation Psychologische Psychotherapie",
                    educationalLevel: "Postgraduate",
                    recognizedBy: {
                        "@type": "Organization",
                        name: "Regierungspräsidium Stuttgart",
                    },
                },
            ],
            foundingDate: seoConfig.businessInfo.foundingDate,
            founder: {
                "@type": "Person",
                name: seoConfig.businessInfo.founder,
            },
            educationalCredentialAwarded: [
                "Approbation als Psychologische/r Psychotherapeut/in",
                "Kassenärztlich relevante Fachkunde in Systemischer Therapie",
                "Zusatzqualifikation Hypnose",
                "Zusatzqualifikation EMDR",
                "Zusatzqualifikation Gruppenpsychotherapie",
                "Zusatzqualifikation übende und suggestive Verfahren",
                "Zusatzqualifikation systemische Behandlung von Kindern und Jugendlichen",
            ],
            department: [
                {
                    "@type": "Organization",
                    name: "Psychologische Psychotherapie",
                    parentOrganization: seoConfig.businessInfo.name,
                    description:
                        "Systemisch-integrative Ausbildung für die Arbeit mit Erwachsenen, Kindern und Jugendlichen",
                },
            ],
        },
        {
            "@context": "https://schema.org",
            "@type": "Examination",
            "@id": `${seoConfig.siteUrl}/psychologische-psychotherapie#examination`,
            name: "Staatliche Prüfung Psychologische Psychotherapie",
            description: "Staatliche mündliche und schriftliche Prüfung zur Approbation",
            examType: "State Examination",
            duration: "PT120M",
            assessmentMethod: [
                {
                    "@type": "Assessment",
                    name: "Schriftliche Prüfung",
                    description:
                        "120 Minuten über Grundkenntnisse in allen wissenschaftlich anerkannten Verfahren der Psychotherapie",
                },
                {
                    "@type": "Assessment",
                    name: "Mündliche Einzelprüfung",
                    description: "Anhand von zwei dokumentierten Prüfungsfällen",
                },
                {
                    "@type": "Assessment",
                    name: "Mündliche Gruppenprüfung",
                    description: "Nachweis der Kenntnisse zur eigenständigen psychotherapeutischen Tätigkeit",
                },
            ],
            recognizedBy: {
                "@type": "Organization",
                name: "Regierungspräsidium Stuttgart",
            },
        },
    ],
});

export const metadata = seoData.metadata;

const PsychologischePsychotherapie = () => {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
            <div className="grid gap-2 bg-[#fff]">
            <HeaderCarousel />

            <div>
                <MainSection
                    section={heroSection}
                    wide={2}
                    index={0}
                    hasCta
                    ctaTransition={false}
                    customClasses="mb-0 md:pb-10"
                />
            </div>

            <SectionComponentSwitch gridSectionsData={gridSectionsData} />

            <div id="bewerbung">
                <CustomFormAndCard
                    inputs={formInputGroups}
                    card={sectionCardData}
                    submissionEmail={submissionEmailMap.approbation}
                />
            </div>
            </div>
        </>
    );
};

export default PsychologischePsychotherapie;
