import React from "react";

import Content from "@/components/shared/content";
import { Heading } from "@/components/ui/typography";
import PageImage from "@/components/ui/page-image";

interface ContentItem {
    type: "text";
    text: string;
}

interface Section {
    title: string;
    content: ContentItem[];
}

const sections: Section[] = [
    {
        title: "Was ist der Unterschied zwischen Beratung, Coaching und Psychotherapie?",
        content: [
            {
                type: "text",
                text: "Beratung und Coaching sind psychologische Dienstleistungen außerhalb der Heilkunde, die sich mit der Lösung von unterschiedlichen Problemen, Herausforderungen und Konflikten beschäftigen. Während Coaching häufig die persönliche Weiterentwicklung des Coachees betrifft, fokussiert Beratung häufig den lebensweltlichen oder beruflichen Kontext. Beide Leistungen können nicht über die Krankenkasse abgerechnet werden.",
            },
        ],
    },
    {
        title: "Wie wirkt eine Psychotherapie?",
        content: [
            {
                type: "text",
                text: "Die Wirkung von Psychotherapie als wechselseitiges problem- und lösungsorientiertes Gespräch  wurde in zahlreichen wissenschaftlichen Studien nachgewiesen. Psychotherapie steigert dabei evidenzbasiert insbesondere die Lebensqualität und das Wohlbefinden. Im persönlichen Gespräch klären wir zu Beginn mit Ihnen Erfolgschancen, die Prognose sowie mögliche Nebenwirkungen ab.",
            },
        ],
    },
    {
        title: "Was ist der Unterschied zwischen Psychologischen Psychotherapeut:innen, Psychiater:innen, Psycholog:nnen und Heilpraktiker:innen für Psychotherapie?",
        content: [
            {
                type: "text",
                text: "Psychologische Psychotherapeut:innen sind Psycholog:innen, die nach Ihrem grundständigem Studium eine mehrjährige Psychotherapieausbildung im Umfang zwischen drei und sechs Jahren absolviert haben und damit den Goldstandard für psychotherapeutische Leistungen in Deutschland darstellen.",
            },
            {
                type: "text",
                text: "Psychiater:nnen sind Ärzt:innen, die nach dem Medizinstudium eine Weiterbildung in Psychiatrie und Psychotherapie absolviert haben. Als Fachärzt:innen sind sie primär für die medikamentöse Behandlung psychischer Erkrankungen zuständig. Wobei einige Psychiater:innen auch Psychotherapie erbringen.",
            },
            {
                type: "text",
                text: "Psycholog:nnen haben ein Bachelor- und Masterstudium der Psychologie abgeschlossen. Sie dürfen nur unter Weisung und Anleitung von anderen Heilbehandler:innen tätig sein und haben keine zusätzliche postgraduale Ausbildung zur Psychologischen Psychotherapeut:in. Folglich dürfen Sie keine Heilbehandlungen und damit keine Psychotherapie anbieten. Sie dürfen lediglich beratend tätig sein.",
            },
            {
                type: "text",
                text: "Heilpraktiker:innen für Psychotherapie durchlaufen keine geregelte und standardisierte Aus- und Weiterbildung. Es erfolgt lediglich eine Prüfung beim örtlichen Gesundheitsamt. Während Ärzt:innen und Psychotherapeut:innen kammerrechtliche Vorgaben und Auflagen, wie bspw. Fortbildungspflichten erfüllen müssen, ist das Heilpraktiker:innen freigestellt.",
            },
        ],
    },
    {
        title: "Wie viele Sitzungen benötige ich?",
        content: [
            {
                type: "text",
                text: "Da jeder Mensch und jedes Problem individuell ist, ist es nicht leicht den Umfang beraterischer oder psychotherapeutischer Leistungen einzuschätzen. Standardmäßig absolvieren Klient:innen und Patient:innen bei uns jedoch zwischen 12 bis 18 Sitzungen. Je nach Problemstellung bedürfen einzelne Klient:innen und Patient:innen jedoch nur wenige Sitzungen oder bis zu maximal 80 Sitzungen.",
            },
        ],
    },
    {
        title: "Wie lange dauert eine Sitzung?",
        content: [
            {
                type: "text",
                text: "Eine Beratungs- oder Psychotherapiesitzung dauert standardmäßig 50 Minuten und kann bei Bedarf auch ausgeweitet werden. Es sind ebenfalls halbe Sitzungen im Umfang von 50 Minuten sowie kürzer dauernde Gespräche und Begleitungen via Telefon oder E-Mail möglich. Selbstredend nehmen wir uns viel Zeit Ihnen und Ihrem Anliegen angemessen zu begegnen.",
            },
        ],
    },
];

export default function HaufigeFragen() {
    return (
        <>
            <div className="grid w-full space-y-20 overflow-x-hidden md:space-y-32 md:px-24">
                <div className="grid grid-cols-1 overflow-x-hidden lg:grid-cols-3 lg:gap-0">
                    <div className="space-y-8 lg:col-span-2 lg:pr-8">
                        <Heading level="h1" className="mb-4 text-left">
                            Häufige Fragen
                        </Heading>
                        <div className="space-y-10">
                            {sections.map((section, idx) => (
                                <Content key={idx} title={section.title} content={section.content} />
                            ))}
                        </div>
                    </div>
                    <div className="lg:col-span-1">
                        <PageImage imageName="haufige-fragen" />
                    </div>
                </div>
            </div>
        </>
    );
}
