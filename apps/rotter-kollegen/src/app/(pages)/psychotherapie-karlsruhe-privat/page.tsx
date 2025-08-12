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
                text: "Sie interessieren sich für eine private Psychotherapie in Karlsruhe? Unsere Praxis Psydot® für Psychotherapie Karlsruhe Privat bietet Ihnen als privat versicherte:r Patient:in oder Selbstzahler:in ein umfassendes therapeutisches Angebot. In der Regel übernehmen private Krankenversicherungen sowie die Beihilfe von Bund und Ländern die Kosten einer psychotherapeutischen Behandlung vollständig und problemlos. Bitte beachten Sie jedoch, dass die Kostenübernahme je nach individuellem Versicherungstarif variieren kann. Unser Leistungsspektrum umfasst Einzel- und Gruppenpsychotherapie sowie beratende und therapeutische Angebote für Familien und Paare. Unser Team besteht aus approbierten Psychotherapeut:innen mit langjähriger Erfahrung in ambulanten und stationären Setting. Für die Inanspruchnahme unserer Leistungen ist keine ärztliche Überweisung erforderlich. Gerne stehen wir Ihnen für weitere Informationen oder zur Terminvereinbarung zur Verfügung.",
            },
        ],
    },
    {
        title: "Bei welchen Beschwerden in die Praxis für Psychotherapie Karlsruhe Privat?",
        content: [
            {
                type: "text",
                text: "Psychotherapie kann bei allen psychischen Störungen mit Krankheitswert hilfreich sein. In unserer Praxis für Psychotherapie Karlsruhe Privat können wir Ihnen unteranderem bei den folgenden Symptomen helfen:",
            },
            {
                type: "list",
                listItems: [
                    "Depressives und manisches Erleben und Verhalten",
                    "Trauerbezogenes Erleben und Verhalten",
                    "Angst-, Sorgen- und Panikerleben",
                    "Zwangserleben und -verhalten",
                    "Erschöpfungs- und burnoutbezogenes Erleben und Verhalten",
                    "Anorektisches und bulimisches Erleben und Verhalten",
                    "Suchtbezogenes Erleben und Verhalten",
                    "Traumabezogenes Erleben und Verhalten",
                    "Schlafgestörtes Erleben und Verhalten",
                    "Sexuelle Funktionsstörungen",
                    "Interaktionell schwieriges Erleben und Verhalten",
                ],
            },
        ],
    },
    {
        title: "Psychotherapeutische Verfahren und Methoden in der Praxis für Psychotherapie Karlsruhe Privat",
        content: [
            {
                type: "text",
                text: "In unserer Praxis für Psychotherapie Karlsruhe Privat setzen wir auf wissenschaftlich fundierte Verfahren in einem integrativen Ansatz. Unser erfahrenes Team aus approbierten Psychotherapeut:innen verfügt über umfassende Kenntnisse in Verhaltenstherapie, Systemischer Therapie, Hypnotherapie und Schematherapie.",
            },
            {
                type: "text",
                text: "Die Verhaltenstherapie basiert auf der Annahme, dass psychische Beschwerden durch erlernte Denkmuster und Verhaltensweisen entstehen und aufrechterhalten werden. In der kognitiven Verhaltenstherapie arbeiten wir gemeinsam daran, dysfunktionale Gedanken und Verhaltensweisen zu identifizieren und durch hilfreichere Alternativen zu ersetzen. Methoden wie kognitive Umstrukturierung, Expositionsübungen und Rollenspiele helfen dabei, neue Bewältigungsstrategien zu entwickeln und im Alltag motiviert anzuwenden.",
            },
            {
                type: "text",
                text: "Die Systemische Therapie in der Praxis für Psychotherapie Karlsruhe Privat betrachtet psychische Symptome im Kontext sozialer Beziehungen und Interaktionen. Wir analysieren gemeinsam mit Ihnen, wie Ihr Umfeld und Ihre Beziehungen Einfluss auf Ihr Erleben und Verhalten nehmen. Dabei nutzen wir Techniken wie die Externalisierung von Problemen, das Arbeiten mit dem Systembrett und die Einbeziehung relevanter Bezugspersonen, um neue Perspektiven und Lösungswege zu eröffnen.",
            },
            {
                type: "text",
                text: "Die Hypnotherapie ist ein anerkanntes psychotherapeutisches Verfahren, bei dem durch gezielte Suggestionen ein Zustand tiefer Entspannung – die sogenannte Trance – herbeigeführt wird. In diesem Zustand ist die Aufmerksamkeit nach innen gerichtet, wodurch der Zugang zu unbewussten Ressourcen, Stärken und inneren Abwehrkräften erleichtert wird. Hypnotherapie kann helfen, Ängste zu reduzieren, Schmerzen zu lindern, Verhaltensänderungen zu fördern und das psychische Wohlbefinden zu steigern. Dabei bleiben Sie stets bei Bewusstsein und behalten die Kontrolle über sich selbst.",
            },
            {
                type: "text",
                text: "Die Schematherapie in der Praxis für Psychotherapie Karlsruhe Privat ist ein integratives psychotherapeutisches Verfahren, das Elemente der kognitiven Verhaltenstherapie und der Psychoanalyse mit Inputs aus der Bindungsforschung kombiniert. Sie wurde entwickelt, um tief verwurzelte, dysfunktionale Muster, die Schemata genannt werden, zu identifizieren und zu modifizieren. Diese Schemata entstehen oft, wenn zentrale Grundbedürfnisse in der Kindheit unerfüllt geblieben sind. Ziel der Therapie ist es, diese Muster zu erkennen, zu verstehen und durch passendere Denk- und Verhaltensweisen zu ersetzen, um das emotionale Wohlbefinden zu verbessern.",
            },
            {
                type: "text",
                text: "Unsere Praxis für Psychotherapie Karlsruhe privat bietet Ihnen eine individuelle und ganzheitliche psychotherapeutische Betreuung, die auf Ihre persönlichen Bedürfnisse und Lebensumstände abgestimmt ist. Für weitere Informationen oder zur Terminvereinbarung stehen wir Ihnen gerne zur Verfügung.",
            },
        ],
    },
    {
        title: "Wie werde ich in der Praxis für Psychotherapie Karlsruhe Privat aufgenommen?",
        content: [
            {
                type: "text",
                text: "Wenn Sie eine ambulante systemische Psychotherapie in unserer Praxis für Psychotherapie Karlsruhe Privat beginnen möchten, können Sie sich unkompliziert über unser Kontaktformular oder telefonisch anmelden. Nach Ihrer Kontaktaufnahme bieten wir Ihnen zeitnah einen Termin bei einem unserer erfahrenen Psychotherapeut:innen an. Die ersten Sitzungen dienen dem gegenseitigen Kennenlernen und der diagnostischen Einschätzung. In dieser Phase, auch als probatorische Sitzungen bezeichnet, werden Ihre Anliegen und Symptome besprochen, um gemeinsam ein Verständnis für Ihre Situation zu entwickeln und einen individuellen Behandlungsplan zu erstellen. Zudem haben Sie die Möglichkeit zu prüfen, ob eine vertrauensvolle therapeutische Beziehung entsteht, die für den weiteren Verlauf der Therapie entscheidend ist. In der Regel übernehmen private Krankenversicherungen sowie die Beihilfe die Kosten für die probatorischen Sitzungen und die anschließende Kurzzeittherapie (bis zu 24 Sitzungen) ohne vorherige Genehmigung. Bitte beachten Sie jedoch, dass die genauen Bedingungen je nach Ihrem individuellen Versicherungstarif variieren können. Die psychotherapeutischen Sitzungen dauern jeweils etwa 50 Minuten und finden in der Regel einmal pro Woche statt. Für weitere Informationen oder zur Terminvereinbarung in der Praxis für Psychotherapie Karlsruhe Privat stehen wir Ihnen gerne zur Verfügung.",
            },
        ],
    },
];

export default function PsychotherapieKarlsruhePrivat() {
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
