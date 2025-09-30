import React from "react";
import { Metadata } from "next";
import { Banner } from "@/components/banner";
import { FooterBanner } from "@repo/ui-shadcnblocks/common";
import Content from "@/components/shared/content";
import { Heading } from "@/components/ui/typography";
import { generateMetadataFactory } from "@rrfo/seo/nextjs";
import { seoConfig } from "@/config/seo";

const pageData = {
    title: "Was ist der Unterschied zwischen systemischer Therapie und Psychotherapie?",
    imageName: "haufige-fragen",
    imageAlt: "Unterschied systemische Therapie und Psychotherapie",

    description: "Unterschiede zwischen systemischer Therapie und Psychotherapie erklärt",
    sections: [
        {
            title: "Systemische Therapie und Psychotherapie: Ein Vergleich",
            content: [
                {
                    type: "text" as const,
                    text: "Die Frage nach dem Unterschied zwischen systemischer Therapie und Psychotherapie führt zunächst zu einem Missverständnis: Systemische Therapie ist eine Form der Psychotherapie. Psychotherapie ist ein Oberbegriff für verschiedene wissenschaftlich anerkannte Verfahren zur Behandlung psychischer Erkrankungen. Zu diesen Verfahren gehören unter anderem die Verhaltenstherapie, die tiefenpsychologisch fundierte Psychotherapie, die analytische Psychotherapie und eben auch die systemische Therapie.",
                },
                {
                    type: "text" as const,
                    text: "Systemische Therapie ist somit ein spezifisches psychotherapeutisches Verfahren, das sich durch seinen besonderen Fokus auf soziale Beziehungen, Interaktionen und Kontexte auszeichnet. Im Gegensatz zu anderen Therapieformen, die sich primär auf das Individuum und dessen innere Prozesse konzentrieren, betrachtet die systemische Therapie den Menschen immer im Zusammenhang mit seinen sozialen Systemen, wie z. B. Familie, Partnerschaft, Arbeit oder Freundeskreis.",
                },
            ],
        },
        {
            title: "Grundprinzipien der systemischen Therapie",
            content: [
                {
                    type: "text" as const,
                    text: "Die systemische Therapie basiert auf bestimmten theoretischen Grundannahmen, die sie von anderen psychotherapeutischen Verfahren unterscheiden:",
                },
                {
                    type: "list" as const,
                    listItems: [
                        "Systemisches Denken: Probleme und Symptome werden nicht als individuelles Defizit, sondern als Ausdruck von Beziehungsmustern und Interaktionen innerhalb eines Systems verstanden.",
                        "Ressourcenorientierung: Der Fokus liegt auf den Stärken, Fähigkeiten und Lösungspotenzialen der Klient:innen und ihres sozialen Umfelds.",
                        "Zirkularität: Es wird davon ausgegangen, dass Verhalten und Erleben wechselseitig aufeinander einwirken und nicht linear-kausal zu erklären sind.",
                        "Neutralität und Allparteilichkeit: Therapeut:innen nehmen eine neutrale Position ein und versuchen, die Perspektiven aller Beteiligten zu verstehen, ohne Partei zu ergreifen.",
                        "Kontextbezogenheit: Symptome werden immer im Kontext der aktuellen Lebenssituation und der sozialen Beziehungen betrachtet.",
                    ],
                },
            ],
        },
        {
            title: "Unterschiede zu anderen psychotherapeutischen Verfahren",
            content: [
                {
                    type: "text" as const,
                    text: "Während die systemische Therapie den Fokus auf soziale Beziehungen und Kontexte legt, konzentrieren sich andere Therapieverfahren auf unterschiedliche Aspekte:",
                },
                {
                    type: "list" as const,
                    listItems: [
                        "Verhaltenstherapie: Fokussiert auf das Erlernen neuer Verhaltensweisen und die Veränderung dysfunktionaler Denkmuster. Sie arbeitet stark problem- und zielorientiert und nutzt konkrete Übungen und Techniken.",
                        "Tiefenpsychologisch fundierte Psychotherapie: Richtet den Blick auf unbewusste Konflikte und frühe Beziehungserfahrungen, die das aktuelle Erleben und Verhalten prägen.",
                        "Analytische Psychotherapie (Psychoanalyse): Untersucht tiefgreifend unbewusste Prozesse, Triebkonflikte und frühe Kindheitserfahrungen über einen längeren Zeitraum.",
                    ],
                },
                {
                    type: "text" as const,
                    text: 'Die systemische Therapie unterscheidet sich von diesen Verfahren vor allem durch ihren Fokus auf das "Hier und Jetzt" der Beziehungen und Interaktionen. Anstatt nach individuellen Ursachen in der Vergangenheit zu suchen, wird nach Mustern und Dynamiken in den aktuellen sozialen Systemen gefragt.',
                },
            ],
        },
        {
            title: "Anwendungsbereiche der systemischen Therapie",
            content: [
                {
                    type: "text" as const,
                    text: "Die systemische Therapie wird bei einer Vielzahl psychischer Störungen und Problemlagen eingesetzt, unter anderem bei:",
                },
                {
                    type: "list" as const,
                    listItems: [
                        "Depressionen und Angststörungen",
                        "Essstörungen",
                        "Suchterkrankungen",
                        "Persönlichkeitsstörungen",
                        "Psychosomatischen Beschwerden",
                        "Konflikten in Paarbeziehungen und Familien",
                        "Krisen und Anpassungsstörungen",
                    ],
                },
                {
                    type: "text" as const,
                    text: "Besonders bewährt hat sich die systemische Therapie bei Problemen, die in engem Zusammenhang mit Beziehungen stehen, wie z. B. Paarkonflikten, familiären Schwierigkeiten oder beruflichen Herausforderungen.",
                },
            ],
        },
        {
            title: "Methoden und Techniken der systemischen Therapie",
            content: [
                {
                    type: "text" as const,
                    text: "In der systemischen Therapie kommen verschiedene Methoden und Techniken zum Einsatz, die darauf abzielen, neue Perspektiven zu eröffnen und Veränderungen anzustoßen:",
                },
                {
                    type: "list" as const,
                    listItems: [
                        "Zirkuläres Fragen: Fragen, die darauf abzielen, unterschiedliche Sichtweisen und Beziehungsmuster zu erkunden.",
                        "Reframing: Umdeutung von Problemen, um neue Sichtweisen zu ermöglichen.",
                        "Genogramm: Grafische Darstellung von Familienstrukturen und -beziehungen über mehrere Generationen.",
                        "Skulpturarbeit: Räumliche Darstellung von Beziehungen und Dynamiken.",
                        "Externalisierung: Trennung von Person und Problem, um neue Handlungsmöglichkeiten zu eröffnen.",
                        "Reflecting Team: Therapeut:innen tauschen sich vor den Klient:innen über ihre Beobachtungen aus.",
                    ],
                },
            ],
        },
        {
            title: "Systemische Therapie bei Rotter & Kolleg:innen",
            content: [
                {
                    type: "text" as const,
                    text: "Bei Rotter & Kolleg:innen bieten wir systemische Therapie als eines der Kernverfahren an. Unser Team besteht aus approbierten Psychologischen Psychotherapeut:innen mit umfassender Ausbildung in systemischer Therapie. Wir behandeln Einzelpersonen, Paare und Familien und orientieren uns dabei an den individuellen Bedürfnissen und Zielen unserer Klient:innen.",
                },
                {
                    type: "text" as const,
                    text: "Neben der systemischen Therapie setzen wir in unserer Praxis auch andere wissenschaftlich anerkannte Verfahren wie kognitive Verhaltenstherapie, Hypnotherapie und Schematherapie ein. Je nach Problemstellung und individueller Situation kann auch eine Kombination verschiedener Methoden sinnvoll sein.",
                },
                {
                    type: "text" as const,
                    text: "Für weitere Informationen oder zur Terminvereinbarung stehen wir Ihnen gerne zur Verfügung.",
                },
            ],
        },
    ],
    banner: {
        title: "Systemische Therapie bei Rotter & Kolleg:innen",
        subtitle: "Professionelle psychotherapeutische Begleitung",
        description:
            "Wir bieten systemische Therapie und andere wissenschaftlich fundierte Verfahren in unseren Standorten Ulm, Stuttgart und Karlsruhe an.",
        buttonText: "Jetzt Termin vereinbaren",
        buttonUrl: "/terminvereinbarung",
    },
};

export const generateMetadata = generateMetadataFactory(async () => {
    const title = `${pageData.title} | Rotter & Kollegen`;
    const description =
        "Systemische Therapie ist ein anerkanntes psychotherapeutisches Verfahren. Erfahren Sie die Unterschiede zu anderen Therapieformen und wann systemische Therapie besonders hilfreich ist.";
    const canonical = `${seoConfig.siteUrl}/unterschied-systemische-therapie-psychotherapie`;

    return {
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
                "@type": "MedicalWebPage",
                "@id": `${canonical}#webpage`,
                url: canonical,
                name: title,
                description: description,
                about: {
                    "@type": "MedicalTherapy",
                    name: "Systemische Therapie",
                    alternateName: "Systemische Psychotherapie",
                },
                isPartOf: {
                    "@type": "WebSite",
                    url: seoConfig.siteUrl,
                    name: seoConfig.businessInfo.name,
                },
            },
            {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: [
                    {
                        "@type": "Question",
                        name: "Was ist der Unterschied zwischen systemischer Therapie und Psychotherapie?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Systemische Therapie ist eine Form der Psychotherapie. Psychotherapie ist ein Oberbegriff für verschiedene wissenschaftlich anerkannte Verfahren zur Behandlung psychischer Erkrankungen, zu denen auch die systemische Therapie gehört.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Wann ist systemische Therapie besonders geeignet?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Systemische Therapie eignet sich besonders bei Problemen, die in engem Zusammenhang mit Beziehungen stehen, wie Paarkonflikten, familiären Schwierigkeiten oder beruflichen Herausforderungen.",
                        },
                    },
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
                        name: "Unterschied systemische Therapie und Psychotherapie",
                        item: canonical,
                    },
                ],
            },
        ],
    };
});

export default function UnterschiedSystemischeTherapiePsychotherapiePage() {
    const midpoint = Math.ceil(pageData.sections.length / 2);
    const firstHalf = pageData.sections.slice(0, midpoint);
    const secondHalf = pageData.sections.slice(midpoint);

    return (
        <div className="relative">
            <div className={"grid w-full space-y-20 overflow-x-hidden md:space-y-32 md:px-24"}>
                <div className="grid grid-cols-1 overflow-x-hidden lg:grid-cols-3 lg:gap-0">
                    <div className="space-y-8 lg:col-span-2 lg:pr-8">
                        <Heading level="h1" className="mb-4 hyphens-auto break-words text-left">
                            Was ist der Unterschied zwischen
                            <br /> systemischer Therapie und
                            <br /> Psychotherapie?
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
    );
}
