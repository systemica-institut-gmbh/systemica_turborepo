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
        title: "Coach Karlsruhe: Was ist ein Coaching?",
        content: [
            {
                type: "text",
                text: "Als Coaching bezeichnet man einen individuell abgestimmten und strukturierten Prozess, bei dem der Coach Karlsruhe Andere dabei unterstützt, persönliche oder berufliche Herausforderungen zu bewältigen und ihre Ziele zu erreichen. Coach und Coachee haben dabei eine vertrauensvolle Beziehung, damit der Coach durch gezielte Fragen und Methoden beim Coachee Ressourcen und Kraftquellen aktivierten kann, sodass dieser sich befähigt fühlt eigene Lösungen zu entwickeln und Entscheidungen zu treffen. Coaching fokussiert daher die Förderung von Selbstreflektion, Selbstwirksamkeit und Eigenstärke. Üblicherweise findet ein Coaching in verschiedenen Lebensbereichen, etwa im Beruf, bei persönlichen Krisen oder der Weiter- und Neuentwicklung von Fähigkeiten Anwendung. Im Gegensatz zu einer Beratung oder einer Psychotherapie gibt der Coach keine direkten Lösungen vor, sondern begleitet Klient:innen lediglich dabei, eigene Wege zu finden und zu verfolgen. Der Coaching-Prozess folgt dabei meist einem strukturierten Prozess: zu Beginn steht das Erstgespräch, in welche Ziele definiert werden, dann die Arbeitsphase und dann die Abschluss- und Evaluationsphase. Qualifizierte Coaches verfügen über mehrjährige zertifizierte Aus- und Weiterbildungen, was eine professionelle und zielgerichtete Begleitung gewährleistet. So unterstützt unser Coach Karlsruhe effektiv bei der persönlichen und beruflichen Weiterentwicklung.",
            },
        ],
    },
    {
        title: "Coach Karlsruhe: Formen von Coaching",
        content: [
            {
                type: "text",
                text: "Coaching viele Themenfelder adressieren, sodass sich Ziele und Kontext durch den Coach Karlsruhe unterscheiden können. Im Kontext Beruf unterstützt Business-Coaching vor allem Führungskräfte und Leitungspersonen oder Teams bei der Entwicklung von Strategien und der Verbesserung von ungünstig empfundenen Arbeitsprozessen. Karriere-Coaching hilft Einzelpersonen, berufliche Ziele für sich zu definieren und Karrierewege zu operationalisieren. Life-Coaching konzentriert sich auf die persönliche Entwicklung und das Verfolgen eigener Lebensziele durch Coachees, während Gesundheits-Coaching auf die Förderung von Gesundheit, Wohlbefinden und Lebenszufriedenheit abzielt. Systemisches Coaching betrachtet den Coachee im Kontext seiner sozialen Beziehungen, wie beispielsweise dem Paar oder der Familie. Weitere spezialisierte Formen sind unter anderem Mental-Coaching zur Stärkung der mentalen Leistungsfähigkeit und Konflikt-Coaching zur Lösung von Spannungen in zwischenmenschlichen Beziehungen. Die Wahl des passenden Formats für ein Coaching hängt von den individuellen Bedürfnissen und Zielen ab, die Coachees mitbringen.",
            },
        ],
    },
    {
        title: "Coach Karlsruhe: Wobei kann ein Coaching helfen?",
        content: [
            {
                type: "text",
                text: "Coaching ist bei Entscheidungsfindungen, Konflikten, Stressreduktion, Karriereplanung und der Entwicklung von Führungskompetenzen hilfreich. Typische Anliegen im Zuge eines Coachings bei unserem Coach Karlsruhe sind wachsende Unzufriedenheit im Job, Ängste und Unsicherheit Veränderungen anzugehen oder das Bedürfnis das persönliche Wachstum zu fördern. Im Coachingprozess reflektieren Klient:innen ihre Ausgangssituation, entdecken neue Möglichkeitsräume und entwickeln selbstständig Lösungen. Durch gezielte Fragen und Methoden fördert der Coach Selbstreflektion, stärkt die Selbstverantwortung und aktiviert vorhandene Kraftquellen. Dies führt zu mehr Klarheit, Motivation und Handlungskompetenz, wodurch nachhaltige Veränderungen ermöglicht werden. Coaching wirkt somit als Triebmotor für die eigene Entwicklung und das erreichen von Zielen außerhalb des Gesundheitssystems.",
            },
        ],
    },
    {
        title: "Coach Karlsruhe: Warum eine Psycholog:in oder eine Psychotherapeut:in?",
        content: [
            {
                type: "text",
                text: "Eine Psycholog:in oder Psychotherapeut:in ist besonders fürs Coaching geeignet, da sie den Goldstandard in der Ausbildung in Gesprächsführung mit bringt. Durch unsere psychologisch-psychotherapeutische Aus- und Weiterbildung verfügen wir über diagnostische Fähigkeiten, um Bedürfnisse von Coachees präzise zu erfassen und angemessene Interventionen auszuwählen. Unsere Erfahrungen und therapeutische Techniken fördern eine tiefgehende Reflektion und nachhaltige Verhaltensänderungen. Zusätzlich ist unser klinisch ausgebildeter Coach Karlsruhe in der Lage im Notfall bedarfsgerechte therapeutische Unterstützung und eine psychotherapeutische Behandlung anzubieten. Die Kombination aus klinischer Ausbildung und praktischer Erfahrung ermöglicht es Psycholog:innen und Psychotherapeut:innen, Coaching-Prozesse effektiv und wirksam zu gestalten.",
            },
        ],
    },
    {
        title: "Coach Karlsruhe: Ablauf, Terminvereinbarung und Qualifikation",
        content: [
            {
                type: "text",
                text: "Ein Coaching durch unseren Coach Karlsruhe bei Psydot® beginnt mit einem ersten Kennenlerngespräch, in dem Anlass, Anliegen, Auftrag und Ziele besprochen werden. Das Erstgespräch dient dazu, Vertrauen aufzubauen und zu prüfen, ob eine wechselseitige Zusammenarbeit möglich und gewünscht ist. Anschließend vereinbaren wir individuelle Coaching-Sitzungen, die in der Regel etwa 50 Minuten dauern und meist in mehrwöchigem Abstand stattfinden. Die Terminvereinbarung erfolgt unkompliziert per E-Mail oder Telefon. Unsere psychologischen Coaches verfügen über fundierte Ausbildungen als Psychologische Psychotherapeut:innen, was eine wissenschaftliche und exzellente Begleitung gewährleistet. So unterstützen wir Sie effektiv bei Ihrer persönlichen oder beruflichen Weiterentwicklung.",
            },
            {
                type: "text",
                text: "Ein qualifizierter Coach Karlsruhe kann Sie dabei unterstützen, Klarheit zu gewinnen, Ziele zu erreichen und persönliche sowie berufliche Herausforderungen zu meistern. ",
            },
        ],
    },
];

export default function CoachKarlsruhe() {
    return (
        <>
            <div className={"container mx-auto px-8 sm:px-14 lg:px-16"}>
                <div className={"mx-auto my-10 grid gap-10 overflow-x-hidden lg:px-10"}>
                    {sections.slice(0, 3).map((section, idx) => (
                        <Content key={idx} title={section.title} content={section.content} />
                    ))}
                </div>
            </div>
            <div className={"bg-[--accent]"}>
                <div className={"container mx-auto px-8 sm:px-14 lg:px-16"}>
                    <div className={"mx-auto my-10 lg:px-10"}>
                        <Banner
                            title={"Psydot® - Coaching in Ulm, Stuttgart und Karlsruhe"}
                            subtitle={"Coaching gemeinsam gestalten"}
                            description={
                                "Unser Team aus Psycholog:innen und Psychotherapeut:innen bietet passgenaue und individuell auf Sie zugeschnittene Coachings."
                            }
                            buttonText={"Zur Terminvereinbarung"}
                            buttonUrl={"Zu Psydot®"}
                        />
                    </div>
                </div>
            </div>
            <div className={"container mx-auto px-8 sm:px-14 lg:px-16"}>
                <div className={"mx-auto my-10 grid gap-10 overflow-x-hidden lg:px-10"}>
                    {sections.slice(3).map((section, idx) => (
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
