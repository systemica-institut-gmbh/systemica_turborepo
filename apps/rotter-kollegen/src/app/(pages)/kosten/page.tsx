import React from "react";
import Content from "@/components/shared/content";
import { Heading } from "@/components/ui/typography";
import PageImage from "@/components/ui/page-image";

interface ContentItem {
    type: "text";
    text: string;
}

interface Section {
    title: string;
    content: ContentItem[];
}

const sections: Section[] = [
    {
        title: "",
        content: [
            {
                type: "text",
                text: "Die Abrechnung unserer Leistungen richtet sich nach der Gebührenordnung für Psychotherapeuten (GOP) in Verbindung mit der Abrechnungsempfehlung für psychotherapeutische Leistungen zwischen der Bundespsychotherapeutenkammer (BPtK), der Bundesärztekammer (BÄK), dem Verband der Privaten Krankenversicherung und den Beihilfeträgern von Bund und Ländern.",
            },
        ],
    },
    {
        title: "",
        content: [
            {
                type: "text",
                text: "Die psychotherapeutische Behandlung bemisst sich in der Regel am 2,3-fachen Satz. Gebührenziffern können jedoch bis zum 3,5-fachen Satz gesteigert werden, sofern die Erbringung psychotherapeutischer Leistungen besonders schwierig ist, außergewöhnlich lange dauert oder andere Umstände vorherrschen, die die Ausführung psychotherapeutischer Leistungen erschweren.",
            },
        ],
    },
    {
        title: "",
        content: [
            {
                type: "text",
                text: "Trotz unserem Bemühen um eine vollständige Kostenerstattung kann nicht ausgeschlossen werden, dass einige private Krankenversicherungen sowie die Beihilfe nicht die alle Kosten im Rahmen der psychotherapeutischen Behandlung erstatten, sodass eventuell ein Teil der Kosten durch Patient:innen selbst getragen werden muss. Selbstverständlich unterstützen wir Sie gerne bei der Beantragung der Kostenübernahme bei Ihrem Kostenträger. Paartherapie, Beratung und Coaching berechnen wir analog zu einer psychotherapeutischen Sitzung, wobei abweichend von einer Heilbehandlung auch ein Zuschlag in der Höhe der geltenden Mehrwertsteuer notwendig wird.",
            },
        ],
    },
    {
        title: "Private Krankenkassen und Beihilfe von Bund und Ländern",
        content: [
            {
                type: "text",
                text: "Grundsätzlich besteht die Möglichkeit, dass Private Krankenkassen sowie die Beihilfe von Bund und Ländern die Kosten einer psychotherapeutischen Behandlung vollständig übernehmen. Je nach Versicherungstarif gibt es jedoch eine unterschiedliche Anzahl durchzuführender Sitzungen sowie Genehmigungsvorbehalte. Bitte erfragen Sie daher vorab bei Ihrem Kostenträger die Konditionen für eine ambulant durchgeführte Psychotherapie durch Psychologische Psychotherapeut:innen.",
            },
        ],
    },
    {
        title: "Selbstzahler:innen",
        content: [
            {
                type: "text",
                text: "Selbstverständlich besteht auch die Möglichkeit, dass Sie die Kosten einer Therapie oder einer psychologischen Beratung oder eines Coachings selbst bezahlen. Häufig äußern Klient:innen und Patient:innen den Vorteil, dass dadurch keine psychischen Diagnosen vergeben und bekannt werden. Die resultierenden Kosten können zusätzlich in der Regel im Rahmen Ihrer Steuerklärung steuermindernd angebracht werden.",
            },
        ],
    },
    {
        title: "Gesetzlich krankenversicherte Klient:innen und Patient:innen",
        content: [
            {
                type: "text",
                text: "Leider können wir gesetzlich krankenversicherte Patient:innen derzeit aufgrund eines fehlenden Kassensitzes nicht psychotherapeutisch behandeln. Es gibt jedoch die Möglichkeit ein sogenanntes Kostenerstattungsverfahren bei Ihrer gesetzlichen Krankenkasse zu beantragen. In diesem Fall müssen Sie in der Regel nachweisen, dass Sie erfolglos auf der Suche nach einer kassenärztlich zugelassenen Psychotherapeut:in sind und innerhalb einer angemessenen Zeit keine Behandlung stattfinden kann.",
            },
        ],
    },
    {
        title: "Ausfallhonorar",
        content: [
            {
                type: "text",
                text: "Für Terminversäumnisse und kurzfristige Absagen weniger als 48 Stunden vor dem vereinbarten Termin stellen wir ein Ausfallhonorar in Höhe von mindestens 100,00 € für Behandlungssitzungen, ggfs. zzgl. MwSt. (maximal jedoch 80% des entgangenen Honorars zzgl. MwSt.) in Rechnung. Das Ausfallhonorar wird nicht durch die Krankenkasse, Versicherung oder einen anderen Kostenträger erstattet und muss durch die Klient:in oder Patient:in getragen werden.",
            },
        ],
    },
];

export default function Kosten() {
    return (
        <div className={"grid w-full space-y-20 overflow-x-hidden md:space-y-32 md:px-24"}>
            <div className="grid grid-cols-1 overflow-x-hidden lg:grid-cols-3 lg:gap-0">
                <div className="space-y-8 lg:col-span-2 lg:pr-8">
                    <Heading level="h1" className="mb-4 text-left">
                        Kosten
                    </Heading>
                    <div className={"space-y-10"}>
                        {sections.map((section, idx) => (
                            <Content key={idx} title={section.title} content={section.content} />
                        ))}
                    </div>
                </div>
                <div className="lg:col-span-1">
                    <PageImage imageName="kosten-page" />
                </div>
            </div>
        </div>
    );
}
