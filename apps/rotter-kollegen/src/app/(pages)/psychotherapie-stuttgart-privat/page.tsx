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
        title: "Praxis für Psychotherapie Stuttgart Privat",
        content: [
            {
                type: "text",
                text: "Wenn Sie eine private Psychotherapie in Stuttgart in Erwägung ziehen, bietet Ihnen unsere Praxis Psydot® für Psychotherapie Stuttgart Privat ein vielfältiges therapeutisches Angebot. Unsere Leistungen stehen sowohl privat versicherten Patient:innen als auch Selbstzahler:innen offen. In der Regel übernehmen private Krankenversicherungen sowie die Beihilfe von Bund und Ländern die Kosten einer psychotherapeutischen Behandlung bei Psydot® vollständig. Je nach gewähltem Versicherungstarif kann die Kostenübernahme jedoch auch variieren. Unser Leistungsspektrum neben psychotherapeutischen Einzel- und Gruppensitzungen auch therapeutische und beratende Angebote für Familien und Paare. Unser Team besteht aus approbierten Psychotherapeut:innen mit langjähriger Erfahrung in der Behandlung von Patient:innen und Klient:innen. Für die Inanspruchnahme unserer Leistungen benötigen Sie keine Überweisung durch Ihre Hausärzt:in. Gerne stehen wir Ihnen für weitere Informationen oder Fragen zur Verfügung.",
            },
        ],
    },
    {
        title: "Bei welchen Beschwerden in die Praxis für Psychotherapie Stuttgart Privat?",
        content: [
            {
                type: "text",
                text: "Psychotherapie kann bei einer Vielzahl psychischer Beschwerden hilfreich sein. In unserer Praxis für Psychotherapie Stuttgart Privat unterstützen wir Sie unter anderem bei folgenden Symptomen:",
            },
            {
                type: "list",
                listItems: [
                    "Depressive Verstimmungen und manisches Erleben",
                    "Trauerreaktionen und Trauerbewältigung",
                    "Angstzustände, Sorgen und Panikattacken",
                    "Zwangsgedanken und -handlungen",
                    "Erschöpfungszustände und Burnout",
                    "Essstörungen wie Anorexie und Bulimie",
                    "Suchtverhalten und Abhängigkeit",
                    "Traumafolgestörungen und Traumabewältigung",
                    "Schlafstörungen",
                    "Sexuelle Funktionsstörungen",
                    "Schwierigkeiten in zwischenmenschlichen Beziehungen",
                ],
            },
        ],
    },
    {
        title: "Psychotherapeutische Verfahren und Methoden in der Praxis für Psychotherapie Stuttgart Privat",
        content: [
            {
                type: "text",
                text: "In unserer Praxis für Psychotherapie Stuttgart Privat verfolgen wir einen integrativen Ansatz und setzen verschiedene wissenschaftlich untersuchte und evidenzbasierte Verfahren ein. Unser erfahrenes Team aus approbierten Psychotherapeut:innen verfügt über umfassende Kenntnisse in Verhaltenstherapie, Systemischer Therapie, Hypnotherapie und Schematherapie.",
            },
            {
                type: "text",
                text: "Die kognitive Verhaltenstherapie (KVT) geht davon aus, dass psychische Beschwerden durch erlernte, oft unbewusste Denk- und Verhaltensmuster entstehen und aufrechterhalten werden. In der Therapie arbeiten wir gemeinsam daran, belastende Gedanken zu identifizieren und durch hilfreichere Alternativen zu ersetzen. Methoden wie kognitive Umstrukturierung, Expositionen und soziale Rollenspiele unterstützen Sie dabei, neue Bewältigungsstrategien zu erlernen und diese im Alltag anzuwenden und auszuprobieren.",
            },
            {
                type: "text",
                text: "Die Systemische Therapie in der Praxis für Psychotherapie Stuttgart Privat betrachtet psychische Symptome im sozialen Kontext (bspw. Partnerschaft, Familie, Beruf). Therapeut:in und Patient:in analysieren gemeinsam, wie Ihr Umfeld und Ihre sozialen Beziehungen Einfluss auf Ihr Erleben und Verhalten nehmen können. Dabei nutzen wir in der Psychotherapie Techniken wie die Externalisierung und Visualisierung von Problemen, das Arbeiten mit dem Systembrett und die Einbeziehung relevanter Bezugspersonen, um neue Perspektiven und Lösungswege zu fördern und zu verfolgen.",
            },
            {
                type: "text",
                text: "Die Hypnotherapie ist ein anerkanntes psychotherapeutisches Verfahren, bei dem Patient:innen durch therapeut:inneninduzierte Suggestionen in einen Zustand tiefer Entspannung – die sogenannte Trance – kommen. In diesem Trancezustand ist die Aufmerksamkeit nach innen gerichtet, wodurch der Zugang zu unbewussten Ressourcen, Kräften und Energien erfolgt. Hypnotherapie kann helfen, Ängste zu reduzieren, Schmerzen zu lindern und zu betäuben, Verhaltensänderungen zu fokussieren und insgesamt das Wohlbefinden von Patient:innen zu steigern. Dabei verlieren Sie nie die Kontrolle und bleiben stehts bei Bewusstsein.",
            },
            {
                type: "text",
                text: "Die Schematherapie in der Praxis für Psychotherapie Stuttgart Privat ist ein psychotherapeutisches Verfahren, das häufig der Verhaltenstherapie zugerechnet wird, jedoch auch Elemente aus der Tiefenpsychologie und der psychoanalytischen Psychotherapie enthält. Die Schematherapie wurde ursprünglich entwickelt, um Patient:innen eine Hilfe anzubieten, die nicht vom klassischen Therapiesetting profitieren. Zentral ist dabei emotionsfokussierte Arbeit mit negativen und dysfunktionalen Schemata. Diese Schemata entstehen oft, wenn zentrale Grundbedürfnisse in der Kindheit durch wichtige Bezugspersonen frustriert oder unerfüllt geblieben sind. Ziel der schematherapeutischen Therapie ist es, diese Schemata zu erkennen, besser zu verstehen und durch passendere Denk- und Verhaltensweisen zu ersetzen, um das Wohlbefinden von Patient:innen zu verbessern.",
            },
            {
                type: "text",
                text: "Unsere Praxis für Psychotherapie Stuttgart privat bietet Ihnen eine individuelle und ganzheitliche psychotherapeutische Betreuung, die auf Ihre persönlichen Bedürfnisse und Lebensumstände abgestimmt ist. Für weitere Informationen oder zur Terminvereinbarung stehen wir Ihnen gerne zur Verfügung.",
            },
        ],
    },
    {
        title: "Wie werde ich in der Praxis für Psychotherapie Stuttgart Privat aufgenommen?",
        content: [
            {
                type: "text",
                text: "Wenn Sie eine ambulante systemische Psychotherapie in unserer Praxis für Psychotherapie Stuttgart Privat beginnen möchten, können Sie sich einfach über unser Kontaktformular oder per Telefon anmelden. Nach Ihrer Kontaktaufnahme bieten wir Ihnen zeitnah einen Termin zum Erstgespräch bei einer unserer erfahrenen Psychotherapeut:innen an. Die ersten probatorischen Sitzungen dienen dem gegenseitigen Kennenlernen und der diagnostischen Einschätzung Ihrer Problematik. In der probatorischen Phase werden Ihre Anliegen und Symptome besprochen, um gemeinsam ein Problemmodell mit abgestimmten therapeutischen Methoden zu entwickeln. Zudem haben Sie die Möglichkeit zu prüfen, ob Sie eine vertrauensvolle Therapiebeziehung zu Ihrer Psychotherapeut:in aufbauen konnten, die für die weitere Behandlung notwendig ist. In der Regel übernehmen private Krankenversicherungen sowie die Beihilfe die Kosten für probatorische Sitzungen und Sprechstunden sowie die anschließende Kurzzeittherapie (bis zu 24 Sitzungen) ohne vorherige Genehmigung. Die psychotherapeutischen Sitzungen dauern im Regelfall ca. 50 Minuten und finden in der Regel einmal pro Woche statt. Für weitere Informationen oder zur Terminvereinbarung in der Praxis für Psychotherapie Stuttgart Privat stehen wir Ihnen gerne zur Verfügung.",
            },
        ],
    },
];

export default function PsychotherapieStuttgartPrivat() {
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
