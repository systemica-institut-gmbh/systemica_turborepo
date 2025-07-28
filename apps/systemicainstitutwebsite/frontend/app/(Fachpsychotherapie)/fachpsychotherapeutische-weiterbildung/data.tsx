import Link from "next/link";

import {
    AccordionType,
    CarouselCustomCardType,
    FormInputGroupType,
    GridSectionsDataType,
    HomeSectionType,
    TherapyTypesType,
} from "@interfaces/index";
import notebookClockImg from "@/public/images/photos/notebook-clock.png";

import notebookCoffeeMiniImg from "@/public/images/photos/notebook-coffee-mini.png";
import trioPuppetsMiniImg from "@/public/images/photos/trio-puppets-mini.png";
import robotOpenDoorMiniImg from "@/public/images/photos/robot-open-door-mini.png";
import { CarouselImageCardType } from "@interfaces/index";
import robotAidImg from "@/public/images/photos/robot-aid.png";
import robotAidSmallImg from "@/public/images/photos/robot-aid-small.png";
import systemicaTrioSmallImg from "@/public/images/people/systemica-trio-small.png";

import systemicaTrioMediumImg from "@/public/images/people/systemica-trio-medium.png";
import trioPuppetsMediumImg from "@/public/images/photos/trio-puppets-medium.png";
import neuronRobotMediumImg from "@/public/images/photos/neuron-robot-medium.png";

import chessBoardMediumImg from "@/public/images/photos/chess-board-medium.png";
import brainWorkMediumImg from "@/public/images/photos/brain-work-medium.png";
import sofaRobotMediumImg from "@/public/images/photos/sofa-robot-medium.png";

import toyPersonIcon from "@/public/images/icons/toy-person.svg";
import openBookIcon from "@/public/images/icons/open-book.svg";
import curlyBracketsIcon from "@/public/images/icons/curly-brackets.svg";
import clippedPaperIcon from "@/public/images/icons/clipped-paper.svg";
import flameIcon from "@/public/images/icons/flame.svg";
import trafficRightIcon from "@/public/images/icons/traffic-right.svg";
import heartbeatIcon from "@/public/images/icons/heartbeat.svg";
import gearIcon from "@/public/images/icons/gear.svg";
import starIcon from "@/public/images/icons/star.svg";

export const heroSection: HomeSectionType = {
    title: "Fachpsychotherapeutische Weiterbildung",
    text: "Systemisch-integrative fachpsychotherapeutische Weiterbildung.",
    image: robotAidImg,
    bgColor: "bg-[#F8F9FA]",
};

export const heroSubSection = [
    {
        title: "Integrative Ausrichtung",
        text: "Systemisch-integrative Theorie",
    },
    {
        title: "Standorte",
        text: "Ulm, Stuttgart oder Karlsruhe",
    },
    {
        title: "Flexibilität",
        text: "Voll- oder Teilzeit möglich",
    },
    {
        title: "Extras und Boni",
        text: "Zahlreiche Zusatzleistungen",
    },
];

export const gridSectionsData: GridSectionsDataType = [
    {
        type: "paragraph",
        title: "Die fachpsychotherapeutische Weiterbildung",
        size: "text-2xl md:text-3xl",
        paragraphs: [
            <>
                Die fachpsychotherapeutische Weiterbildung qualifiziert für die eigenständige Aufnahme einer
                psychotherapeutischen Tätigkeit in der ambulanten, stationären oder teilstationären Versorgung von
                Patient:innen mit psychischen Erkrankungen. Voraussetzung ist die Approbation als Psychotherapeut:in
                nach erfolgreich absolviertem Psychotherapiestudium. Die fachpsychotherapeutische Weiterbildung kann in
                den folgenden drei Gebieten absolviert werden:
            </>,
            <>
                <ul className="list-disc p-4">
                    <li>Psychotherapie für Erwachsene</li>
                    <li>Psychotherapie für Kinder und Jugendliche</li>
                    <li>Neuropsychologische Psychotherapie</li>
                </ul>
            </>,
            <>
                Während die ersten zwei Gebiete bereits die Qualifizierung und Fachkunde in der Systemischen Therapie
                als Richtlinienverfahren beinhalten, können im Rahmen der Neuropsychologie systemisch fundierte Methoden
                und Techniken begleitend erworben werden.
            </>,
        ],
    },
    {
        type: "infoEvents",
        title: "Infoabende",
        categories: ["FP"],
    },
    {
        type: "simpleCard",
        title: "Kein passender Termin dabei?",
        text: "Wir ergänzen stetig weitere Termine.",
        image: notebookClockImg,
    },
];

export const carouselCards: CarouselImageCardType[] = [
    {
        type: "image",
        image: notebookCoffeeMiniImg,
        text: "Infoveranstaltungen",
        href: "veranstaltungen",
    },
    {
        type: "image",
        image: robotAidSmallImg,
        text: "Fachpsychotherapeutische Weiterbildung",
        href: "/fachpsychotherapeutische-weiterbildung",
    },
    {
        type: "image",
        image: systemicaTrioSmallImg,
        text: "Fachpsychotherapie - Erwachsene",
        href: "/fachpsychotherapie-fuer-erwachsene",
    },
    {
        type: "image",
        image: trioPuppetsMiniImg,
        text: "Fachpsychotherapie - Kinder und Jugendliche",
        href: "/fachpsychotherapie-fuer-kinder-und-jugendliche",
    },
    {
        type: "image",
        image: robotOpenDoorMiniImg,
        text: "Bewerbung",
        href: "/bewerbung-fachpsychotherapeutin",
    },
];

export const cardsOnBlueBg: CarouselCustomCardType[] = [
    {
        type: "custom",
        title: "Fachpsychotherapie für Erwachsene",
        content: [
            <>
                Mit praktischer ambulanter Weiterbildung bei Systemica oder kooperierender externer
                Weiterbildungsstätte.
            </>,
        ],
        links: [
            {
                text: "Fachpsychotherapie für Erwachsene",
                href: "/fachpsychotherapie-fuer-erwachsene",
            },
            {
                text: "Veranstaltungen",
                href: "/veranstaltungen",
            },
        ],
        image: systemicaTrioMediumImg,
    },
    {
        type: "custom",
        title: "Fachpsychotherapie für Kinder und Jugendliche",
        content: [
            <>
                Mit praktischer ambulanter Weiterbildung bei Systemica oder kooperierender externer
                Weiterbildungsstätte.
            </>,
        ],
        links: [
            {
                text: "Fachpsychotherapie für Kinder und Jugendliche",
                href: "/fachpsychotherapie-fuer-kinder-und-jugendliche",
            },
            {
                text: "Veranstaltungen",
                href: "/veranstaltungen",
            },
        ],
        image: trioPuppetsMediumImg,
    },
    {
        type: "custom",
        title: "Fachpsychotherapie für Neuropsychologie",
        content: [
            <>Mit einem anerkennungsfähigem Jahr im Gebiet für Erwachsene oder Kinder und Jugendliche bei Systemica.</>,
        ],
        links: [
            {
                text: "Fachpsychotherapie für Neuropsychologie",
                href: "/fachpsychotherapie-fuer-neuropsychologie",
            },
            {
                text: "Veranstaltungen",
                href: "/veranstaltungen",
            },
        ],
        image: neuronRobotMediumImg,
    },
];

export const gridSectionsData2: GridSectionsDataType = [
    {
        type: "paragraph",
        title: "Aufbau und Inhalte der fachpsychotherapeutischen Weiterbildung",
        size: "text-2xl md:text-3xl",
        paragraphs: [
            <>
                Die fachpsychotherapeutische Weiterbildung erfolgt in Vollzeit über mindestens fünf Jahre. Bei Teilzeit
                erhöht sich die jeweilige Dauer entsprechend. Im Rahmen der Weiterbildung sind jeweils mindestens zwei
                Jahre in der ambulanten und stationären psychotherapeutischen Patient:innenversorgung vorgesehen. Ein
                weiteres Jahr kann entweder ambulant oder stationär erfolgen oder auch im psychotherapienahen Bereich
                oder Beratungsumfeld erbracht werden. Weiterhin ist es möglich das zusätzliche Jahr in einem anderen
                Gebiet, als der gewählten Fachpsychotherapiebezeichnung, zu erbringen. Während der Weiterbildung sind
                eigene Behandlungsfälle zu dokumentieren, sowie verfahrensspezifische Theorie und Selbsterfahrung zu
                erbringen.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Fachpsychotherapeutische Weiterbildung bei Systemica",
        size: "text-2xl md:text-3xl",
        paragraphs: [
            <>
                Systemica ist ein innovatives und dynamisches Weiterbildungsinstitut mit systemisch-integrativer
                Ausrichtung. So stellen wir systemisch-integrativ andere therapeutische Verfahren utilisierend in den
                systemischen Kontext. Wir greifen auf eine mehrjährige Erfahrung in der PiA-freundlichen und fairen
                Ausbildung von Psychologischen Psychotherapeut:innen zurück und können daher erfolgreiche
                praxisorientierte und wissenschaftlich evidenzbasierte Konzepte für die fachpsychotherapeutische
                Weiterbildung vorweisen. Neben unserer systemischen Grundorientierung haben Sie die Möglichkeit
                fundierte Einblicke in viele andere psychotherapeutische Verfahren, wie beispielsweise
                Gesprächspsychotherapie, Hypnotherapie und hypnosystemische Therapie, Schematherapie,
                Körperpsychotherapie, Verhaltenstherapie und tiefenpsychologisch fundierte Psychotherapie zu erhalten.
                Wir bieten Ihnen zahlreiche Zusatzleistungen, wie ein allgemein-integratives Rahmenprogramm oder unsere
                bewährte Blockwoche, die Ihnen nach dem Studium weiteres Praxiswissen vermittelt und Ihnen den Start
                Ihrer eigenen psychotherapeutischen Tätigkeit leichter macht.
            </>,
        ],
    },
];

export const therapyTypes: TherapyTypesType[] = [
    {
        type: "therapy",
        image: chessBoardMediumImg,
        title: "Systemische Therapie",
        subTitle: "(ST)",
        btnHref: "/systemische-therapie",
        cards: [
            {
                icon: toyPersonIcon,
                text: (
                    <>
                        <p>
                            <span className="font-bold">komplexes wirklichkeitskonstruierendes</span> biopsychosoziales{" "}
                            <span className="font-bold">System</span>
                        </p>
                    </>
                ),
            },
            {
                icon: openBookIcon,
                text: (
                    <>
                        <p className="font-bold">Lösungs- und Ressourcenorientierung</p>
                    </>
                ),
            },
            {
                icon: curlyBracketsIcon,
                text: (
                    <>
                        <p>
                            <span className="font-bold">Ablehnung</span> der Stigmatisierung,{" "}
                            <span className="font-bold">Kontextspezifität</span>
                        </p>
                    </>
                ),
            },
            {
                icon: clippedPaperIcon,
                text: (
                    <>
                        <p>
                            <span className="font-bold">transgenerationale</span> Weitergabe{" "}
                            <span className="font-bold">Ursprungsfamilie</span>
                        </p>
                    </>
                ),
            },
            {
                icon: flameIcon,
                text: (
                    <>
                        <p>
                            <span className="font-bold">zirkuläre</span> problembehaftete{" "}
                            <span className="font-bold">Kommunikation</span> und{" "}
                            <span className="font-bold">Interaktion</span>
                        </p>
                    </>
                ),
            },
            {
                icon: trafficRightIcon,
                text: (
                    <>
                        <p>
                            <span className="font-bold">transdiagnostisch, Positives</span> und{" "}
                            <span className="font-bold">Ausnahmen</span>
                        </p>
                    </>
                ),
            },
            {
                icon: heartbeatIcon,
                text: (
                    <>
                        <p>
                            Ausdruck eines <span className="font-bold">Lösungsversuchs</span>
                        </p>
                    </>
                ),
            },
            {
                icon: gearIcon,
                text: (
                    <>
                        <p>
                            Aufrechterhaltung <span className="font-bold">problemstabilisierender</span> Erlebens und
                            Verhaltens <span className="font-bold">Muster</span>
                        </p>
                    </>
                ),
            },
            {
                icon: starIcon,
                text: (
                    <>
                        <p>
                            <span className="font-bold">Vergrößerung</span> patient:inneneigener{" "}
                            <span className="font-bold">Wahlmöglichkeiten</span>
                        </p>
                    </>
                ),
            },
        ],
    },
    {
        type: "therapy",
        image: brainWorkMediumImg,
        title: "Verhaltenstherapie",
        subTitle: "(VT)",
        btnHref: "/verhaltenstherapie",
        cards: [
            {
                icon: toyPersonIcon,
                text: (
                    <>
                        <p>
                            <span className="font-bold">selbststeuerendes aktives Individuum,</span> das von der{" "}
                            <span className="font-bold">Umwelt</span> beeinflusst wird
                        </p>
                    </>
                ),
            },
            {
                icon: openBookIcon,
                text: (
                    <>
                        <p className="font-bold">Symptom- und Bewältigungsorientierung</p>
                    </>
                ),
            },
            {
                icon: curlyBracketsIcon,
                text: (
                    <>
                        <p className="font-bold">
                            sachlich, normativ, Patient:innen <span className="font-normal">sind</span> Diagnosen
                        </p>
                    </>
                ),
            },
            {
                icon: clippedPaperIcon,
                text: (
                    <>
                        <p>
                            Sozialtraumatische <span className="font-bold">Erfahrungen</span>, Erziehung und{" "}
                            <span className="font-bold">Modellverhalten</span>
                        </p>
                    </>
                ),
            },
            {
                icon: flameIcon,
                text: (
                    <>
                        <p>
                            ausbleibende oder fehlende <span className="font-bold">Lernerfahrung</span>
                        </p>
                    </>
                ),
            },
            {
                icon: trafficRightIcon,
                text: (
                    <>
                        <p>
                            genaue <span className="font-bold">Operationalisierung</span> von{" "}
                            <span className="font-bold">Beschwerden</span>
                        </p>
                    </>
                ),
            },
            {
                icon: heartbeatIcon,
                text: (
                    <>
                        <p>
                            defizitär <span className="font-bold">dysfunktional</span> maladpativ
                        </p>
                    </>
                ),
            },
            {
                icon: gearIcon,
                text: (
                    <>
                        <p className="font-bold">
                            Vermeidung <span className="font-normal">und</span> Verstärkung
                        </p>
                    </>
                ),
            },
            {
                icon: starIcon,
                text: (
                    <>
                        <p className="font-bold">
                            Verstärkung <span className="font-normal">der</span> Problemlösekompetenz
                        </p>
                    </>
                ),
            },
        ],
    },
    {
        type: "therapy",
        image: sofaRobotMediumImg,
        title: "Psychodynamische Therapie",
        subTitle: "(TP, AP)",
        btnHref: "/tiefenpsychologisch-fundierte-psychotherapie",
        cards: [
            {
                icon: toyPersonIcon,
                text: (
                    <>
                        <p>
                            <span className="font-bold">Individuum</span>, das sich nicht{" "}
                            <span className="font-bold">vollständig selbst erschließen</span> kann
                        </p>
                    </>
                ),
            },
            {
                icon: openBookIcon,
                text: (
                    <>
                        <p className="font-bold">Patient:innenorientierung</p>
                    </>
                ),
            },
            {
                icon: curlyBracketsIcon,
                text: (
                    <>
                        <p>
                            <span className="font-bold">dispositional defizitäre</span> Beschreibungen
                        </p>
                    </>
                ),
            },
            {
                icon: clippedPaperIcon,
                text: (
                    <>
                        <p className="font-bold">
                            frühkindliche Erfahrungen <span className="font-normal">und</span> Familiengeschichte
                        </p>
                    </>
                ),
            },
            {
                icon: flameIcon,
                text: (
                    <>
                        <p>
                            kompromissbildende <span className="font-bold">Konflikte</span> geringes{" "}
                            <span className="font-bold">Strukturniveau</span>
                        </p>
                    </>
                ),
            },
            {
                icon: trafficRightIcon,
                text: (
                    <>
                        <p className="font-bold">
                            unbewusste <span className="font-normal">Zusammenhänge</span> aufdecken
                        </p>
                    </>
                ),
            },
            {
                icon: heartbeatIcon,
                text: (
                    <>
                        <p className="font-bold">
                            Symptome <span className="font-normal">als Ausdruck der</span> Kompromissbildung
                        </p>
                    </>
                ),
            },
            {
                icon: gearIcon,
                text: (
                    <>
                        <p className="font-bold">
                            primärer, sekundärer <span className="font-normal">und</span> tertiärer Krankheitsgewinn
                        </p>
                    </>
                ),
            },
            {
                icon: starIcon,
                text: (
                    <>
                        <p>
                            <span className="font-bold">Einsicht</span> In die zugrundeliegende{" "}
                            <span className="font-bold">Problematik</span> gewinnen
                        </p>
                    </>
                ),
            },
        ],
    },
];

export const therapyClassifications = [
    "Menschenbild",
    "Therapeutische Orientierung",
    "Krankheitsbegriff und Sprache",
    "Rolle der Biographie",
    "Entstehung psychischer Krankheiten",
    "Rolle der Diagnostik",
    "Rolle von Symptomen",
    "Funktionalität von Symptomen",
    "zentrales Behandlungsmotiv",
];

export const accordionData: AccordionType = {
    type: "accordion",
    title: "Häufig gestellte Fragen",
    accordionData: [
        {
            title: "Bieten Sie die ambulante Weiterbildung an?",
            content:
                "Systemica bietet eine bis zu dreijährige ambulante Weiterbildungszeit in Gebiet Psychotherapie für Erwachsene an. Geplant ist die Erweiterung im Bereich Kinder und Jugendliche.",
        },
        {
            title: "Bieten Sie auch die stationäre Weiterbildung an?",
            content:
                "Systemica kooperiert auch mit stationären Weiterbildungseinrichtungen, um Ihnen eine Weiterbildung aus einer Hand anbieten zu können. Fairerweise können wir eine fünfjährige Weiterbildungszeit aber nicht allen Interessierten anbieten.",
        },
        {
            title: "Kann ich bei Ihnen Theorie, Selbsterfahrung oder Supervision absolvieren, wenn ich in einer anderen externen Weiterbildungsstätte bin?",
            content:
                "Sie können bei Systemica in Kooperation Theorie, Selbsterfahrungs- und Supervisionsveranstaltungen besuchen, die Ihre Weiterbildungsstätte anerkennt.",
        },
        {
            title: "Kann ich auch als Neuropsychologische Psychotherapeut:in zu Systemica?",
            content:
                "Im Rahmen Ihrer Fachpsychotherapieweiterbildung in Neuropsychologischer Psychotherapie müssen Sie in einem anderen Richtlinienverfahren 120 UE Theorie, 50 UE Selbsterfahrung und 20 UE Supervision absolvieren. Hierzu können Sie extern mit uns kooperieren oder bis zu 12 Monaten anerkennungsfähig bei uns tätig sein.",
        },
    ],
};

export const shadedParagraph = {
    type: "shadedParagraph",
    title: "Wurden nicht alle Fragen beantwortet?",
    content: (
        <>
            Schreiben Sie uns gerne eine <Link href={"mailto:kontakt@systemica-institut.de"}>E-Mail</Link> oder rufen
            Sie an unter <Link href={"tel:073171886240"}>0731 718 862 40</Link>.
        </>
    ),
};

export const formInputGroups: FormInputGroupType[] = [
    {
        title: "Persönliche Angaben",
        fields: [
            {
                type: "select",
                options: ["", "Herr", "Frau", "Divers"],
                name: "salutation",
                placeholder: "Anrede",
                value: "",
                classNames: "md:col-start-1 md:col-span-1",
            },
            {
                type: "text",
                name: "title",
                placeholder: "Titel",
                value: "",
                classNames: "md:col-start-2 md:col-span-1",
            },
            {
                type: "text",
                name: "fname",
                placeholder: "Vorname *",
                value: "",
                classNames: "md:row-start-2 md:col-span-2",
                required: true,
            },
            {
                type: "text",
                name: "lname",
                placeholder: "Nachname *",
                value: "",
                classNames: "md:row-start-2 md:col-span-2",
                required: true,
            },
            {
                type: "number",
                name: "phone",
                placeholder: "Telefon *",
                value: "",
                classNames: "md:row-start-3 md:col-span-2",
                required: true,
            },
            {
                type: "email",
                name: "email",
                placeholder: "E-Mail *",
                value: "",
                classNames: "md:row-start-3 md:col-span-2",
                required: true,
            },
        ],
        classNames: "grid gap-8 mb-4 md:grid-cols-4",
    },
    {
        title: "Angaben zur Weiterbildung",
        fields: [
            {
                type: "select",
                options: [
                    "",
                    "Systemische Therapie Erwachsene",
                    "Systemische Therapie Kinder und Jugendliche",
                    "Systemische Therapie im Rahmen der Neuropsychologischen Psychotherapie",
                ],
                name: "bitte-auswählen",
                placeholder: "Ich interessiere mich für das folgende Gebiet *",
                value: "",
                classNames: "md:row-start-2 md:col-span-4",
                required: true,
            },
            {
                type: "select",
                multipleSelect: true,
                options: [
                    "Spezielle Schmerzpsychotherapie",
                    "Systemische Therapie Erwachsene",
                    "Systemische Therapie Kinder und Jugendliche",
                ],
                name: "spezielle-schmerzpsychotherapie",
                placeholder: "Ich interessiere mich für die folgenden Bereiche *",
                value: "",
                classNames: "md:row-start-3 md:col-span-4",
                required: true,
            },
        ],
        classNames: "grid gap-8 mb-4 md:grid-cols-4",
    },
    {
        title: "Nachricht und Anlagen",
        fields: [
            {
                type: "textarea",
                name: "message",
                placeholder: "Nachricht *",
                value: "",
                classNames: "",
                required: true,
            },
        ],
        classNames: "grid gap-8 mb-4",
    },
];
