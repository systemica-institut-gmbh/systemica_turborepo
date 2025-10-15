import React from "react";
import { Metadata } from "next";
import { Banner } from "@/components/banner";
import { FooterBanner } from "@repo/ui-shadcnblocks/common";
import Content from "@/components/shared/content";
import { Heading } from "@/components/ui/typography";
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";

const pageData = {
    title: "Psychotherapie Stuttgart freie Plätze",
    description: "Freie Therapieplätze für Psychotherapie in Stuttgart",
    imageName: "freie-therapieplaetze-stuttgart",
    imageAlt: "Freie Therapieplätze in Stuttgart",
    sections: [
        {
            title: "Warum sind freie Therapieplätze so wichtig?",
            content: [
                {
                    type: "text" as const,
                    text: "Der Zugang zu psychotherapeutischer Versorgung ist ein zentraler Bestandteil der Gesundheitsversorgung. Psychische Erkrankungen wie Depressionen, Angststörungen oder Traumafolgestörungen können das Leben erheblich beeinträchtigen und erfordern oft eine zeitnahe professionelle Behandlung. Lange Wartezeiten auf einen Therapieplatz können die Symptomatik verschlimmern und den Leidensdruck erhöhen.",
                },
                {
                    type: "text" as const,
                    text: "In vielen Regionen Deutschlands, auch in Stuttgart, ist die Nachfrage nach kassenärztlich zugelassenen Therapieplätzen jedoch deutlich höher als das Angebot. Dies führt zu Wartezeiten von mehreren Monaten, in denen Betroffene oft ohne ausreichende Unterstützung bleiben. Freie Therapieplätze in Privatpraxen bieten hier eine wichtige Alternative, da sie in der Regel deutlich kürzere Wartezeiten ermöglichen.",
                },
            ],
        },
        {
            title: "Kassenärztlich zugelassene vs. private Therapieplätze",
            content: [
                {
                    type: "text" as const,
                    text: "In Deutschland gibt es zwei Hauptarten von Therapieplätzen: kassenärztlich zugelassene Plätze und private Therapieplätze.",
                },
                {
                    type: "text" as const,
                    text: "Kassenärztlich zugelassene Therapieplätze werden von Psychotherapeut:innen angeboten, die über einen Kassensitz verfügen und direkt mit den gesetzlichen Krankenkassen abrechnen. Diese Plätze sind jedoch oft rar und mit langen Wartezeiten verbunden.",
                },
                {
                    type: "text" as const,
                    text: "Private Therapieplätze in Stuttgart hingegen werden von Psychotherapeut:innen ohne Kassensitz angeboten. Die Kosten werden in der Regel von privaten Krankenversicherungen, Beihilfestellen oder durch Selbstzahler:innen getragen. Ein großer Vorteil privater Therapieplätze ist die meist deutlich kürzere Wartezeit sowie die größere Flexibilität bei der Wahl der Therapiemethode.",
                },
            ],
        },
        {
            title: "Wie finde ich freie Therapieplätze in Stuttgart?",
            content: [
                {
                    type: "text" as const,
                    text: "Die Suche nach freien Therapieplätzen in Stuttgart kann über verschiedene Wege erfolgen:",
                },
                {
                    type: "list" as const,
                    listItems: [
                        "Psychotherapeutenkammer: Die Landespsychotherapeutenkammer Baden-Württemberg bietet eine Therapeutensuche an, in der auch freie Plätze vermerkt sein können.",
                        "Terminservicestelle: Die Terminservicestelle der Kassenärztlichen Vereinigung vermittelt innerhalb von vier Wochen einen Ersttermin bei einem Psychotherapeuten oder einer Psychotherapeutin.",
                        "Online-Portale: Es gibt verschiedene Online-Plattformen, auf denen Therapeut:innen ihre freien Plätze anbieten.",
                        "Direktanfrage bei Praxen: Eine direkte Anfrage bei Psychotherapiepraxen in Stuttgart kann ebenfalls hilfreich sein, insbesondere bei Privatpraxen, die oft kürzere Wartezeiten haben.",
                    ],
                },
            ],
        },
        {
            title: "Vorteile privater Psychotherapie",
            content: [
                {
                    type: "text" as const,
                    text: "Private Psychotherapie bietet zahlreiche Vorteile, insbesondere für Menschen, die auf der Suche nach freien Therapieplätzen in Stuttgart sind:",
                },
                {
                    type: "list" as const,
                    listItems: [
                        "Kürzere Wartezeiten: In Privatpraxen sind oft kurzfristig Termine verfügbar, sodass die Behandlung zeitnah beginnen kann.",
                        "Flexible Therapiegestaltung: Privatpraxen sind nicht an die starren Vorgaben der Kassenärztlichen Vereinigung gebunden und können individuellere Behandlungskonzepte anbieten.",
                        "Breiteres Methodenspektrum: Es können auch Therapieverfahren angeboten werden, die nicht von den gesetzlichen Krankenkassen anerkannt sind, wie z. B. systemische Therapie oder Hypnotherapie.",
                        "Mehr Zeit pro Sitzung: Privatpraxen können sich mehr Zeit für ihre Patient:innen nehmen und intensivere therapeutische Arbeit leisten.",
                        "Diskretion: Selbstzahler:innen können die Therapie anonym durchführen, ohne dass Diagnosen an Versicherungen weitergegeben werden.",
                    ],
                },
            ],
        },
        {
            title: "Kostenerstattungsverfahren für gesetzlich Versicherte",
            content: [
                {
                    type: "text" as const,
                    text: "Auch gesetzlich Versicherte können unter bestimmten Voraussetzungen eine Behandlung in einer Privatpraxis in Anspruch nehmen. Dies erfolgt über das sogenannte Kostenerstattungsverfahren. Voraussetzung hierfür ist, dass nachgewiesen wird, dass innerhalb einer angemessenen Frist kein kassenärztlich zugelassener Therapieplatz gefunden werden konnte.",
                },
                {
                    type: "text" as const,
                    text: "Um das Kostenerstattungsverfahren zu beantragen, müssen Patient:innen in der Regel folgende Schritte unternehmen:",
                },
                {
                    type: "list" as const,
                    listItems: [
                        "Nachweis über erfolglose Suche: Mindestens fünf Absagen von kassenärztlich zugelassenen Psychotherapeut:innen einholen.",
                        "Antrag bei der Krankenkasse: Einen formlosen Antrag auf Kostenerstattung bei der gesetzlichen Krankenkasse stellen.",
                        "Genehmigung abwarten: Die Krankenkasse prüft den Antrag und entscheidet über die Kostenübernahme.",
                    ],
                },
            ],
        },
        {
            title: "Rotter & Kolleg:innen – Ihre Privatpraxis in Stuttgart",
            content: [
                {
                    type: "text" as const,
                    text: "Rotter & Kolleg:innen bietet freie Therapieplätze in Stuttgart für Privatversicherte, Beihilfeberechtigte und Selbstzahler:innen. Unser Team besteht aus approbierten Psychologischen Psychotherapeut:innen mit langjähriger Erfahrung in der Behandlung psychischer Erkrankungen.",
                },
                {
                    type: "text" as const,
                    text: "Wir bieten ein breites Spektrum an Therapieverfahren an, darunter kognitive Verhaltenstherapie, systemische Therapie, Hypnotherapie und Schematherapie. Unser Angebot umfasst Einzel- und Gruppentherapie sowie Beratungs- und Therapieangebote für Paare und Familien.",
                },
                {
                    type: "text" as const,
                    text: "Für weitere Informationen oder zur Terminvereinbarung stehen wir Ihnen gerne zur Verfügung. Kontaktieren Sie uns telefonisch, per E-Mail oder über unser Online-Kontaktformular.",
                },
            ],
        },
    ],
    banner: {
        title: "Freie Therapieplätze in Stuttgart",
        subtitle: "Schnelle Termine ohne lange Wartezeit",
        description:
            "Wir bieten zeitnahe Termine für Psychotherapie in Stuttgart. Kontaktieren Sie uns für ein unverbindliches Erstgespräch.",
        buttonText: "Jetzt Termin vereinbaren",
        buttonUrl: "/terminvereinbarung",
    },
};

const getSEOData = () => {
    const title = `${pageData.title} | Schnelle Termine`;
    const description =
        "Freie Therapieplätze für Psychotherapie in Stuttgart. Kürzere Wartezeiten in unserer Privatpraxis. Approbierte Psychotherapeut:innen mit langjähriger Erfahrung.";
    const canonical = `${seoConfig.siteUrl}/psychotherapie-stuttgart-freie-plaetze`;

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
            site: seoConfig.twitter.site,
        },
        structuredData: [
            {
                "@context": "https://schema.org",
                "@type": "MedicalBusiness",
                "@id": `${canonical}#medicalbusiness`,
                name: "Rotter & Kolleg:innen - Psychotherapie Stuttgart",
                description: description,
                url: canonical,
                telephone: seoConfig.businessInfo.telephone,
                email: "kontakt@rotter-kollegen.de",
                address: {
                    "@type": "PostalAddress",
                    streetAddress: "Martin-Luther-Straße 22",
                    addressLocality: "Stuttgart",
                    postalCode: "70372",
                    addressCountry: "DE",
                },
                geo: {
                    "@type": "GeoCoordinates",
                    latitude: 48.7758,
                    longitude: 9.1829,
                },
                medicalSpecialty: ["Psychotherapy", "Clinical Psychology"],
                availableService: {
                    "@type": "MedicalTherapy",
                    name: "Psychotherapie",
                    availableIn: {
                        "@type": "City",
                        name: "Stuttgart",
                    },
                },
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

export default function PsychotherapieStuttgartFreiePlaetzePage() {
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
