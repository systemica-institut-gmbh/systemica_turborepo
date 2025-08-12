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
        title: "Praxis für Psychologe Ulm",
        content: [
            {
                type: "text",
                text: "Ihre Suche nach Psychologe Ulm war erfolgreich. Unsere Praxis Psydot® für Psychologische Psychotherapie in Ulm steht Privatpatient:innen und Selbstzahler:innen zur Verfügung. Im Regelfall übernehmen Private Krankenkassen sowie die Beihilfe von Bund und Ländern die Kosten einer Psychotherapiebehandlung bei uns komplett. Die Kostenübernahme kann jedoch je nach gewähltem und individuellem Versicherungstarif variieren. Bitte fragen Sie hierzu Ihre Versicherung an. Unser Behandlungsangebot umfasst neben Einzel- und Gruppenpsychotherapie auch Beratung und Therapie für Familien und Paarbeziehungen. Unser Team besteht aus approbierten Psychotherapeut:innen, die mehrjährige therapeutische Berufserfahrung sowohl in der Klinik als auch im ambulanten Bereich mitbringen. Selbstverständlich können Sie unsere Leistungen ohne ärztliche Überweisung in Anspruch nehmen.  ",
            },
        ],
    },
    {
        title: "Psychologe Ulm: Bei welchen Beschwerden?",
        content: [
            {
                type: "text",
                text: "Psychotherapie kann Ihnen bei einer Vielzahl von psychischen Beschwerden und Symptomen weiterhelfen. In unserer Praxis für Psychologe Ulm können wir Ihnen unteranderem bei folgenden Beschwerden eine Hilfestellung leisten:",
            },
            {
                type: "list",
                listItems: [
                    "Affektive Störungen: Dazu zählen depressive Verstimmungen, manische Episoden und bipolare Erkrankungen.",
                    "Trauerverarbeitung und Verlustbewältigung: Begleitung bei anhaltender Trauer und Schwierigkeiten im Umgang mit Verlusten.",
                    "Angststörungen und Phobien: Behandlung von generalisierter Angst, Panikattacken und spezifischen Phobien.",
                    "Zwangserkrankungen: Hilfe bei zwanghaften Gedanken und Handlungen, auch bekannt als Zwangsneurosen.",
                    "Erschöpfungszustände und Burnout-Syndrom: Unterstützung bei chronischer Müdigkeit, emotionaler Erschöpfung und Stressfolgestörungen.",
                    "Essstörungen: Therapie bei Magersucht (Anorexie), Ess-Brech-Sucht (Bulimie) und Binge-Eating-Störung.",
                    "Abhängigkeitserkrankungen: Behandlung von substanzbezogenen Abhängigkeiten und Verhaltenssüchten.",
                    "Posttraumatische Belastungsreaktionen: Begleitung nach traumatischen Erlebnissen, wie Unfällen oder Gewalterfahrungen.",
                    "Schlafstörungen in der Praxis für Psychologe Karlsruhe: Hilfe bei Ein- und Durchschlafproblemen, Insomnie und anderen Schlafbeeinträchtigungen.",
                    "Sexuelle Funktionsstörungen: Beratung und Therapie bei Libidoverlust, Erektionsstörungen und anderen sexuellen Problemen.",
                    "Persönlichkeitsstörungen: Unterstützung bei Borderline-Störung, narzisstischer Persönlichkeitsstörung und anderen interaktionellen Schwierigkeiten.",
                ],
            },
        ],
    },
    {
        title: "Psychotherapeutische Verfahren und Methoden in der Praxis für Psychologe Ulm ",
        content: [
            {
                type: "text",
                text: "Alle Psychotherapeut:innen der Praxis für Psychologe Ulm sind integrativ in wissenschaftlich anerkannten psychotherapeutischen Verfahren ausgebildet und sind daher mit den folgenden Verfahren und Techniken vertraut: Verhaltenstherapie, Systemischer Therapie, Hypnotherapie, EMDR und Schematherapie.",
            },
            {
                type: "text",
                text: "Bei der Verhaltenstherapie werden werden wir uns explizit an Ihren psychischen Symptomen und Problembereichen orientieren. Um ein geteiltes Problemverständnis zu erreichen, werden wir gemeinsam ein hypothetisches Bedingungsmodell zur Erklärung Ihrer psychischer Symptome entwickeln. Kognitive Techniken umfassen das Herausarbeiten von irrationalen und ungünstigen Grundannahmen sowie das Umstrukturieren und Modifizierend automatisch auftretender belastender Gedanken. Weitere Methoden umfassen unteranderem die Exposition bei ängstlichem Erleben und Verhalten, sowie gemeinsame Rollenspiele zur Erprobung von alternativen und neuem Verhalten.",
            },
            {
                type: "text",
                text: "Bei der systemischen Therapie legen wir in der Praxis für Psychologe Ulm einen Schwerpunkt auf die sozialen Kontext innerhalb dessen sich Ihre Symptomatik zeigt. So werden wir uns gemeinsam die Funktionalität Ihrer psychischer Beschwerden anschauen und in ein soziales Beziehungsgefüge aus Interaktion und Kommunikation mit anderen stellen. Häufig findet sich, dass beispielsweise depressives Erleben und Verhalten Andere Systemmitglieder:innen zu etwas auffordert (bspw. Unterstützung). Systemische Techniken umfassen die Externalisierung und Greifbarmachung schwieriger Gefühle und Ego-States, als auch die Arbeit mit dem Familienbrett. Sofern gewünscht und fachlich indiziert, können wichtige Bezugspersonen in die Behandlung integriert werden.",
            },
            {
                type: "text",
                text: "Hypnotherapie ist ein psychotherapeutisches Verfahren in der Praxis für Psychologe Ulm, bei dem die Psychotherapeut:in über Suggestionen Patient:innen einen angenehmen Trancezustand herbeiführt und Kontakt mit dem Unbewussten aufnimmt. In diesem Zustand ist die Aufmerksamkeit nach innen gerichtet, wodurch der Zugang zu eigenen verdeckten Ressourcen möglich wird. Hypnotherapie kann helfen, Ängste und Schmerzen zu lindern, neues Verhalten zu bahnen und das Wohlbefinden zu steigern. Die Patient:in bleibt dabei stets bei Bewusstsein und behält die Kontrolle über den eigenen Körper.",
            },
            {
                type: "text",
                text: "Bei der Schematherapie in der Praxis für Psychologe Ulm bündeln wir verschiedene Elemente der kognitiven Verhaltenstherapie, der Bindungstheorie, der Gestalttherapie und der psychoanalytischen Therapie. Ursprünglich wurde die Schematherapie von Jeffrey E. Young entwickelt, um tief verwurzelte, problemunterhaltende Schemata zu identifizieren und zu verändern. Schemata entstehen dabei häufig in der ersten Lebensphase durch die Frustration oder die Nichtbefriedigung zentraler Beziehungsbedürfnisse. Ziel der Schematherapie ist es, diese Schemata wahrzunehmen, einzuordnen und durch andere günstigere Denk- und Verhaltensweisen zu ersetzen, um das allgemeine Wohlbefinden zu verbessern.",
            },
            {
                type: "text",
                text: "Unsere Praxis bietet Ihnen eine individuelle und ganzheitliche psychotherapeutische Betreuung, die auf Ihre persönlichen Bedürfnisse und Lebensumstände abgestimmt ist. Für weitere Informationen oder zur Terminvereinbarung stehen wir Ihnen gerne zur Verfügung.",
            },
        ],
    },
    {
        title: "Wie werde ich in der Praxis für Psychologe Ulm aufgenommen?",
        content: [
            {
                type: "text",
                text: "Falls Sie eine ambulante Psychotherapiebehandlung in unserer Praxis für Psychologe Ulm wünschen, können Sie entweder per Kontaktformular oder telefonisch die Aufnahme als Neupatient:in oder -klient:in beantragen. Unsere Psychotherapeut:innen melden sich zeitnah bei Ihnen, um mit Ihnen einen Termin zu vereinbaren. Nach erfolgreicher Terminvereinbarung finden zunächst sogenannte probatorische Sitzungen statt. Das Ziel dieser Sitzungen ist die anamnestische Ursachenforschung aufgrund derer die Psychotherapeut:in weitere Impulse für die Behandlung erhält. Im Rahmen der ersten Sitzungen haben Sie auch die Möglichkeit zu prüfen, ob Sie Ihrer Psychotherapeut:in vertrauen und mit Ihr an Ihrer Problematik arbeiten möchten. In der Regel sind für die Sitzungen im Rahmen der probatorischen Phase als auch für die nächsten 24 Sitzungen der Kurzzeittherapie keine Genehmigung Ihrer Privaten Krankenkasse oder Beihilfe notwendig. Psychotherapiesitzungen finden ca. einmal pro Woche statt und dauern in der Regel etwa 50 Minuten.",
            },
        ],
    },
];

export default function PsychologeUlm() {
    return (
        <>
            <div className={"container mx-auto px-8 sm:px-14 lg:px-16"}>
                <div className={"mx-auto my-10 grid gap-10 overflow-x-hidden lg:px-10"}>
                    {sections.slice(0, 2).map((section, idx) => (
                        <Content key={idx} title={section.title} content={section.content} />
                    ))}
                </div>
            </div>
            <div className={"bg-[--accent]"}>
                <div className={"container mx-auto px-8 sm:px-14 lg:px-16"}>
                    <div className={"mx-auto my-10 lg:px-10"}>
                        <Banner
                            title={"Psydot® - Psychotherapeutische Privatpraxis in Ulm, Stuttgart und Karlsruhe"}
                            subtitle={"Psychotherapie, Beratung und Coaching gemeinsam gestalten"}
                            description={
                                "Unser Behandlungsteam aus Psychotherapeut:innen bietet Privatversicherten und Selbstzahler:innen schnelle Hilfe bei psychischen Problemen und Schwierigkeiten."
                            }
                            buttonText={"Zur Terminvereinbarung"}
                            buttonUrl={"Zu Psydot®"}
                        />
                    </div>
                </div>
            </div>
            <div className={"container mx-auto px-8 sm:px-14 lg:px-16"}>
                <div className={"mx-auto my-10 grid gap-10 overflow-x-hidden lg:px-10"}>
                    {sections.slice(2).map((section, idx) => (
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
