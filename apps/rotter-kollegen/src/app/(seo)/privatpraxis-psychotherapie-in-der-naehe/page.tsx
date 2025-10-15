import React from "react";
import { Metadata } from "next";
import { Banner } from "@/components/banner";
import { FooterBanner } from "@repo/ui-shadcnblocks/common";
import Content from "@/components/shared/content";
import { Heading } from "@/components/ui/typography";
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";

const pageData = {
    title: "Privatpraxis Psychotherapie in der Nähe",
    description: "Finden Sie eine Privatpraxis für Psychotherapie in Ihrer Nähe",
    imageName: "private-psychotherapie",
    imageAlt: "Privatpraxis für Psychotherapie: Professionelle psychotherapeutische Betreuung in angenehmer Atmosphäre",
    sections: [
        {
            title: "Was ist eine Privatpraxis für Psychotherapie?",
            content: [
                {
                    type: "text" as const,
                    text: "Eine Privatpraxis für Psychotherapie ist eine ambulante Einrichtung, in der approbierte Psychologische Psychotherapeut:innen psychotherapeutische Leistungen anbieten, die nicht über die gesetzliche Krankenversicherung, sondern privat oder über private Krankenversicherungen abgerechnet werden. Im Gegensatz zu kassenärztlich zugelassenen Praxen haben Privatpraxen keinen Kassensitz und sind somit nicht an die Regelungen der Kassenärztlichen Vereinigung gebunden.",
                },
                {
                    type: "text" as const,
                    text: "Dies ermöglicht eine größere Flexibilität in der Gestaltung der therapeutischen Arbeit, beispielsweise hinsichtlich der Auswahl der Therapiemethoden, der Häufigkeit der Sitzungen und der Behandlungsdauer. Patient:innen in Privatpraxen profitieren häufig von kürzeren Wartezeiten und einem breiteren Angebot an Therapieverfahren.",
                },
                {
                    type: "text" as const,
                    text: "Privatpraxen für Psychotherapie in der Nähe richten sich an Privatversicherte, Beihilfeberechtigte und Selbstzahler:innen. Für die Inanspruchnahme der Leistungen ist in der Regel keine ärztliche Überweisung erforderlich.",
                },
            ],
        },
        {
            title: "Wer kann in einer Privatpraxis für Psychotherapie behandelt werden?",
            content: [
                {
                    type: "text" as const,
                    text: "In einer Privatpraxis für Psychotherapie in der Nähe können grundsätzlich alle Menschen behandelt werden, die psychotherapeutische Unterstützung benötigen. Dies umfasst:",
                },
                {
                    type: "list" as const,
                    listItems: [
                        "Privatversicherte: Patient:innen mit einer privaten Krankenversicherung, die in der Regel die Kosten für ambulante Psychotherapie übernehmen.",
                        "Beihilfeberechtigte: Beamte und Angestellte im öffentlichen Dienst, deren Behandlungskosten anteilig durch die Beihilfe und eine private Zusatzversicherung gedeckt werden.",
                        "Selbstzahler:innen: Personen, die die Kosten der Therapie selbst tragen möchten, beispielsweise um Wartezeiten zu vermeiden oder um eine anonyme Behandlung zu gewährleisten.",
                        "Gesetzlich Versicherte im Kostenerstattungsverfahren: Unter bestimmten Voraussetzungen können auch gesetzlich Versicherte eine Behandlung in einer Privatpraxis in Anspruch nehmen, wenn sie nachweisen können, dass sie innerhalb einer angemessenen Frist keinen kassenärztlich zugelassenen Therapieplatz gefunden haben.",
                    ],
                },
            ],
        },
        {
            title: "Privatpraxis Psychotherapie in der Nähe: Welche Vorteile bietet eine Privatpraxis für Psychotherapie?",
            content: [
                {
                    type: "text" as const,
                    text: "Die Behandlung in einer Privatpraxis für Psychotherapie in der Nähe bietet zahlreiche Vorteile:",
                },
                {
                    type: "list" as const,
                    listItems: [
                        "Kürzere Wartezeiten: Im Gegensatz zu kassenärztlich zugelassenen Praxen, bei denen Wartezeiten von mehreren Monaten keine Seltenheit sind, können in Privatpraxen oft kurzfristig Termine vereinbart werden.",
                        "Flexible Therapiegestaltung: Privatpraxen sind nicht an die starren Vorgaben der Kassenärztlichen Vereinigung gebunden und können individuellere Behandlungskonzepte anbieten.",
                        "Breiteres Methodenspektrum: In Privatpraxen können auch Therapieverfahren angeboten werden, die nicht von den gesetzlichen Krankenkassen anerkannt sind, beispielsweise systemische Therapie oder Hypnotherapie.",
                        "Mehr Zeit pro Sitzung: Während kassenärztliche Praxen oft unter Zeitdruck stehen, können Privatpraxen sich mehr Zeit für ihre Patient:innen nehmen.",
                        "Diskretion: Für Selbstzahler:innen besteht die Möglichkeit, die Therapie vollständig anonym durchzuführen, ohne dass Diagnosen an Versicherungen weitergegeben werden müssen.",
                    ],
                },
            ],
        },
        {
            title: "Wie finde ich eine passende Privatpraxis für Psychotherapie?",
            content: [
                {
                    type: "text" as const,
                    text: "Die Suche nach einer geeigneten Privatpraxis für Psychotherapie in der Nähe kann über verschiedene Wege erfolgen:",
                },
                {
                    type: "list" as const,
                    listItems: [
                        "Online-Suche: Viele Privatpraxen haben eine eigene Website, auf der sie ihr Leistungsspektrum, ihre Therapiemethoden und ihre Qualifikationen vorstellen.",
                        "Empfehlungen: Empfehlungen von Ärzt:innen, Bekannten oder anderen Therapeut:innen können bei der Suche hilfreich sein.",
                        "Psychotherapeutenkammern: Die Landespsychotherapeutenkammern bieten oft Therapeutenlisten an, in denen auch Privatpraxen aufgeführt sind.",
                        "Erstgespräch: Ein unverbindliches Erstgespräch kann helfen, herauszufinden, ob die Chemie zwischen Therapeut:in und Patient:in stimmt und ob das Therapieangebot den eigenen Bedürfnissen entspricht.",
                    ],
                },
            ],
        },
        {
            title: "Kosten und Abrechnung",
            content: [
                {
                    type: "text" as const,
                    text: "Die Kosten für eine Behandlung in einer Privatpraxis für Psychotherapie in der Nähe richten sich nach der Gebührenordnung für Psychotherapeuten (GOP). Die Abrechnung erfolgt in der Regel nach dem Prinzip der Kostenerstattung:",
                },
                {
                    type: "list" as const,
                    listItems: [
                        "Privatversicherte: Die Rechnung wird direkt an die Patient:in gestellt, die diese bei ihrer privaten Krankenversicherung einreicht. Die Versicherung übernimmt in der Regel die Kosten, abhängig vom individuellen Tarif.",
                        "Beihilfeberechtigte: Die Behandlungskosten werden anteilig von der Beihilfe und der privaten Zusatzversicherung übernommen.",
                        "Selbstzahler:innen: Die Kosten müssen vollständig selbst getragen werden. Diese können jedoch unter bestimmten Voraussetzungen steuerlich geltend gemacht werden.",
                    ],
                },
            ],
        },
        {
            title: "Privatpraxis Psychotherapie in der Nähe: Rotter & Kolleg:innen in Ulm, Stuttgart und Karlsruhe",
            content: [
                {
                    type: "text" as const,
                    text: "Rotter & Kolleg:innen ist eine etablierte Privatpraxis für Psychotherapie mit Standorten in Ulm, Stuttgart und Karlsruhe. Unser Team besteht aus approbierten Psychologischen Psychotherapeut:innen mit langjähriger Erfahrung in der Behandlung psychischer Erkrankungen.",
                },
                {
                    type: "text" as const,
                    text: "Wir bieten ein breites Spektrum an Therapieverfahren an, darunter kognitive Verhaltenstherapie, systemische Therapie, Hypnotherapie und Schematherapie. Unser Angebot umfasst Einzel- und Gruppentherapie sowie Beratungs- und Therapieangebote für Paare und Familien.",
                },
                {
                    type: "text" as const,
                    text: "Für weitere Informationen oder zur Terminvereinbarung stehen wir Ihnen gerne zur Verfügung.",
                },
            ],
        },
    ],
    banner: {
        title: "Privatpraxis für Psychotherapie in Ulm, Stuttgart & Karlsruhe",
        subtitle: "Schnelle Termine ohne Wartezeit",
        description:
            "Unser erfahrenes Team aus approbierten Psychotherapeut:innen bietet Ihnen professionelle Unterstützung in einer Privatpraxis in Ihrer Nähe.",
        buttonText: "Zur Terminvereinbarung",
        buttonUrl: "/terminvereinbarung",
    },
};

const getSEOData = () => {
    const title = `${pageData.title} | Schnelle Termine`;
    const description =
        "Finden Sie eine Privatpraxis für Psychotherapie in Ihrer Nähe. Kürzere Wartezeiten, flexible Therapiegestaltung und umfassendes Leistungsspektrum in Ulm, Stuttgart und Karlsruhe.";
    const canonical = `${seoConfig.siteUrl}/privatpraxis-psychotherapie-in-der-naehe`;

    return createSEO({
        title,
        description,
        canonical,
        openGraph: {
            title,
            description,
            type: "website",
            url: canonical,
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
        },
        structuredData: [
            {
                "@context": "https://schema.org",
                "@type": "MedicalBusiness",
                "@id": `${canonical}#medicalbusiness`,
                name: "Rotter & Kolleg:innen - Privatpraxis für Psychotherapie",
                description: description,
                url: canonical,
                telephone: seoConfig.businessInfo.telephone,
                email: "kontakt@rotter-kollegen.de",
                areaServed: [
                    {
                        "@type": "City",
                        name: "Ulm",
                    },
                    {
                        "@type": "City",
                        name: "Stuttgart",
                    },
                    {
                        "@type": "City",
                        name: "Karlsruhe",
                    },
                ],
                medicalSpecialty: ["Psychotherapy", "Clinical Psychology"],
                serviceType: "Privatpraxis für Psychotherapie",
            },
            {
                "@context": "https://schema.org",
                "@type": "WebPage",
                "@id": `${canonical}#webpage`,
                url: canonical,
                name: title,
                description: description,
                isPartOf: {
                    "@type": "WebSite",
                    url: seoConfig.siteUrl,
                    name: seoConfig.businessInfo.name,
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
                        name: pageData.title,
                        item: canonical,
                    },
                ],
            },
        ],
    });
};

const seoData = getSEOData();
export const metadata = seoData.metadata;

export default function PrivatpraxisPsychotherapieInDerNaehePage() {
    const midpoint = Math.ceil(pageData.sections.length / 2);
    const firstHalf = pageData.sections.slice(0, midpoint);
    const secondHalf = pageData.sections.slice(midpoint);

    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
            <div className="relative">
                <div className={"grid w-full space-y-20 overflow-x-hidden md:space-y-32 md:px-24"}>
                    <div className="grid grid-cols-1 overflow-x-hidden lg:grid-cols-3 lg:gap-0">
                        <div className="space-y-8 lg:col-span-2 lg:pr-8">
                            <Heading level="h1" className="mb-4 text-left">
                                {pageData.title}
                            </Heading>

                            <div className={"space-y-10"}>
                                {firstHalf.map((section, idx) => (
                                    <Content key={idx} title={section.title} content={section.content} />
                                ))}
                            </div>
                        </div>
                        <div className="lg:col-span-1 lg:mt-0">
                            <div className="relative hidden h-[24rem] w-full lg:block lg:h-[28rem]">
                                <picture>
                                    <source srcSet={`/pages/${pageData.imageName}.avif`} type="image/avif" />
                                    <source srcSet={`/pages/${pageData.imageName}.webp`} type="image/webp" />
                                    <img
                                        src={`/pages/${pageData.imageName}.webp`}
                                        alt={pageData.imageAlt}
                                        className="h-full w-full object-cover"
                                        loading="lazy"
                                    />
                                </picture>
                            </div>
                        </div>
                    </div>

                    {pageData.banner && (
                        <Banner
                            title={pageData.banner.title}
                            subtitle={pageData.banner.subtitle}
                            description={pageData.banner.description}
                            buttonText={pageData.banner.buttonText}
                            buttonUrl={pageData.banner.buttonUrl}
                            isGermany={true}
                        />
                    )}

                    {secondHalf.length > 0 && (
                        <div className={"space-y-10"}>
                            {secondHalf.map((section, idx) => (
                                <Content key={idx + firstHalf.length} title={section.title} content={section.content} />
                            ))}
                        </div>
                    )}
                </div>

                <div className="-mb-32 mt-32 md:-mb-40 md:mt-56">
                    <FooterBanner
                        title="Für einen Termin nutzen Sie unsere digitale Terminvereinbarung oder rufen Sie uns an."
                        boosterKeywords={["Terminvereinbarung", "rufen"]}
                    />
                </div>
            </div>
        </>
    );
}
