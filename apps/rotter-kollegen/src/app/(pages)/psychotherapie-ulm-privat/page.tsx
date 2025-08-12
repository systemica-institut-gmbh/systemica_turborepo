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
        title: "Praxis für Psychotherapie Ulm Privat",
        content: [
            {
                type: "text",
                text: "Sie möchten in Ulm eine private Psychotherapie beginnen und aufnehmen? Unsere Praxis Psydot® für Psychologische Psychotherapie in Ulm steht privat versicherte Patient:innen und Selbstzahler:innen offen. In der Regel übernehmen Private Krankenkassen sowie die Beihilfe von Bund und Ländern die Kosten einer psychotherapeutischen Behandlung in unserem Haus vollständig. Die Kostenübernahme kann jedoch je nach gewählten Versicherungstarif variieren. Unser Behandlungsangebot umfasst neben Einzel- und Gruppenpsychotherapie auch beratende und therapeutische Angebote für Paare und Familien. Unser Team besteht aus approbierten Psychotherapeut:innen, die mehrjährige therapeutische Berufserfahrung im ambulanten und stationären Bereich mitbringen. Sie können unsere Leistungen grundsätzlich ohne ärztliche Überweisung in Anspruch nehmen.",
            },
        ],
    },
    {
        title: "Bei welchen Beschwerden in die Praxis für Psychotherapie Ulm Privat?",
        content: [
            {
                type: "text",
                text: "Psychotherapie kann bei allen psychischen Problemen, Herausforderungen und Schwierigkeiten nützlich sein. In unserer Praxis für Psychotherapie Ulm Privat können wir Ihnen bei den folgenden Beschwerden angemessen helfen:",
            },
            {
                type: "list",
                listItems: [
                    "Depressive und manische Störungen",
                    "Trauerbewältigungsstörungen und Trauerbewältigung",
                    "Angst- und Panikstörungen",
                    "Zwangsstörungen",
                    "Erschöpfungs- oder Burnoutproblematiken",
                    "Anorektische und bulimische Störungen",
                    "Sucht- und Abhängigkeitsstörungen",
                    "Posttraumatische Belastungsstörung",
                    "Schlafstörungen und assoziierte Probleme",
                    "Sexuelle Funktionsstörungen",
                    "Interaktions- und Persönlichkeitsstörungen",
                ],
            },
        ],
    },
    {
        title: "Psychotherapeutische Verfahren und Methoden in der Praxis für Psychotherapie Ulm Privat",
        content: [
            {
                type: "text",
                text: "Im Rahmen Ihrer Behandlung bei der Praxis für Psychotherapie Ulm Privat nutzen wir ausschließlich wissenschaftlich anerkannte Verfahren in einem integrativen Ansatz. Unser Behandlerteam besteht aus Psychotherapeut:innen mit den Verfahrenskunden in  Verhaltenstherapie, Systemischer Therapie, Hypno- und Schematherapie.",
            },
            {
                type: "text",
                text: "Im Rahmen einer verhaltenstherapeutischen Behandlung werden die therapeutischen Ansätze explizit an Ihren psychischen Symptomen und Problembereichen orientiert. So entwickeln Patient:in und Psychotherapeut:in ein gemeinsames Problemverständnis und ein hypothetisches Modell zur Erklärung psychischer Symptome. Kognitive Ansätze umfassen das Herausarbeiten von dysfunktionalen Grundannahmen und die Modifikation und Umstrukturierung auftretender belastender Gedanken. Weitere Methoden umfassen unteranderem die Exposition, insbesondere bei Angsterkrankungen, sowie Rollenspiele zur Erprobung von alternativen Verhalten.",
            },
            {
                type: "text",
                text: "Bei der systemischen Therapie legen wir in der Praxis für Psychotherapie Ulm Privat einen Schwerpunkt auf die sozialen Bezüge ihrer psychischen Symptomatik. So werden sich Patient:in und Therapeut:in insbesondere die Funktionalität psychischer Beschwerden näher anschauen und in ein weites Beziehungsgefüge aus Interaktion und Kommunikation mit anderen stellen. Hierzu werden Symptome konsequent als Lösungsversuche einer schwierigen Problematik gewertet. Systemische Techniken umfassen die Externalisierung und Greifbarmachung von Gefühlen und schwierigen Anteilen, als auch die Arbeit mit dem Systembrett. Es ist auch möglich, dass wichtige Bezugspersonen in die Behandlung integriert werden.",
            },
            {
                type: "text",
                text: "Hypnotherapie ist ein psychotherapeutisches Verfahren in der Praxis für Psychotherapie Ulm Privat, bei dem durch gezielte Suggestionen ein entspannter Trancezustand bei Patient:innen herbeigeführt wird. In diesem Zustand ist die Aufmerksamkeit nach innen gerichtet, wodurch der Zugang zu unbewussten Ressourcen erleichtert wird. Hypnotherapie kann helfen, Ängste zu reduzieren, Schmerzen zu lindern, Verhaltensänderungen zu fördern und das psychische Wohlbefinden zu steigern. Die Patient:in bleibt dabei stets bei Bewusstsein und behält die Kontrolle über sich selbst.",
            },
            {
                type: "text",
                text: "Die Schematherapie konzeptualisieren wir in der Praxis für Psychotherapie Ulm Privat als ein integratives psychotherapeutisches Verfahren, das Elemente der kognitiven Verhaltenstherapie, Bindungstheorie, Gestalttherapie und der psychoanalytischen Therapie kombiniert. Sie wurde von Jeffrey E. Young entwickelt, um tief verwurzelte, dysfunktionale Schemata zu identifizieren und zu modifizieren. Diese Schemata entstehen oft in der Kindheit durch unerfüllte oder frustrierte emotionale Grundbedürfnisse. Ziel der Schematherapie ist es, diese Muster zu erkennen, zu verstehen und durch alternative und bessere Denk- und Verhaltensweisen zu ersetzen, um das allgemeine Wohlbefinden zu verbessern.",
            },
        ],
    },
    {
        title: "Wie werde ich in der Praxis für Psychotherapie Ulm Privat aufgenommen?",
        content: [
            {
                type: "text",
                text: "Falls Sie eine ambulante systemische Behandlung in unserer Praxis für Psychotherapie Ulm Privat wünschen, können Sie sowohl per Kontaktformular als auch telefonisch die Aufnahme als Neupatient:in oder -klient:in beantragen. Wir vermitteln Ihnen zeitnah einen Termin bei unseren Psychotherapeut:innen. Nach erfolgreicher Terminvereinbarung finden sogenannte probatorische Sitzungen statt. Das Ziel dieser Sitzungen ist die Durchführung von Anamnese und Testdiagnostik aufgrund derer die Psychotherapeut:in weitere Impulse für die Behandlung erhält. Im Rahmen der ersten Sitzungen haben Sie auch die Möglichkeit zu prüfen, ob Sie eine vertrauensvolle Beziehung zu Ihrer Psychotherapeut:in aufbauen konnten und Sie beide sich eine Zusammenarbeit vorstellen können. In der Regel sind für die Sitzungen im Rahmen der probatorischen Phase als auch für die nächsten 24 Sitzungen der Kurzzeittherapie keine Genehmigung Ihrer Privaten Krankenkasse oder Beihilfe notwendig. Psychotherapeutische Sitzungen dauern ca. 50 Minuten und finden ca. einmal pro Woche statt.",
            },
        ],
    },
];

export default function PsychotherapieUlmPrivat() {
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
