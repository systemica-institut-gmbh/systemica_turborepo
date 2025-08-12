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
        title: "Beratung Ulm: Was ist eine psychologische Beratung?",
        content: [
            {
                type: "text",
                text: "Psychologische Beratung ist ein professionelles Unterstützungsangebot durch unsere Beratung Ulm für Menschen, die sich in belastenden Lebenssituationen befinden oder vor persönlichen Herausforderungen stehen, ohne dass eine psychische Erkrankung mit Krankheitswert vorliegt. Sie zielt darauf ab, das psychische Wohlbefinden zu fördern, die Lebensqualität zu verbessern und individuelle Lösungsstrategien zu entwickeln.",
            },
            {
                type: "text",
                text: "Im Rahmen der Beratung werden persönliche Anliegen wie Beziehungsprobleme, berufliche Unsicherheiten, Entscheidungskonflikte oder Stressbewältigung thematisiert. Dabei steht die Aktivierung eigener Ressourcen und die Förderung der Selbstreflexion im Mittelpunkt. Psychologische Beratung ist keine Psychotherapie und ersetzt diese nicht. Sie ist vielmehr eine präventive Maßnahme zur Unterstützung in schwierigen Lebensphasen.",
            },
            {
                type: "text",
                text: "Die Beratung Ulm erfolgt in einem geschützten Rahmen, in dem Vertraulichkeit und Wertschätzung oberste Priorität haben. Sie kann sowohl in Einzelgesprächen als auch in Gruppen stattfinden und ist in der Regel zeitlich limitiert. Psychologische Beratung bietet somit eine wertvolle Hilfe zur Selbsthilfe und unterstützt dabei, neue Perspektiven zu gewinnen und gestärkt aus Krisen ohne Krankheitswert hervorzugehen.",
            },
        ],
    },
    {
        title: "Beratung Ulm: Was ist der Unterschied zwischen Beratung und Coaching",
        content: [
            {
                type: "text",
                text: "Coaching und psychologische Beratung sind beides unterstützende Prozesse, unterscheiden sich jedoch in Zielsetzung, Methodik und Anwendungsbereich.",
            },
            {
                type: "text",
                text: "Coaching ist zukunftsorientiert und fokussiert sich auf die Entwicklung individueller Potenziale sowie das Erreichen konkreter Ziele. Der Coach begleitet den Coachee dabei, eigene Lösungen zu erarbeiten, ohne direkte Ratschläge zu geben. Typische Themen im Coaching sind Karriereentwicklung, Entscheidungsfindung oder persönliche Weiterentwicklung.",
            },
            {
                type: "text",
                text: "Psychologische Beratung in der Beratung Ulm hingegen richtet sich an Personen, die sich in belastenden Lebenssituationen befinden, jedoch keine psychische Erkrankung im klinischen Sinne aufweisen. Sie bietet Unterstützung bei der Bewältigung von Krisen, Konflikten oder Entscheidungsproblemen und kann sowohl gegenwarts- als auch vergangenheitsorientiert sein. Im Gegensatz zum Coaching kann die Beratung auch Elemente der Fachberatung enthalten, wobei die Berater:innen dann ihr Expertenwissen einbringen.",
            },
        ],
    },
    {
        title: "Beratung Ulm: Was ist der Unterschied zwischen psychologischer Beratung und Psychotherapie?",
        content: [
            {
                type: "text",
                text: "Psychotherapie und psychologische Beratung unterscheiden sich in Zielsetzung, rechtlichem Rahmen und Anwendungsbereich bei der Beratung Ulm.",
            },
            {
                type: "text",
                text: "Psychotherapie ist eine heilkundliche Behandlung, die sich auf die Diagnose und Therapie psychischer Erkrankungen mit Krankheitswert konzentriert, wie z. B. affektive oder Angststörungen. Sie darf nur von approbierten Psychotherapeut:innen durchgeführt werden und wird in der Regel von den gesetzlichen und privaten Krankenkassen übernommen.",
            },
            {
                type: "text",
                text: "Psychologische Beratung hingegen richtet sich an psychisch gesunde Menschen, die Unterstützung bei konkreten Lebensproblemen oder Entscheidungssituationen suchen, etwa bei Beziehungsfragen, beruflichen Veränderungen oder persönlichen Krisen. Beratung ist lösungsorientiert, meist kurzfristig angelegt und darf keine psychischen Störungen behandeln. ",
            },
            {
                type: "text",
                text: "Die Wahl zwischen Psychotherapie und Beratung hängt von der individuellen Situation ab: Liegt eine psychische Erkrankung vor, ist Psychotherapie angezeigt; bei Alltagsproblemen kann eine psychologische Beratung bei der Beratung Ulm hilfreich sein.",
            },
        ],
    },
    {
        title: "Beratung Ulm: Formen von psychologischer Beratung",
        content: [
            {
                type: "text",
                text: "Psychologische Beratung umfasst verschiedene Formen, die je nach Lebenssituation und Anliegen individuell an die beratende Person angepasst werden können. Zu den häufigsten zählen:",
            },
            {
                type: "list",
                listItems: [
                    "Einzelberatung: Fokus auf persönliche Themen wie Entscheidungsfindung, Selbstwert oder Stressbewältigung.",
                    "Paarberatung: Unterstützt Paare bei Kommunikationsproblemen, Konflikten oder Beziehungsfragen.",
                    "Familienberatung: Hilft Familien, ihre Dynamiken zu verstehen und gemeinsam Lösungen zu entwickeln.",
                    "Berufs- und Karriereberatung: Begleitet bei beruflichen Veränderungen, Konflikten am Arbeitsplatz oder Karriereplanung.",
                    "Online-Beratung: Bietet ortsunabhängige Unterstützung über digitale Kanäle wie Videochat oder E-Mail.",
                ],
            },
            {
                type: "text",
                text: "Jede dieser Beratungsformen der Beratung Ulm zielt darauf ab, individuelle Ressourcen zu stärken und neue Perspektiven zu eröffnen. Die Auswahl der passenden Form hängt von den spezifischen Bedürfnissen und Zielen der Ratsuchenden ab.",
            },
        ],
    },
    {
        title: "Beratung Ulm: Warum eine Psycholog:in oder eine Psychotherapeut:in?",
        content: [
            {
                type: "text",
                text: "Psychologische Psychotherapeut:innen sind besonders qualifiziert für psychologische Beratung, da sie über eine fundierte akademische Ausbildung in Psychologie verfügen und eine mehrjährige, staatlich anerkannte Ausbildung in Psychotherapie absolviert haben. Diese umfassende Qualifikation ermöglicht es ihnen, komplexe psychische Prozesse zu verstehen und individuell auf die Bedürfnisse ihrer Klient:innen einzugehen.",
            },
            {
                type: "text",
                text: "Im Rahmen der Beratung können sie auf ein breites Spektrum wissenschaftlich fundierter Methoden zurückgreifen, um Menschen in herausfordernden Lebenssituationen zu unterstützen. Dabei steht bei der Beratung Ulm nicht die Behandlung einer psychischen Erkrankung im Vordergrund, sondern die Förderung von Selbstreflexion, Ressourcenaktivierung und die Entwicklung neuer Perspektiven.",
            },
            {
                type: "text",
                text: "Die Kombination aus tiefgehendem Fachwissen und praktischer Erfahrung macht Psychotherapeut:innen zu besonders kompetenten Ansprechpartner:innen für psychologische Beratung. Sie bieten einen geschützten Raum, in dem Klient:innen ihre Anliegen offen besprechen und gemeinsam Lösungen erarbeiten können.",
            },
        ],
    },
    {
        title: "Beratung Ulm: Ablauf, Terminvereinbarung und Qualifikation",
        content: [
            {
                type: "text",
                text: "Der Ablauf einer psychologischen Beratung beginnt bei der Beratung Ulm mit einem unverbindlichen Erstgespräch, in dem Ihre Anliegen und Ziele besprochen werden. Dieses Kennenlernen dient dazu, eine vertrauensvolle Basis zu schaffen und zu klären, ob die Beratung Ihren Bedürfnissen entspricht. Die Terminvereinbarung erfolgt flexibel, entweder telefonisch, per E-Mail oder über unser Kontaktformular und berücksichtigt selbstverständlich Ihre zeitlichen Möglichkeiten. Beratungen können sowohl persönlich als auch online stattfinden, je nachdem, was für Sie am besten passt. Die Berater:innen unserer Beratung Ulm verfügen über fundierte Ausbildungen in Psychologie und Psychotherapie sowie über spezifische Weiterbildungen in Beratungsmethoden. Durch kontinuierliche Fortbildungen stellen wir sicher, dass unsere Beratung stets auf dem neuesten wissenschaftlichen Stand ist. Unser Ziel ist es, Sie professionell und einfühlsam bei der Bewältigung Ihrer Herausforderungen zu unterstützen.",
            },
        ],
    },
];

export default function BeratungUlm() {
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
                            title={"Psydot® - Beratung in Ulm, Stuttgart und Karlsruhe"}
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
