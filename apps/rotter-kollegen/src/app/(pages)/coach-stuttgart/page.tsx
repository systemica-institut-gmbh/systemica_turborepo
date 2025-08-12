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
        title: "Coach Stuttgart: Was ist ein Coaching?",
        content: [
            {
                type: "text",
                text: "Coaching bei unserem Coach Stuttgart folgt einem durch den Coach individuell-strukturierten Prozess und unterstützt Menschen dabei persönliche oder berufliche Herausforderungen erfolgreich zu meistern und zu lösen. Coach und Coachee teilen dabei eine vertrauensvolle Arbeitsbeziehung, wobei der Coachee durch gezielte Fragen und Methoden inhärente Ressourcen aktivieren kann, um neue Lösungen für die Problemstellung zu entwickeln und Entscheidungen zu treffen. Coaching fördert die Entwicklung von Selbstreflexion, Selbstwirksamkeit und Selbstverantwortung. Coaching findet Anwendung in vielen Lebensbereichen, etwa beim Wunsch nach beruflicher Veränderung, Krisen oder einfach der  Weiterentwicklung eigener Fähigkeiten. Im Gegensatz zur Beratung oder Therapie erhält der Coachee keine direkten Lösungen, sondern wird prozessual dabei begleitet eigene Lösungswege zu finden. Der Prozess des Coachings folgt dabei meist den folgenden Phasen: vom Erstgespräch über die Definition zu Zielen, zur Arbeitsphase zur Abschlussphase. Qualifizierte Coaches verfügen über eine zertifizierte Ausbildung im Bereich der Gesprächsführung, was eine professionelle und zielführende Begleitung gewährleistet. So unterstützt unser Coach Stuttgart erfolgreich bei der persönlichen und beruflichen Weiterentwicklung.",
            },
        ],
    },
    {
        title: "Coach Stuttgart: Formen von Coaching",
        content: [
            {
                type: "text",
                text: "Coaching gibt es in vielen Formaten, die sich je nach Beratungskontext und Zielen durch den Coach Stuttgart unterscheiden. Im beruflichen Kontext unterstützt Business-Coaching vor allem Leitungskräfte in Verantwortung und Teams bei der Entwicklung neuer Strategien und effizienter Arbeitsprozesse. Karriere-Coaching hilft Aufsteiger:innen, berufliche Ziele zu definieren und Karrierewege gegeneinander abzuwägen und zu planen. Life-Coaching konzentriert sich auf die persönliche Entwicklung und das Verfolgen eigener Lebensziele, während Gesundheits-Coaching auf die Förderung der Gesundheit und der Entwicklung eines gesunden Lebensstils abzielt. Systemisches Coaching betrachtet den Coachee im sozialen Kontext, also im Rahmen seiner Bezugspersonen, Kolleg:innen und Freunde. Weitere spezialisierte Formen sind unter anderem Mental-Coaching zur Stärkung der mentalen und kognitiven Leistung sowie Konflikt-Coaching zur Überwindung von Reibungen und Spannungen. Die Wahl des passenden Coachingformats hängt immer von den Bedürfnissen des Coachees ab.",
            },
        ],
    },
    {
        title: "Coach Stuttgart: Wobei kann ein Coaching helfen?",
        content: [
            {
                type: "text",
                text: "Coaching ist auf der Suche nach Entscheidungen, der Lösung von Konflikten, der Bewältigung von Stress, der Planung der eigenen Karriere und der Entwicklung von Leitungskompetenzen hilfreich. Typische Anliegen zur Aufnahme eines Coachings bei unserem Coach Stuttgart sind daher Jobunzufriedenheit, Veränderungsängste oder das Bedürfnis nach individuellem Wachstum. Im Coachingprozess reflektieren Klient:innen ihre Ausgangssituation, entdecken neue Perspektiven und entwickeln angemessene Lösungen für Ihre eigenen Probleme und Schwierigkeiten. Durch gezielte Fragen und Methoden fördert der Coach die Eigenreflexion, unterstützt die Eigenverantwortung und aktiviert Selbstressourcen. Dies führt zu mehr Klarheit, Motivation und Handlungskompetenz, wodurch nachhaltige Veränderungen möglich werden. Coaching kann somit der eigenen Zielerreichung und Weiterentwicklung dienen.",
            },
        ],
    },
    {
        title: "Coach Stuttgart: Warum eine Psycholog:in oder eine Psychotherapeut:in?",
        content: [
            {
                type: "text",
                text: "Eine Psycholog:in oder Psychotherapeut:in hat eine fundierte Ausbildung und Erkenntnisse über menschliches Erleben und Verhalten, was ihn oder sie zu einem besonders qualifizierten Coach und Begleiter:in macht. Durch unsere psychologische Weiterbildung verfügen wir über diagnostisch-anamnestische Fähigkeiten, um individuelle Bedürfnisse präzise zu erfassen und zielführende und adäquate Interventionen auszuwählen. Unsere Erfahrung in der Gesprächsführung fördert die Reflektionsbereitschaft und -fähigkeit und ermöglicht nachhaltige Verhaltensänderungen. Zudem erkennt unserer psychologischer Coach Stuttgart, wenn psychotherapeutische Unterstützung notwendig ist, und kann entsprechend handeln und Notfall auch eine symptombezogene Psychotherapiebehandlung anbieten. Die Kombination aus wissenschaftlicher Kompetenz und praktischer Erfahrung ermöglicht es Psycholog:innen und Psychotherapeut:innen den Prozess des Coachings gewissenhaft, zuverlässig und effizient zu gestalten.",
            },
        ],
    },
    {
        title: "Coach Stuttgart: Ablauf, Terminvereinbarung und Qualifikation",
        content: [
            {
                type: "text",
                text: "Ein Coaching durch unseren Coach Stuttgart bei Psydot® kann mit einem unverbindlichen Erstgespräch beginnen, in dem wir Ihr Anliegen beleuchten und einen individuellen Fahrplan festlegen. Das Erstgespräch dient dazu Ihnen die Möglichkeit zu geben Vertrauen zu fassen und eine Arbeitsbeziehung aufzubauen. Anschließend vereinbaren wir in Absprache und nach Wunsch weitere Coachingsitzungen, die in der Regel etwa 50 Minuten dauern und in festen Abständen stattfinden. Die Terminvergabe kann einfach per E-Mail oder Telefon erfolgen. Unsere Coaches sind als Psychologische Psychotherapeut:innen hervorragend qualifiziert, was eine ideale und zuverlässige Begleitung gewährleistet. So unterstützen wir Sie effektiv bei Ihrer persönlichen und beruflichen Weiterentwicklung.",
            },
            {
                type: "text",
                text: "Ein qualifizierter Coach Stuttgart kann Sie dabei unterstützen, Klarheit zu gewinnen, Ziele zu erreichen und persönliche sowie berufliche Herausforderungen zu meistern.",
            },
        ],
    },
];

export default function CoachStuttgart() {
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
