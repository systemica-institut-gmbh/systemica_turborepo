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
        title: "Coach Ulm: Was ist ein Coaching?",
        content: [
            {
                type: "text",
                text: "Coaching ist ein strukturierter, individueller Prozess, bei dem der Coach Ulm Menschen dabei unterstützt, persönliche und berufliche Herausforderungen zu bewältigen und ihre Ziele zu erreichen. In einer vertrauensvollen Zusammenarbeit zwischen Coach und Coachee werden durch gezielte Fragen und Methoden eigene Ressourcen aktiviert, um Lösungen zu entwickeln und Entscheidungen zu treffen. Der Fokus im Coaching liegt auf der Förderung von Selbstreflexion, Selbstwirksamkeit und Eigenverantwortung. Coaching findet Anwendung in verschiedenen Lebensbereichen, etwa bei beruflichen Veränderungen, persönlichen Krisen oder der Weiterentwicklung von Fähigkeiten. Im Gegensatz zur Beratung oder Therapie gibt der Coach keine direkten Lösungen vor, sondern begleitet Klient:innen dabei, eigene Wege zu finden. Der Coaching-Prozess folgt meist klaren Phasen: vom Erstgespräch über Zieldefinition und Arbeitsphase bis zum Abschluss. Qualifizierte Coaches verfügen über fundierte Ausbildungen und Zertifizierungen, was eine professionelle und zielgerichtete Begleitung gewährleistet. So unterstützt unser Coach Ulm effektiv bei der persönlichen und beruflichen Weiterentwicklung.",
            },
        ],
    },
    {
        title: "Coach Ulm: Formen von Coaching",
        content: [
            {
                type: "text",
                text: "Coaching existiert in vielfältigen Formen, die sich je nach Zielsetzung und Kontext durch den Coach Ulm unterscheiden. Im beruflichen Bereich unterstützt Business-Coaching vor allem Führungskräfte und Teams bei der Entwicklung von Strategien und der Verbesserung von Arbeitsprozessen. Karriere-Coaching hilft Einzelpersonen, berufliche Ziele zu definieren und Karrierewege zu planen. Life-Coaching konzentriert sich auf die persönliche Entwicklung und das Verfolgen der Lebensziele durch Coachees, während Gesundheits-Coaching auf die Förderung von Wohlbefinden und einen gesunden Lebensstilen abzielt. Systemisches Coaching betrachtet den Coachee im Kontext seiner sozialen Beziehungen und Strukturen. Weitere spezialisierte Formen sind unter anderem Mental-Coaching zur Stärkung der mentalen Leistungsfähigkeit und Konflikt-Coaching zur Lösung zwischenmenschlicher Spannungen. Die Wahl der passenden Coaching-Form hängt von den individuellen Bedürfnissen und Zielen ab",
            },
        ],
    },
    {
        title: "Coach Ulm: Wobei kann ein Coaching helfen?",
        content: [
            {
                type: "text",
                text: "Coaching ist bei Entscheidungsfindungen, Konfliktlösungen, Stressbewältigung, Karriereplanung und der Entwicklung von Führungskompetenzen hilfreich. Typische Anliegen im Zuge eines Coachings bei unserem Coach Ulm sind Unzufriedenheit im Job, Unsicherheit bei Veränderungen oder das Bedürfnis nach persönlichem Wachstum. Im Coachingprozess reflektieren Klient:innen ihre Situation, entdecken neue Perspektiven und entwickeln eigenständig Lösungen. Durch gezielte Fragen und Methoden fördert der Coach Selbstreflexion, stärkt die Eigenverantwortung und aktiviert vorhandene Ressourcen. Dies führt zu mehr Klarheit, Motivation und Handlungskompetenz, wodurch nachhaltige Veränderungen ermöglicht werden. Coaching wirkt somit als Katalysator für persönliche Entwicklung und Zielerreichung außerhalb des medizinischen Gesundheits- und Krankheitssystems.",
            },
        ],
    },
    {
        title: "Coach Ulm: Warum eine Psycholog:in oder eine Psychotherapeut:in?",
        content: [
            {
                type: "text",
                text: "Eine Psycholog:in oder Psychotherapeut:in bringt fundierte Fachkenntnisse über menschliches Erleben und Verhalten mit, was ihn oder sie zu einem besonders qualifizierten Coach macht. Durch unsere Ausbildung verfügen wir über diagnostische Fähigkeiten, um individuelle Bedürfnisse präzise zu erfassen und angemessene Interventionen auszuwählen. Unsere Erfahrung in der Gesprächsführung fördert eine tiefgehende Reflexion und nachhaltige Verhaltensänderungen. Zudem erkennt unserer psychologischer Coach Ulm, wenn therapeutische Unterstützung erforderlich ist, und kann entsprechend handeln und im Fall der Fälle eine klinische und symptomorientierte Behandlung anbieten. Die Kombination aus wissenschaftlicher Kompetenz und praktischer Erfahrung ermöglicht es Psycholog:innen und Psychotherapeut:innen, Coaching-Prozesse effektiv und verantwortungsvoll zu gestalten.",
            },
        ],
    },
    {
        title: "Coach Ulm: Ablauf, Terminvereinbarung und Qualifikation",
        content: [
            {
                type: "text",
                text: "Ein Coaching durch unseren Coach Ulm bei Psydot® beginnt mit einem unverbindlichen Erstgespräch, in dem wir gemeinsam Ihre Anliegen und Ziele besprechen. Dieses Kennenlernen dient dazu, Vertrauen aufzubauen und zu prüfen, ob die Chemie wechselseitig stimmt. Anschließend vereinbaren wir individuelle Coaching-Sitzungen, die in der Regel etwa 50 Minuten dauern und in festen Abständen stattfinden. Die Terminvereinbarung erfolgt unkompliziert per E-Mail oder Telefon. Unsere Coaches verfügen über fundierte Ausbildungen als Psychologische Psychotherapeut:innen, was eine professionelle und zielgerichtete Begleitung gewährleistet. So unterstützen wir Sie effektiv bei Ihrer persönlichen und beruflichen Weiterentwicklung.",
            },
            {
                type: "text",
                text: "Ein qualifizierter Coach Ulm kann Sie dabei unterstützen, Klarheit zu gewinnen, Ziele zu erreichen und persönliche sowie berufliche Herausforderungen zu meistern.",
            },
        ],
    },
];

export default function CoachUlm() {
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
