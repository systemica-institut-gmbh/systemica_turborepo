import React from "react";
import { Metadata } from "next";
import { Banner } from "@/components/banner";
import { FooterBanner } from "@repo/ui-shadcnblocks/common";
import Content from "@/components/shared/content";
import { Heading } from "@/components/ui/typography";
import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";

const pageData = {
    title: "Häufige Fragen: Beratung, Coaching und Psychotherapie",
    imageName: "haufige-fragen",
    imageAlt: "Häufige Fragen zu Beratung, Coaching und Psychotherapie",
    description:
        "Antworten auf häufige Fragen zu Beratung, Coaching und Psychotherapie – Unterschiede, Ablauf, Umfang und Dauer.",
    sections: [
        {
            title: "Was ist der Unterschied zwischen Beratung, Coaching und Psychotherapie?",
            content: [
                {
                    type: "text" as const,
                    text: "Beratung und Coaching sind psychologische Dienstleistungen außerhalb der Heilkunde, die sich mit der Lösung von unterschiedlichen Problemen, Herausforderungen und Konflikten beschäftigen. Während Coaching häufig die persönliche Weiterentwicklung des Coachees betrifft, fokussiert Beratung häufig den lebensweltlichen oder beruflichen Kontext. Beide Leistungen können nicht über die Krankenkasse abgerechnet werden.",
                },
            ],
        },
        {
            title: "Wie wirkt eine Psychotherapie?",
            content: [
                {
                    type: "text" as const,
                    text: "Die Wirkung von Psychotherapie als wechselseitiges problem- und lösungsorientiertes Gespräch wurde in zahlreichen wissenschaftlichen Studien nachgewiesen. Psychotherapie steigert dabei evidenzbasiert insbesondere die Lebensqualität und das Wohlbefinden. Im persönlichen Gespräch klären wir zu Beginn mit Ihnen Erfolgschancen, die Prognose sowie mögliche Nebenwirkungen ab.",
                },
            ],
        },
        {
            title: "Was ist der Unterschied zwischen Psychologischen Psychotherapeut:innen, Psychiater:innen, Psycholog:innen und Heilpraktiker:innen für Psychotherapie?",
            content: [
                {
                    type: "text" as const,
                    text: "Psychologische Psychotherapeut:innen sind Psycholog:innen, die nach ihrem grundständigen Studium eine mehrjährige Psychotherapieausbildung im Umfang zwischen drei und sechs Jahren absolviert haben und damit den Goldstandard für psychotherapeutische Leistungen in Deutschland darstellen.",
                },
                {
                    type: "text" as const,
                    text: "Psychiater:innen sind Ärzt:innen, die nach dem Medizinstudium eine Weiterbildung in Psychiatrie und Psychotherapie absolviert haben. Als Fachärzt:innen sind sie primär für die medikamentöse Behandlung psychischer Erkrankungen zuständig, wobei einige Psychiater:innen auch Psychotherapie erbringen.",
                },
                {
                    type: "text" as const,
                    text: "Psycholog:innen haben ein Bachelor- und Masterstudium der Psychologie abgeschlossen. Sie dürfen nur unter Weisung und Anleitung von anderen Heilbehandler:innen tätig sein und haben keine zusätzliche postgraduale Ausbildung zur Psychologischen Psychotherapeut:in. Folglich dürfen sie keine Heilbehandlungen und damit keine Psychotherapie anbieten; sie dürfen lediglich beratend tätig sein.",
                },
                {
                    type: "text" as const,
                    text: "Heilpraktiker:innen für Psychotherapie durchlaufen keine geregelte und standardisierte Aus- und Weiterbildung. Es erfolgt lediglich eine Prüfung beim örtlichen Gesundheitsamt. Während Ärzt:innen und Psychotherapeut:innen kammerrechtliche Vorgaben und Auflagen, wie bspw. Fortbildungspflichten, erfüllen müssen, ist das Heilpraktiker:innen freigestellt.",
                },
            ],
        },
        {
            title: "Wie viele Sitzungen benötige ich?",
            content: [
                {
                    type: "text" as const,
                    text: "Da jeder Mensch und jedes Problem individuell ist, ist es nicht leicht, den Umfang beraterischer oder psychotherapeutischer Leistungen einzuschätzen. Standardmäßig absolvieren Klient:innen und Patient:innen bei uns jedoch zwischen 12 bis 18 Sitzungen. Je nach Problemstellung bedürfen einzelne Klient:innen und Patient:innen jedoch nur weniger Sitzungen oder bis zu maximal 48 beziehungsweise 80 Sitzungen.",
                },
            ],
        },
        {
            title: "Wie lange dauert eine Sitzung?",
            content: [
                {
                    type: "text" as const,
                    text: "Eine Beratungs- oder Psychotherapiesitzung dauert standardmäßig 50 Minuten und kann bei Bedarf auch ausgeweitet werden. Es sind ebenfalls halbe Sitzungen im Umfang von 25 Minuten sowie kürzer dauernde Gespräche und Begleitungen via Telefon oder E-Mail möglich. Selbstredend nehmen wir uns viel Zeit, Ihnen und Ihrem Anliegen angemessen zu begegnen.",
                },
            ],
        },
    ],
    banner: {
        title: "Fragen zu Beratung, Coaching & Psychotherapie?",
        subtitle: "Wir unterstützen Sie gerne persönlich",
        description:
            "Ob Ablauf, Unterschiede oder Formalitäten – wir beraten Sie transparent und individuell in Ulm, Stuttgart und Karlsruhe.",
        buttonText: "Jetzt Termin vereinbaren",
        buttonUrl: "/terminvereinbarung",
    },
};

const getSEOData = () => {
    const title = pageData.title;
    const description =
        "Antworten auf häufige Fragen zu Beratung, Coaching und Psychotherapie: Unterschiede, Wirksamkeit, Berufsgruppen, Sitzungsanzahl und Dauer.";
    const canonical = `${seoConfig.siteUrl}/unterschied-systemische-therapie-psychotherapie`;

    return createSEO({
        title,
        description,
        canonical,
        openGraph: {
            title,
            description,
            type: "website",
            url: canonical,
            images: [
                {
                    url: `${seoConfig.siteUrl}/pages/${pageData.imageName}.webp`,
                    width: 1200,
                    height: 630,
                    alt: pageData.imageAlt,
                },
            ],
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
                "@type": "FAQPage",
                "@id": `${canonical}#faq`,
                mainEntity: [
                    {
                        "@type": "Question",
                        name: "Was ist der Unterschied zwischen Beratung, Coaching und Psychotherapie?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Beratung und Coaching sind psychologische Dienstleistungen außerhalb der Heilkunde. Coaching fokussiert häufig die persönliche Weiterentwicklung, Beratung eher den lebensweltlichen oder beruflichen Kontext. Beide Leistungen sind nicht über die Krankenkasse abrechenbar.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Wie wirkt eine Psychotherapie?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Die Wirksamkeit von Psychotherapie ist wissenschaftlich belegt und steigert insbesondere Lebensqualität und Wohlbefinden. Zu Beginn klären wir Erfolgschancen, Prognose sowie mögliche Nebenwirkungen.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Was ist der Unterschied zwischen Psychologischen Psychotherapeut:innen, Psychiater:innen, Psycholog:innen und Heilpraktiker:innen für Psychotherapie?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Psychologische Psychotherapeut:innen sind Psycholog:innen mit mehrjähriger postgradualer Psychotherapieausbildung. Psychiater:innen sind Ärzt:innen, primär für medikamentöse Behandlung zuständig, teils auch mit Psychotherapie. Psycholog:innen ohne Approbation dürfen nicht heilen, sondern nur beraten. Heilpraktiker:innen für Psychotherapie haben keine geregelte Ausbildung; es gibt lediglich eine Amtsarztprüfung.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Wie viele Sitzungen benötige ich?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Typischerweise 12–18 Sitzungen; je nach Problem können es weniger oder bis zu 48 bzw. 80 Sitzungen sein.",
                        },
                    },
                    {
                        "@type": "Question",
                        name: "Wie lange dauert eine Sitzung?",
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: "Standardmäßig 50 Minuten; optional 25 Minuten (halbe Sitzung) oder kürzere Gespräche per Telefon/E-Mail.",
                        },
                    },
                ],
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
                    { "@type": "ListItem", position: 1, name: "Home", item: seoConfig.siteUrl },
                    {
                        "@type": "ListItem",
                        position: 2,
                        name: "FAQ: Beratung, Coaching und Psychotherapie",
                        item: canonical,
                    },
                ],
            },
        ],
    });
};

const seoData = getSEOData();
export const metadata = seoData.metadata;

export default function UnterschiedSystemischeTherapiePsychotherapiePage() {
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
                        <Heading level="h1" className="mb-4 hyphens-auto break-words text-left">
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
