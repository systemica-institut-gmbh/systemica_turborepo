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
        title: "Praxis für Psychologe Stuttgart",
        content: [
            {
                type: "text",
                text: "Ihre Suche nach Psychologe Stuttgart hat ein Ende gefunden. Wir begrüßen Sie herzlich in unserer Privatpraxis Psydot®. Unsere therapeutischen Angebote richten sich an Privatversicherte und Selbstzahlende. In der Regel übernehmen Private Versicherungen und die Beihilfe von Bund und Ländern die Kosten für eine psychotherapeutische Behandlung in unserer Privatpraxis vollständig. Bitte beachten Sie jedoch, dass die Kostenübernahme auch von Ihrem individuellem Versicherungstarif abhängig sein kann, sodass  wir empfehlen, dass Sie sich vorab bei Ihrer Versicherung über die genauen Konditionen informieren. Unser Leistungsspektrum umfasst wissenschaftlich fundierte Einzel- und Gruppentherapien sowie Familien- und Paarberatung sowie -therapie. Unser Team besteht aus approbierten Psychotherapeut:innen mit langjähriger Erfahrung in Kliniken und im ambulanten Bereich. Für die Inanspruchnahme unserer Leistungen benötigen Sie keine ärztliche Überweisung.",
            },
        ],
    },
    {
        title: "Psychologe Stuttgart: Bei welchen Beschwerden?",
        content: [
            {
                type: "text",
                text: "Psychotherapie kann dabei helfen seelische Belastungen hinter sich zu lassen und das psychische Wohlbefinden zu stärken. In unserer Praxis für Psychologe Stuttgart helfen wir Ihnen bei den folgenden Symptomatiken weiter:",
            },
            {
                type: "list",
                listItems: [
                    "Affektive Störungen: Dazu zählen depressive Verstimmungen, manische Episoden und bipolare affektive Störungen, die durch wechselhafte Stimmungslagen gekennzeichnet sind.",
                    "Trauer und Verlust: Begleitung bei anhaltender Trauer nach Verlusterfahrung, Verlustbewältigung und Schwierigkeiten im Umgang mit einschneidenden und belastenden Lebensereignissen.",
                    "Angststörungen und Phobien: Behandlung von generalisierten Angstzuständen, Panikattacken und spezifischen Phobien, wie z. B. soziale Ängste oder Höhenängste.",
                    "Zwangsstörungen: Hilfe bei zwanghaften Gedanken und Handlungen, auch bekannt als Zwangsneurosen.",
                    "Erschöpfungszustände und Burnout-Syndrom: Unterstützung bei anhaltender Tagesmüdigkeit, emotionaler Erschöpfung und Belastungen durch Stress",
                    "Essstörungen: Therapie bei Anorexie und Bulimie, Binge-Eating und anderem problematischem Essverhalten",
                    "Abhängigkeitserkrankungen: Behandlung von substanzgebundenen Abhängigkeiten (z. B. Alkohol und illegalen Drogen) und verhaltensbezogenen Süchten (z. B. Spiel-, Kauf- und Internetsucht).",
                    "Posttraumatische Belastungsstörungen: Begleitung nach traumatischen Erlebnissen, wie Unfällen, Gewalterfahrungen oder anderen belastenden Ereignissen.",
                    "Schlafstörungen: Hilfe bei Ein- und Durchschlafproblemen, Insomnie und anderen Schlafbeeinträchtigungen.",
                    "Sexuelle Funktionsstörungen: Individuelle Therapie und Unterstützung bei Libidoproblemen, Erektionsschwierigkeiten, Orgasmusstörungen und anderen sexuellen Problemen.",
                    "•	Persönlichkeitsstörungen in der Praxis für Psychologe Stuttgart: Unterstützung bei der impulsiven Persönlichkeitsstörung (auch Borderline), ängstlich-vermeidende  Persönlichkeitsstörung und allen anderen Interaktionsstörungen.",
                ],
            },
            {
                type: "text",
                text: "Unsere Praxis Psydot® für Psychologe Stuttgart bietet Ihnen eine individuelle und ganzheitliche psychotherapeutische Betreuung, die auf Ihre persönlichen Bedürfnisse und Lebensumstände abgestimmt ist. Für weitere Informationen oder zur Terminvereinbarung stehen wir Ihnen gerne zur Verfügung.",
            },
        ],
    },
    {
        title: "Psychotherapeutische Verfahren und Methoden in der Praxis für Psychologe Stuttgart",
        content: [
            {
                type: "text",
                text: "In unserer Praxis für Psychologe Stuttgart bieten wir ein erfahrenes therapeutisches Team, dass in verschiedenen anerkannten wissenschaftlichen Verfahren ausgebildet ist und ein integratives und schlüssiges Behandlungskonzept erlaubt. Unsere Behandler:innen können Ihnen daher unter anderem folgende Verfahren anbieten: Kognitive Verhaltenstherapie, systemische Therapie, Hypnotherapie, EMDR (Eye Movement Desensitization and Reprocessing) und Schematherapie.",
            },
            {
                type: "text",
                text: "Die Verhaltenstherapie oder auch kognitive Verhaltenstherapie beschäftigt mit belastenden irrationalen und dysfunktionalen Grundannahmen und Verhaltensweisen, die im Rahmen der Behandlung gemeinsam entdeckt und durch günstigere Alternativen ersetzt werden sollen. Gemeinsam mit Ihrer Therapeut:in entwickeln Sie dazu ein Hypothetisches Bedingungsmodell, damit die Symptome eingeordnet werden können. Verhaltenstherapeutische Methoden umfassen, die kognitive Umstrukturierung, Expositionen, Rollenspiele und Hausaufgaben. Das Therapeutische Ziel liegt in der Vermittlung alternativer Bewältigungsstrategien, die auf den Alltag übertragen werden sollen.",
            },
            {
                type: "text",
                text: "In der systemischen Therapie in der Praxis für Psychologe Stuttgart betrachten wir, die von Ihnen berichteten psychischen Symptome in Ihrem sozialen Kontext. So fokussieren wir die Interaktion und Kommunikation mit anderen und hypothetisieren, inwieweit Ihr Umfeld und Ihre Beziehungen Einfluss auf Ihr problematisches Erleben und Verhalten nehmen. Zum Einsatz kommen systemische Techniken wie die Externalisierung und Visualisierung von Symptomen und schwierigen Anteilen, die Arbeit mit dem System- oder Familienbrett sowie die Einbezug anderer bedeutsamer Bezugspersonen, um neue Lösungswege und Perspektiven zu erlauben.",
            },
            {
                type: "text",
                text: "Die Hypnotherapie in der Praxis für Psychologe Stuttgart arbeitet mit sogenannten Sugesstionen und Hypnoseinduktionen, um Patient:innen zu erlauben in einen entspannten Trancezustand zu gehen, bei dem die Aufmerksamkeit nach innen gerichtet ist. Die Trance ermöglicht den Zugang zu unbewussten Ressourcen und Kraftquellen und kann nicht nur dabei helfen, Ängste und Schmerzen zu reduzieren, sondern auch Verhaltensänderungen anzustoßen und zu fördern.  Während der Hypnotherapie sind Sie selbstverständlich bei vollem Bewusstsein und behalten die Kontrolle über sich und Ihre Handlungen.",
            },
            {
                type: "text",
                text: "EMDR ist eine strukturierte Psychotherapiemethode, die insbesondere bei der Verarbeitung traumatischer Erfahrungen eingesetzt wird. Durch gezielte bilaterale Stimulation, wie z. B. geführte Augenbewegungen oder dem Klopfen und Tapping, wird die Verarbeitung und Integration belastender Erinnerungen unterstützt. EMDR kann dabei helfen, die emotionale Belastung durch traumatische Erfahrungen deutlich zu reduzieren und die psychische Stabilität wiederzuerlangen.",
            },
            {
                type: "text",
                text: "Die Schematherapie in der Praxis für Psychologe Stuttgart ist eine Weiterentwicklung aus verschiedenen psychotherapeutischen Techniken: der Kognitiven Verhaltenstherapie, der Bindungstheorie, der  Gestalttherapie und der psychoanalytischen Therapie. Sie wurde entwickelt, um in der Kindheit erworbene ungünstige und problematische Schemata zu identifizieren und positiv zu verändern. Ziel der Schematherapie ist es, dass die eigenen Schemata und Muster besser eingeordnet werden und durch funktionierende Denk- und Verhaltensweisen ersetzt werden.",
            },
            {
                type: "text",
                text: "Unsere psychologische Praxis bietet Ihnen eine auf Sie zugeschnittene psychotherapeutische Betreuung, die auf Ihre persönlichen Bedürfnisse und Lebensumstände abgestimmt ist. Für weitere Informationen oder zur Terminvereinbarung stehen wir Ihnen gerne zur Verfügung.",
            },
        ],
    },
    {
        title: "Wie werde ich in der Praxis für Psychologe Stuttgart aufgenommen?",
        content: [
            {
                type: "text",
                text: "Wenn Sie eine Neuaufnahme bei der Praxis für Psychologe Stuttgart wünschen, bitten wir Sie unser Kontaktformular zu nutzen oder uns telefonisch zu kontaktieren. Unsere Psychotherapeut:innen werden sich zeitnah zur Terminvereinbarung bei Ihnen melden. Nach erfolgreicher Terminvereinbarung finden zunächst sogenannte Erstgespräche oder auch probatorische Sitzungen statt. Das Ziel dieser Sitzungen ist die Befundung und anamnestische Abklärung Ihrer Symptome, damit Ihre behandelnde Psychotherapeut:in weitere Informationen erhält und den Behandlungsplan individuell auf Sie abstimmen kann. Des Weiteren bieten Ihnen die ersten Sitzungen auch die Möglichkeit zu prüfen, ob Sie Ihrer Psychotherapeut:in vertrauen und mit Ihr an Ihrer berichteten Problematik arbeiten möchten. Gewöhnlich übernehmen Privatkassen und die Beihilfe von Bund, Ländern und Kommunen die Kosten für die Probatorik sowie weitere sich anschließende 24 Sitzungen im Rahmen der Kurzzeittherapie ohne vorherige Genehmigung. Bitte beachten Sie jedoch, dass die genauen Bedingungen je nach Ihrem individuellen Versicherungstarif variieren können. Die psychotherapeutischen Behandlungen in der Praxis für Psychologe Stuttgart dauern im Regelfall etwa 50 Minuten und finden etwa einmal pro Woche statt.",
            },
        ],
    },
];

export default function PsychologeStuttgart() {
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
