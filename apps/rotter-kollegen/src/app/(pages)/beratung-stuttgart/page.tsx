import React from "react";

import { Banner } from "@/components/banner";
import { FooterBanner } from "@repo/ui-shadcnblocks/common";

import Content from "@/components/shared/content";

interface ContentItem {
    type: string;
    text?: string;
    listItems?: string[];
    listType?: string;
}

interface Section {
    title: string;
    content: ContentItem[];
}

const sections: Section[] = [
    {
        title: "Beratung Stuttgart: Was ist eine psychologische Beratung?",
        content: [
            {
                type: "text",
                text: "Psychologische Beratung ist ein professionelles Unterstützungsangebot von Psycholog:innen und Psychotherapeut:innen durch unsere Beratung Stuttgart für Menschen, die sich in belastenden Lebenssituationen befinden oder vor gegenwärtig unlösbaren Herausforderungen stehen, ohne dass eine behandlungsrelevante psychische Störung vorliegt. Sie zielt darauf ab, das allgemeine und psychische Wohlbefinden zu fördern, die Lebensqualität zu verbessern und Lösungsstrategien für Beratende zu entwickeln.",
            },
            {
                type: "text",
                text: "Im Rahmen der Beratung werden persönliche Anliegen wie Probleme in Paarbeziehungen, begleitende Ängste im Beruf, Entscheidungskonflikte oder Stressbewältigung thematisiert. Dabei steht die Aktivierung eigener Ressourcen und die Förderung der Selbstreflexion im Mittelpunkt. Psychologische Beratung ist keine heilkundliche Psychotherapie und ersetzt diese nicht. Sie ist vielmehr eine vorbeugende Präventivmaßnahme zur Unterstützung in schwierigen Lebensphasen.",
            },
            {
                type: "text",
                text: "Die Beratung Stuttgart erfolgt in einem vertraulich und geschützt und unter Schweigepflicht. Sie kann sowohl im Einzel- als auch im Gruppensetting stattfinden und ist in der Regel zeitlich begrenzt. Psychologische Beratung bietet somit eine adäquate Hilfe zur Selbsthilfe und unterstützt dabei, neue Perspektiven zu gewinnen und gestärkt aus psychosozialen Krisen hervorzugehen.",
            },
        ],
    },
    {
        title: "Beratung Stuttgart: Was ist der Unterschied zwischen Beratung und Coaching",
        content: [
            {
                type: "text",
                text: "Coaching und psychologische Beratung sind beides Klient:innen unterstützende Angebote, unterscheiden sich jedoch in Zielsetzung, Methodik und Anwendungsbereich.",
            },
            {
                type: "text",
                text: "Coaching ist zukunftsorientiert und fokussiert sich auf die Entwicklung von Individualpotentialen sowie das Erreichen konkreter Ziele. Der Coach begleitet den Coachee dabei, für sich Lösungen zu erarbeiten, ohne ihm oder ihr direkte Ratschläge zu geben. Typische Themen im Coaching sind die berufliche Karriere, Entscheidungsfindungen oder das persönliche Wachstum.",
            },
            {
                type: "text",
                text: "Psychologische Beratung in der Beratung Stuttgart hingegen richtet sich an Personen, die sich in belastenden Lebenssituationen befinden, jedoch keine psychische Erkrankung im klinischen Sinne aufweisen. Sie bietet Unterstützung im Umgang mit Krisen, Konflikten oder Entscheidungsproblemen und kann sowohl gegenwarts- als auch vergangenheitsorientiert sein. Im Gegensatz zum Coaching kann die Beratung auch Elemente der Fachberatung enthalten, das heißt, dass Berater:innen ihr Expertenwissen auf Nachfrage mit einbringen.",
            },
        ],
    },
    {
        title: "Beratung Stuttgart: Was ist der Unterschied zwischen psychologischer Beratung und Psychotherapie?",
        content: [
            {
                type: "text",
                text: "Psychotherapie und psychologische Beratung unterscheiden sich in Zielsetzung, rechtlichem Rahmen und Anwendungsbereich bei der Beratung Stuttgart.",
            },
            {
                type: "text",
                text: "Psychotherapie ist eine heilkundliche Behandlung für Störungen mit Krankheitswert, wie z. B. stimmungsbezogene Störungen oder psychosomatische Beschwerden. Sie darf nur von approbierten Psychotherapeut:innen durchgeführt werden und steht gesetzlich und privat versicherten Patient:innen gleichermaßen zu.",
            },
            {
                type: "text",
                text: "Psychologische Beratung hingegen richtet sich an Menschen ohne psychischen Krankheitswert, die Unterstützung bei konkret beschreibbaren Lebensproblemen oder Entscheidungssituationen suchen, etwa bei Beziehungsthemen, beruflichen Schwierigkeiten oder persönlichen Krisen. Beratung ist lösungsorientiert, meist kurzfristig angelegt und darf keine psychischen Symptome behandeln.",
            },
            {
                type: "text",
                text: "Die Wahl zwischen Psychotherapie und Beratung hängt von der individuellen Situation ab: Liegt eine psychische Erkrankung vor, ist Psychotherapie angezeigt; bei Alltagsproblemen kann eine psychologische Beratung bei der Beratung Stuttgart Hilfe schaffen.",
            },
        ],
    },
    {
        title: "Beratung Stuttgart: Formen von psychologischer Beratung",
        content: [
            {
                type: "text",
                text: "Psychologische Beratung kennt viele Kontexte, die je nach Lebenssituation und Anliegen individuell an die beratende Person angepasst werden können. Zu den häufigsten zählen:",
            },
            {
                type: "list",
                listItems: [
                    "Einzelberatung: Fokus auf persönliche Themen wie zu treffende Entscheidungen, Stärkung des Selbstwerts oder Unterstützung bei Bewältigung von Stress.",
                    "Paarberatung: Als Unterstützung bei Kommunikationsschwierigkeiten, wiederkehrendem Streit oder Beziehungsfragen.",
                    "Familienberatung: Als Hilfe für Familien, die sich in immer den gleichen Schwierigkeiten wiederfinden",
                    "Berufs- und Karriereberatung: Als Begleitung bei beruflichen Veränderungen, Konflikten am Arbeitsplatz oder der zukünftigen Karriereplanung.",
                    "Online-Beratung: Bietet ortsunabhängige Unterstützung über digitale Kanäle wie Videochat oder E-Mail.",
                ],
            },
            {
                type: "text",
                text: "Jede dieser Beratungsformen der Beratung Stuttgart zielt darauf ab, die Ressourcen der beratenden Person zu stärken und neue Perspektiven zu eröffnen. Die Auswahl der passenden Form hängt von den spezifischen Bedürfnissen und Zielen der Ratsuchenden ab.",
            },
        ],
    },
    {
        title: "Beratung Stuttgart: Warum eine Psycholog:in oder eine Psychotherapeut:in?",
        content: [
            {
                type: "text",
                text: "Psychologische Psychotherapeut:innen sind besonders qualifiziert für psychologische Beratung, da sie über ein abgeschlossenes Psychologiestudium mit anschließender mehrjähriger staatlich anerkannte Psychotherapieausbildung verfügen. Diese umfassende Qualifikation ermöglicht es ihnen, komplexe psychische Prozesse zu verstehen und individuell auf die Bedürfnisse ihrer Klient:innen einzugehen.",
            },
            {
                type: "text",
                text: "Im Rahmen der Beratung können sie auf ein breites Spektrum wissenschaftlich fundierter Methoden in der Gesprächsführung zurückgreifen, um Menschen in herausfordernden Lebenssituationen zu unterstützen. Dabei steht bei der Beratung Stuttgart nicht die Behandlung einer psychischen Erkrankung im Vordergrund, sondern die Förderung von Selbstreflexion, die Aktivierung von Ressourcen und das Entwickeln neuer sinnstiftender Perspektiven.",
            },
            {
                type: "text",
                text: "Die Kombination aus profundem Fachwissen und praktischer Erfahrung macht Psychotherapeut:innen zu besonders kompetenten Ansprechpartner:innen für psychologische Beratung. Sie bieten einen geschützten Raum, in dem Klient:innen ihre Anliegen offen besprechen und neue Lösungen erarbeiten können.",
            },
        ],
    },
    {
        title: "Beratung Stuttgart: Ablauf, Terminvereinbarung und Qualifikation",
        content: [
            {
                type: "text",
                text: "Der Ablauf einer psychologischen Beratung beginnt bei der Beratung Stuttgart mit einem Erstgespräch zum Kennenlernen, in dem Ihre Anliegen, Wünsche, Erwartungen und Ziele besprochen werden. Dieses Kennenlerngespräch dient dazu, eine vertrauensvolle Basis zu schaffen und zu klären, ob die Beratung Ihren Bedürfnissen und Anforderungen entspricht. Termine können Sie telefonisch, per E-Mail oder über unser Kontaktformular vereinbaren. Die psychologischen Beratungen können sowohl persönlich als auch online stattfinden, je nachdem, was für Sie am besten passt. Die Berater:innen unserer Beratung Stuttgart verfügen über ein Psychologiestudium mit psychotherapeutischer Qualifikation und damit über eine Vielzahl an verschiedenen Gesprächstechniken und -methoden. Durch kontinuierliche Fortbildungen stellen wir sicher, dass unsere Beratung stets auf dem neuesten wissenschaftlichen Stand ist. Unser Ziel ist es, Sie fachkundig und einfühlsam bei der Bewältigung Ihrer Herausforderungen zu unterstützen.",
            },
        ],
    },
];

export default function BeratungStuttgart() {
    return (
        <>
            <div className={"container mx-auto px-8 sm:px-14 lg:px-16"}>
                <div className={"mx-auto my-10 grid gap-10 overflow-x-hidden lg:px-10"}>
                    {sections.slice(0, 4).map((section, idx) => (
                        <Content key={idx} title={section.title} content={section.content} />
                    ))}
                </div>
            </div>
            <div className={"bg-[--accent]"}>
                <div className={"container mx-auto px-8 sm:px-14 lg:px-16"}>
                    <div className={"mx-auto my-10 lg:px-10"}>
                        <Banner
                            title={"Beratung in Ulm, Stuttgart und Karlsruhe"}
                            subtitle={"Beratung gemeinsam gestalten"}
                            description={
                                "Unser Team aus Psycholog:innen und Psychotherapeut:innen bietet passgenaue und individuell auf Sie zugeschnittene psychologische Beratung."
                            }
                            buttonText={"Zur Terminvereinbarung"}
                            buttonUrl={"/kontakt"}
                        />
                    </div>
                </div>
            </div>
            <div className={"container mx-auto px-8 sm:px-14 lg:px-16"}>
                <div className={"mx-auto my-10 grid gap-10 overflow-x-hidden lg:px-10"}>
                    {sections.slice(4).map((section, idx) => (
                        <Content key={idx} title={section.title} content={section.content} />
                    ))}
                </div>
            </div>
            <FooterBanner
                title={"Sie haben Fragen? Nutzen Sie unser Kontaktformular orden rufen Sie uns an."}
                boosterKeywords={["Kontaktformular", "rufen"]}
                links={["Ambulanz", "Psychotherapie", "Therapie-und Beratungsangebote"]}
            />
        </>
    );
}
