import React from "react";

import { Banner } from "@/components/banner";
import { FooterBanner } from "@repo/ui-shadcnblocks/common";
import { Heading } from "@/components/ui/typography";
import PageImage from "@/components/ui/page-image";

import Content from "@/components/shared/content";

const sections = [
    {
        title: "Was ist eine private Psychotherapie?",
        content: [
            {
                type: "text",
                text: "Eine private Psychotherapie bezeichnet psychotherapeutische Behandlungen, die außerhalb des kassenärztlichen Versorgungssystems erfolgen. Sie wird von approbierten Psychologischen Psychotherapeut:innen angeboten und richtet sich vor allem an Privatversicherte, Beihilfeberechtigte sowie Selbstzahler:innen. Die Abrechnung erfolgt nach der Gebührenordnung für Psychotherapeuten (GOP). Gesetzlich versicherte Patient:innen können unter bestimmten Voraussetzungen über das Kostenerstattungsverfahren auch eine Behandlung in psychotherapeutischen Privatpraxen in Anspruch nehmen. Voraussetzungen dafür sind, dass Patient:innen  nachweisen, dass Sie erfolglos auf der Suche nach einer kassenärztlich zugelassenen Psychotherapeut:in sind und innerhalb einer angemessenen Wartezeit keine Behandlung stattfinden kann. Private Praxen bieten oft kürzere Wartezeiten und größere Flexibilität bei der Wahl der Therapiemethoden. Die Behandlung in der privaten Psychotherapie umfasst wissenschaftlich anerkannte Verfahren wie Verhaltenstherapie, Systemische Therapie sowie tiefenpsychologisch fundierte oder analytische Psychotherapie.",
            },
        ],
    },
    {
        title: "In welchem Setting findet eine private Psychotherapie statt?",
        content: [
            {
                type: "text",
                text: "Die private Psychotherapie kann in Form von Einzel- oder Gruppenpsychotherapie durchgeführt werden. Gruppenpsychotherapien können dabei eigenständig oder in Kombination mit einzeltherapeutischen Sitzungen stattfinden. Gruppen können dabei offen oder geschlossen sein, abhängig davon ob immer neue Klient:innen oder Patient:innen dazu kommen oder eine zu Beginn einmal gebildete Gruppe über die Sitzungen konstant bleibt. Im gruppentherapeutischen Setting kann sowohl psychoedukativ als auch störungsorientiert gearbeitet werden. Eine Gruppe bietet dabei häufig die Möglichkeit sich wechselseitig weiterzuhelfen, Ressourcen zu aktivieren und bedeutungsvolle heilsame soziale Erfahrungen zu machen. Einzelgespräche fokussieren in der Regel neue Aspekte und Perspektiven, bauen Vertrauen auf und leiten dazu an neues Verhalten auszuprobieren.",
            },
        ],
    },
    {
        title: "Bei welchen Beschwerden kann eine private Psychotherapie helfen?",
        content: [
            {
                type: "text",
                text: "Eine private Psychotherapie kann bei allen psychischen Beschwerden und Störungen mit Krankheitswert helfen. Bei Rotter & Kolleg:innen decken wir die folgenden Behandlungsfelder und -schwerpunkte ab und bieten wir zielgerichtete und effektive Unterstützung bei einer Vielzahl psychischer Symptome:",
            },
            {
                type: "list",
                listItems: [
                    "Depressives Erleben und Verhalten",
                    "Prolongierte Trauer und Verbitterung",
                    "Manisches und bipolares Erleben und Verhalten",
                    "Umgang mit Erschöpfung, Stress und Burnout",
                    "Angst-, Panik- und Zwangserleben",
                    "Anorektisches und bulimisches Erleben und Verhalten",
                    "Traumabewältigung und PTBS",
                    "Sexuelle Funktionsstörungen",
                    "Schlafstörungen und -probleme",
                    "Psychosomatische Beschwerden und Schmerzen",
                    "Interaktions- und Persönlichkeitsstörungen",
                    "Suchtbezogenes Erleben und Verhalten",
                ],
            },
        ],
    },
    {
        title: "Wie läuft eine private Psychotherapie ab?",
        content: [
            {
                type: "text",
                text: "Nach einer erfolgreichen Terminvereinbarung für die private Psychotherapie finden sogenannte probatorische Sitzungen und psychotherapeutische Sprechstunden statt. In diesen Sitzungen führt die Therapeut:in mit der Klient:in oder Patient:in eine Anamnese durch und gibt eine generelle Empfehlung, ob eine ambulante Psychotherapie helfen kann. Beide Seiten prüfen, ob eine vertrauensvolle Beziehung aufgebaut werden konnte und ob sie gemeinsam an den psychischen Problemen und Herausforderungen arbeiten möchten. Wenn sowohl Psychotherapeut:in als auch Klient:in oder Patient:in zustimmen kann die private Psychotherapie beginnen.",
            },
            {
                type: "text",
                text: "Psychotherapeutische Sitzungen dauern in der Regel ca. 50 Minuten und finden häufig einmal pro Woche statt. Die erste genehmigungsfreie probatorische Phase umfasst in der Regel zwischen fünf und sieben Sitzungen. Die weiteren 24Sitzungen sind in der Regel ebenfalls genehmigungsfrei und finden nach Möglichkeit als sogenannte Kurzzeittherapie statt. Erst nach diesen Sitzungen wird im Regelfall ein Langzeitantrag für weitere Sitzungen im Rahmen der privaten Psychotherapie notwendig.",
            },
            {
                type: "text",
                text: "Die Dauer der Psychotherapie ist sehr individuell und unterschiedlich. Ihre behandelnde Psychotherapeut:in wird Ihnen jedoch nach der probatorischen Phase eine Einschätzung dazu geben, wie viele Sitzungen ihr Anliegen voraussichtlich benötigt.",
            },
        ],
    },
    {
        title: "Welche Verfahren nutzt die private Psychotherapie?",
        content: [
            {
                type: "text",
                text: "Die private Psychotherapie nutzt alle wissenschaftlichen Verfahren. Im Rahmen der Behandlung bei Rotter & Kolleg:innen nutzen wir einen integrativen Ansatz, der mitunter die Verhaltenstherapie beinhaltet und sich an Ihren psychischen Symptomen und Problembereichen orientiert. Gemeinsam entwickeln wir  störungsbezogenes Problemverständnis und ein hypothetisches Modell zur Erklärung Ihrer Schwierigkeiten. Kognitive Ansätze umfassen das Herausarbeiten problemunterhaltender Grundannahmen und Lebensmottos sowie das Angebot von Alternativen. Weitere Methoden umfassen unteranderempositive Ansätze, insbesondere bei Angsterkrankungen, sowie Rollenspiele zur Erprobung von alternativen Verhalten. Im Zuge einer systemischen Behandlung legen wir einen Schwerpunkt auf den sozialen Kontext ihrer Symptomatik. So werden wir uns gemeinsam die Funktionalität Ihrer Beschwerden näher anschauen. So kann depressives Erleben beispielweise als Signal für eine Pause und eine Überlastung dienen. Hierzu werten wir Ihre Symptome konsequent als Lösungsversuch einer für Sie schwierigen Problematik. Techniken umfassen dabei beispielsweise die Externalisierung und Visualisierung von Gefühlen und schwierigen Anteilen, als auch die Arbeit mit dem Systembrett. Je nach Fallkonstellation werden wir, für Sie wichtige Bezugspersonen in die private Psychotherapie mit einbeziehen.",
            },
        ],
    },
    {
        title: "Terminvereinbarung und Anmeldung für die private Psychotherapie",
        content: [
            {
                type: "text",
                text: "Wenn Sie eine private Psychotherapie bei Rotter & Kolleg:innnen aufnehmen möchten, können Sie sich als Neupatient:in sowohl online als auch telefonisch anmelden. Sobald wir freie Kapazitäten haben, werden wir Ihnen einen Termin vermitteln. Falls dies nicht möglich ist, werden wir Sie auf unsere Warteliste setzen. Sie werden dann zu einem späteren Zeitpunkt von einer Psychotherapeut:in kontaktiert, die die ambulante Psychotherapie mit Ihnen durchführen wird.",
            },
        ],
    },
];

export default function PrivatePsychotherapie() {
    return (
        <div className="relative">
            {/* Main content with container */}
            <div className={"grid w-full space-y-20 overflow-x-hidden md:space-y-32 md:px-24"}>
                <div className="grid grid-cols-1 overflow-x-hidden lg:grid-cols-3 lg:gap-0">
                    <div className="space-y-8 lg:col-span-2 lg:pr-8">
                        {/* Main H1 Title */}
                        <Heading level="h1" className="mb-4 text-left">
                            Private Psychotherapie
                        </Heading>

                        <div className={"space-y-10"}>
                            {sections.slice(0, 3).map((section, idx) => (
                                <Content key={idx} title={section.title} content={section.content} />
                            ))}
                        </div>
                    </div>
                    <div className="lg:col-span-1 lg:mt-0">
                        <PageImage imageName="private-psychotherapie" />
                    </div>
                </div>

                <Banner
                    title={"Rotter & Kolleg:innen - Psychotherapeutische Privatpraxis in Ulm, Stuttgart & Karlsruhe"}
                    description={
                        "Unser Behandlungsteam aus Psychotherapeut:innen bietet Privatversicherten und Selbstzahler: innen schnelle Hilfe und Unterstützung."
                    }
                    subtitle={"Psychotherapie, Beratung und Coaching gemeinsam gestalten"}
                    buttonText={"Zur Terminvereinbarung"}
                    buttonUrl={"/terminvereinbarung"}
                    isGermany={true}
                />

                <div className={"space-y-10"}>
                    {sections.slice(3).map((section, idx) => (
                        <Content key={idx + 3} title={section.title} content={section.content} />
                    ))}
                </div>
            </div>

            {/* Footer banner - positioned to connect directly with footer */}
            <div className="-mb-32 mt-32 md:-mb-40 md:mt-56">
                <FooterBanner
                    title="Für einen Termin nutzen Sie unsere digitale Terminvereinbarung oder rufen Sie uns an."
                    boosterKeywords={["Terminvereinbarung", "rufen"]}
                />
            </div>
        </div>
    );
}
