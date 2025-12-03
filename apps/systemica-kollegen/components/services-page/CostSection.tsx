"use client";

import React, { useState } from "react";
import { Heading, Text } from "../ui/typography";

interface CostItem {
    title: string;
    content: string[];
}

export function CostSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const costItems: CostItem[] = [
        {
            title: "Private Krankenversicherung und Beihilfe",
            content: [
                "In der Regel übernehmen Private Krankenkassen sowie die Beihilfe von Bund und Ländern die Kosten einer psychotherapeutischen Behandlung vollständig. Je nach gewähltem Versicherungstarif gibt es jedoch Unterschiede bei der Anzahl der Sitzungen oder Genehmigungsvorbehalte. Bitte erfragen Sie daher vorab bei Ihrem Kostenträger in welchem Umfang die Kosten für Psychotherapeut:innen erstattet werden.",
                "Gerne unterstützen wir Sie bei der Antragsstellung und beantworten im persönlichen Austausch gegebenenfalls auftauchende weitere Fragen. Bitte beachten Sie auch, dass wir Ihnen eine vollständige Kostenübernahme durch Ihren Kostenträger nicht garantieren können.",
            ],
        },
        {
            title: "Selbstzahler:innen",
            content: [
                "Sie können unsere Leistungen auch als Selbstzahler:in in Anspruch nehmen. In diesem Fall Die Behandlung kann direkt beginnen und niemand erhält Information über die Aufnahme einer psychotherapeutischen Behandlung. Das kann beispielsweise bei einer bevorstehenden Verbeamtung, einem beabsichtigten Wechsel Ihrer Versicherung oder auch dem Abschluss von Versicherungen (bspw. zur Berufsunfähigkeit) von Vorteil sein.",
                "Die Kosten richten sich ebenfalls nach der Gebührenordnung für Psychotherapeuten (GOP) und sind nach § 33 EStG grundsätzlich von der Steuer absetzbar.",
            ],
        },
        {
            title: "Gesetzliche Krankenversicherung und Kostenerstattungsverfahren",
            content: [
                "Leider können wir unsere Behandlungsleistungen nicht über die elektronische Gesundheitskarte mit den gesetzlichen Krankenkassen abrechnen. Es gibt jedoch die Möglichkeit ein sogenanntes Kostenerstattungsverfahren bei Ihrer gesetzlichen Krankenkasse zu beantragen. In diesem Fall müssen Sie nachweisen, dass Sie erfolglos auf der Suche nach einer kassenzugelassenen Psychotherapeut:in sind und innerhalb einer angemessenen Zeit keine Behandlung stattfinden kann. In diesen Fällen erstatten die gesetzlichen Krankenkassen teilweise oder vollständig die Kosten einer privaten Psychotherapie bei uns.",
            ],
        },
        {
            title: "Paartherapie, Beratung & Coaching",
            content: [
                "Paartherapie, Beratung und Coaching berechnen wir analog zu einer psychotherapeutischen Sitzung, wobei abweichend von einer Heilbehandlung auch ein Zuschlag in der Höhe der geltenden Mehrwertsteuer notwendig wird.",
            ],
        },
        {
            title: "Ausfallhonorar",
            content: [
                "In unseren Praxen vereinbaren wir feste Behandlungstermine, die ausschließlich für Sie reserviert sind. So können wir uns die Zeit nehmen, uns ganz auf Sie und Ihr Anliegen zu konzentrieren.",
                "Falls Sie Termine nicht wahrnehmen können, bitten wir Sie, diese mindestens 48 Stunden vorher abzusagen. Für Terminversäumnisse und kurzfristige Absagen weniger als 48 Stunden vor dem vereinbarten Termin stellen wir ein Ausfallhonorar in Höhe von mindestens 100,00 € für Behandlungssitzungen in Rechnung, da uns ein Verdienstausfall entsteht. Das Ausfallhonorar wird nicht durch andere Kostenträger erstattet und muss leider persönlich von Ihnen getragen werden.",
            ],
        },
    ];

    const toggleAccordion = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="w-full bg-white py-16 lg:py-20">
            <div className="lg:container lg:mx-auto lg:px-4 xl:px-16 2xl:px-24">
                <div className="mx-6 sm:mx-8 lg:mx-auto max-w-6xl">
                    {/* Section Title */}
                    <Heading level="h2" className="text-hero font-playfair text-dark-teal mb-8">KOSTEN</Heading>

                    {/* Description */}
                    <Text variant="body" className="text-dark-teal mb-4">
                        Die Abrechnung unserer Leistungen richtet sich nach der Gebührenordnung für Psychotherapeuten (GOP) in Verbindung mit aktuellen konsentierten Abrechnungsempfehlungen für psychotherapeutische Leistungen zwischen der Bundespsychotherapeutenkammer und dem Verband der Privaten Krankenversicherungen und den Beihilfeträgern von Bund und Ländern.
                    </Text>
                    <Text variant="body" className="text-dark-teal mb-8">
                        Selbstverständlich unterstützen wir Sie gerne bei der Beantragung der Kostenübernahme bei Ihrem Kostenträger.
                    </Text>

                    {/* Billing Options Subheading */}
                    <Heading level="h3" className="text-heading-md font-playfair text-dark-teal mb-4 px-6 lg:px-8">Abrechnungs­möglichkeiten:</Heading>

                    {/* Accordion Items */}
                    <div className="space-y-4">
                        {costItems.map((item, index) => (
                            <div
                                key={index}
                                className={`overflow-hidden border border-gray-200 ${
                                    openIndex === index ? 'bg-white' : 'bg-light-teal'
                                }`}
                            >
                                {/* Accordion Header */}
                                <button
                                    onClick={() => toggleAccordion(index)}
                                    className="flex w-full items-center justify-between px-6 py-4 text-left lg:px-8 lg:py-5 !bg-transparent"
                                >
                                    <Text as="span" variant="body" weight="semibold" className="text-dark-teal uppercase">
                                        {item.title}
                                    </Text>
                                    <span className="ml-4 flex-shrink-0">
                                        <svg
                                            width="24"
                                            height="24"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <circle
                                                cx="12"
                                                cy="12"
                                                r="10"
                                                stroke="currentColor"
                                                strokeWidth="1.5"
                                                className="text-orange-accent"
                                            />
                                            {openIndex === index ? (
                                                <path
                                                    d="M8 12H16"
                                                    stroke="currentColor"
                                                    strokeWidth="1.5"
                                                    strokeLinecap="round"
                                                    className="text-orange-accent"
                                                />
                                            ) : (
                                                <path
                                                    d="M12 8V16M8 12H16"
                                                    stroke="currentColor"
                                                    strokeWidth="1.5"
                                                    strokeLinecap="round"
                                                    className="text-orange-accent"
                                                />
                                            )}
                                        </svg>
                                    </span>
                                </button>

                                {/* Accordion Content */}
                                {openIndex === index && (
                                    <div className="px-6 pb-4 lg:px-8 lg:pb-5">
                                        <div className="space-y-4">
                                            {item.content.map((paragraph, pIndex) => (
                                                <Text key={pIndex} variant="body" className="text-dark-teal">
                                                    {paragraph}
                                                </Text>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
