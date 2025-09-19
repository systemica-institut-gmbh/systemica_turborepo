import Link from "next/link";

import { CarouselImageCardType, HomeSectionType, GridSectionsDataType, FormInputGroupType } from "@interfaces/index";

import neuronRobotImg from "@/public/images/photos/neuron-robot.png";
import notebookClockImg from "@/public/images/photos/notebook-clock.png";
import notebookCoffeeMiniImg from "@/public/images/photos/notebook-coffee-mini.png";
import trioPuppetsMiniImg from "@/public/images/photos/trio-puppets-mini.png";
import robotOpenDoorMiniImg from "@/public/images/photos/robot-open-door-mini.png";
import robotAidSmallImg from "@/public/images/photos/robot-aid-small.png";
import systemicaTrioSmallImg from "@/public/images/people/systemica-trio-small.png";
import phoneIcon from "@/public/images/icons/phone-green.svg";
import mailIcon from "@/public/images/icons/mail-green.svg";
import madlenRighiImg from "@/public/images/people/madlen-righi.png";
import sabinaHaaseImg from "@/public/images/people/sabina-haase.png";

export const heroSection: HomeSectionType = {
    title: "Fachpsychotherapie für Neuropsychologie",
    text: "Anerkennungsfähiges Jahr im Gebiet Systemische Therapie für Erwachsene oder Kinder und Jugendliche oder bei Kooperation mit einer externen Weiterbildungsstätte.",
    image: neuronRobotImg,
    bgColor: "bg-[#F8F9FA]",
};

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

export const gridSectionsData: GridSectionsDataType = [
    {
        type: "paragraph",
        title: "Fachpsychotherapie für Neuropsychologische Psychotherapie",
        size: "text-2xl md:text-3xl",
        paragraphs: [
            <>
                Die Weiterbildung in Fachpsychotherapie für Neuropsychologische Psychotherapie ermöglicht die
                eigenständige neuropsychologisch psychotherapeutische Tätigkeit in der Prävention, Diagnostik, Therapie
                und Rehabilitation von Hirnfunktionsstörungen im Kinders-, Jugend- und Erwachsenenalter. Da während der
                neuropsychologischen Weiterbildung Methoden und Techniken in einem anderen Richtlinienverfahren erworben
                werden müssen, plant Systemica neuropsychologischen Fachpsychotherapeut:innen in Weiterbildung die
                Möglichkeit zu einem anerkennungsfähigen Jahr anzubieten. Alternativ können die geforderten Nachweise in
                Theorie, Selbsterfahrung und Supervision auch als externe Psychotherapeut:in absolviert werden.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Curriculum und Weiterbildungsinhalte",
        size: "text-2xl md:text-3xl",
        paragraphs: [
            <>
                Unabhängig davon ob Sie ein anerkennungsfähiges Jahr bei Systemica im Bereich für Erwachsene oder Kinder
                und Jugendliche ableisten, sind die abzuleistenden Weiterbildungsinhalte gemäß der Weiterbildungsordnung
                für Psychotherapeut:innen der LPK BW für die Fachpsychotherapie für Neuropsychologische Psychotherapie
                wie folgt:
            </>,
            <>
                <ul className="list-disc p-4">
                    <li>120 UE Theorie in Techniken und Methoden im Verfahren</li>
                    <li>20 UE Supervision im Verfahren</li>
                    <li>50 UE Selbsterfahrung im Verfahren</li>
                </ul>
            </>,
            <>
                Im Rahmen der fachpsychotherapeutischen Tätigkeit steht Ihnen unser innovatives, praxiserprobtes und
                wissenschaftlich aktuelles Weiterbildungskonzept zur Verfügung. Es berücksichtigt alle systemischen
                Strömungen und Richtungen. Schulenübergreifend werden auch andere therapeutische Verfahren, Methoden und
                Techniken in den systemischen Kontext gestellt, sodass eine fundierte Psychotherapieweiterbildung mit
                integrativem Fokus angeboten werden kann.
            </>,
            <>
                Für eine genauere Beschreibung der Systemischen Psychotherapie, des Instituts und des Ablaufs im Rahmen
                der Fachpsychotherapie für Neuropsychologische Psychotherapie, werfen Sie bitte einen Blick in unser
                Weiterbildungskonzept.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Neuropsychologische Psychotherapie und Systemische Therapie",
        size: "text-2xl md:text-3xl",
        paragraphs: [
            <>
                Neuropsychologische Psychotherapie und Systemische Therapie ergänzen sich besonders gut, da systemisches
                Arbeiten immer Netzwerkarbeit bedeutet. Insbesondere bei hirnorganisch betroffenen Patient:innen ist die
                Arbeit an individuellen Stärken, die Rekontextualisierung und Umdeutung sowie die Wiederentdeckung von
                Ressourcen im sozialen System von größter Bedeutung. Psychoedukative Ansätze zur Auswirkung
                wechselseitiger Kommunikation und Interaktion können für Patient:innen und Angehörige unglaublich
                hilfreich und sinnstiftend sein. Insbesondere durch die Arbeit in und mit Familien oder Partner:innen
                können heilsame neue Erfahrungen, Perspektiven und förderliche Lösungskonstruktionen gewonnen werden.
                Die Wiedergestaltung des eigenen Lebens und der Gewinn an individueller Freiheit und Freude, auch bei
                schweren einschneidenden körperlichen Einschränkungen, kann durch den Blick auf Positives und
                Gelingendes systemtherapeutisch häufig erarbeitet werden.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Weiterbildungsbestandteile bei externer Weiterbildungsstätte",
        size: "text-2xl md:text-3xl",
        paragraphs: [
            <>
                Falls Sie an einer anderen Weiterbildungsstätte Ihre fachpsychotherapeutische Weiterbildung machen,
                können Sie bei Systemica als externe Psychotherapeut:in Weiterbildungsbestandteile absolvieren. Bitte
                schauen Sie sich dazu die Informationen zur{" "}
                <Link href="/kooperation-bei-externer-weiterbildungsstaette">
                    Kooperation bei externer Weiterbildungsstätte
                </Link>{" "}
                an und kontaktieren Sie uns unter{" "}
                <Link href="mailto:kontakt@systemica-institut.de">kontakt@systemica-institut.de</Link>.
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
    {
        type: "card",
        text: "Bei Fragen kontaktieren Sie bitte ",
        personName: "Frau Haase.",
        links: [
            {
                icon: phoneIcon,
                text: "0731 718 862 42",
                href: "tel:073171886242",
                altText: "Phone icon",
            },
            {
                icon: mailIcon,
                text: "E-Mail schreiben",
                href: "mailto:kontakt@systemica-institut.de",
                altText: "Terminal icon",
            },
        ],
        image: sabinaHaaseImg,
        imgAltText: "Sabina Haase portrait",
        dynamicContent: true,

        mediaQueryCard: {
            type: "card",
            text: "Bei Fragen kontaktieren Sie bitte ",
            personName: "Frau Haase.",
            links: [
                {
                    icon: phoneIcon,
                    text: "0731 718 862 42",
                    href: "tel:073171886242",
                    altText: "Phone icon",
                },
                {
                    icon: mailIcon,
                    text: "E-Mail schreiben",
                    href: "mailto:kontakt@systemica-institut.de",
                    altText: "Terminal icon",
                },
            ],
            image: sabinaHaaseImg,
            imgAltText: "Sabina Haase portrait",
            absoluteImg: true,
        },
    },
    {
        type: "downloads",
        files: [
            {
                title: "Weiterbildungskonzept-Neuropsychologische Psychotherapie",
                link: "/docs/Weiterbildungskonzept-Neuropsychologische Psychotherapie.pdf",
            },
        ],

        btn: {
            text: "Jetzt Bewerben",
            href: "#bewerbung",
        },
    },
];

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
