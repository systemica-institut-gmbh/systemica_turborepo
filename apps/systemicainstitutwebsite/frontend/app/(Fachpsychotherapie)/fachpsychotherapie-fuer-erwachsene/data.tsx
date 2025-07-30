import Link from "next/link";

import {
    CarouselImageCardType,
    HomeSectionType,
    GridSectionsDataType,
    BlueBackgroundSectionCardType,
    FormInputGroupType,
} from "@interfaces/index";

import systemicaTrioImg from "@/public/images/people/systemica-trio.png";
import notebookClockImg from "@/public/images/photos/notebook-clock.png";
import notebookCoffeeMiniImg from "@/public/images/photos/notebook-coffee-mini.png";
import trioPuppetsMiniImg from "@/public/images/photos/trio-puppets-mini.png";
import robotOpenDoorMiniImg from "@/public/images/photos/robot-open-door-mini.png";
import robotAidSmallImg from "@/public/images/photos/robot-aid-small.png";
import systemicaTrioSmallImg from "@/public/images/people/systemica-trio-small.png";
import phoneIcon from "@/public/images/icons/phone-green.svg";
import mailIcon from "@/public/images/icons/mail-green.svg";
import madlenRighiImg from "@/public/images/people/madlen-righi.png";
import robotInCucumbersImg from "@/public/images/photos/robot-in-cucumbers.png";
import backToBackRobotsMediumImg from "@/public/images/photos/back-to-back-robots-medium.png";
import saladLikeImg from "@/public/images/photos/salad-like.png";
import crackedSkullImg from "@/public/images/photos/cracked-skull.png";
import trioChairsMediumImg from "@/public/images/photos/trio-chairs-medium.png";
import flowerRockRopeMediumImg from "@/public/images/photos/flower-rock-rope-medium.png";
import pestleMotorMediumImg from "@/public/images/photos/pestle-motor-medium.png";
import fingerFocusImg from "@/public/images/people/finger-focus.png";
import brainWorkImg from "@/public/images/photos/brain-work.png";
import headTreeWateringImg from "@/public/images/photos/head-tree-watering.png";
import sofaRobotImg from "@/public/images/photos/sofa-robot.png";

import sabinaHaaseImg from "@/public/images/people/sabina-haase.png";

export const heroSection: HomeSectionType = {
    title: "Fachpsychotherapie für Erwachsene",
    text: "Systemisch-integrative Weiterbildung in Fachpsychotherapie für Erwachsene.",
    image: systemicaTrioImg,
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
        title: "Fachpsychotherapie für Erwachsene",
        size: "text-2xl md:text-3xl",
        paragraphs: [
            <>
                Die systemisch-integrative psychotherapeutische Weiterbildung in Fachpsychotherapie für Erwachsene führt
                zur Fachkunde in Systemischer Therapie und ermöglicht die eigenständige Aufnahme einer
                psychotherapeutischen Tätigkeit im ambulanten, stationären oder teilstationären Kontext. Systemica
                besitzt die dreijährige ambulante Weiterbildungsbefugnis für Fachpsychotherapie gemäß der LPK BW. Die
                Weiterbildung zur Fachpsychotherapeut:in mit zahlreichen Zusatzleistungen können wir Ihnen gegenwärtig
                in Ulm in Voll- oder auch in Teilzeit anbieten.
            </>,
            <>
                Im Rahmen der fachpsychotherapeutischen Weiterbildung erhalten Sie neben fundierten systemischem
                Basiswissen und Grundlagen fundierte Einblicke in die Systemtheorie und deren Anwendung im
                therapeutischen Setting. In wissenschaftlich fundierten und praxisnahen Workshops lernen Sie die
                systemische Denk- und Handlungsweise kennen und entwickeln einen ressourcen- und lösungsorientierten
                Blick auf psychische Symptome, Diagnosen und Krankheiten. Die Selbsterfahrung dient der Analyse
                sinnstiftender sozialer Interaktionsräume sowie dem Entdecken eigener Ressourcen. Sie reflektieren
                Therapieinteraktionen und erschließen sich neue Handlungsräume, während Sie Ihre individuelle
                systemische Haltung entwickeln. Im Rahmen der ambulanten Weiterbildung behandeln Sie unter Supervision
                eigene Patient:innen, die Sie zusätzlich intervisionär und unter Anleitung von erfahrenen
                Psychotherapeut:innen in kasuistischen Kolloquien und Supervisionen besprechen.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Weiterbildungsinhalte und zeitlicher Ablauf",
        size: "text-2xl md:text-3xl",
        paragraphs: [
            <>
                Die Weiterbildung in Fachpsychotherapie für Erwachsene dauert mindestens fünf Jahre. Bei Systemica
                können Sie bis zu drei anerkennungsfähige Jahre im Rahmen der ambulanten psychotherapeutischen
                Versorgung von Erwachsenen erbringen. Außerdem können Sie bis zu einem Jahr anerkennungsfähig mit
                Kindern und Jugendlichen arbeiten. Während der Tätigkeit bei Systemica sind Sie
                sozialversicherungspflichtig angestellt und erhalten alle für Ihre Weiterbildung notwendigen Inhalte.
                Die zu erbringenden Weiterbildungsinhalte richten sich nach der Weiterbildungsordnung für
                Psychotherapeut:innen der LPK BW und umfassen neben der theoretischen Weiterbildung in systemischer
                Einzel- und Gruppenpsychotherapie, eigene therapeutische Fallbehandlungen in verschiedenen Settings, die
                Selbsterfahrung, die Supervision und die Gutachtenerstellung. Bei Systemica dokumentieren Sie alle
                erbrachten Weiterbildungsbestandteile digital und haben jederzeit eine Übersicht über Ihren
                Weiterbildungsfortschritt. Um eine genauere Beschreibung der Weiterbildungsinhalte, einschließlich der
                jeweils nachzuweisenden Unterrichtseinheiten zu erhalten, werfen Sie bitte einen Blick in unsere
                Weiterbildungskonzepte zur{" "}
                <Link href={"/docs/Fachpsychotherapie für Erwachsene - Gebiet.pdf"} target="_blank">
                    Fachpsychotherapie für Erwachsene - Gebiet
                </Link>{" "}
                sowie{" "}
                <Link href={"/docs/Fachpsychotherapie für Erwachsene - Bereich.pdf"} target="_blank">
                    Fachpsychotherapie für Erwachsene - Bereich
                </Link>
                .
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Weiterbildungscurriculum und Zusatzqualifikationen",
        size: "text-2xl md:text-3xl",
        paragraphs: [
            <>
                Unser Weiterbildungskonzept ist innovativ und praxiserprobt. Es berücksichtigt alle systemischen
                Strömungen und Richtungen. Schulenübergreifend stellen wir auch andere therapeutische Verfahren,
                Methoden und Techniken in den systemischen Kontext, sodass eine systemische Psychotherapieweiterbildung
                mit integrativem Fokus angeboten werden kann. Unser Curriculum wird laufend evaluiert und
                fortentwickelt.
            </>,
            <>
                Unser Weiterbildungskonzept für die Fachpsychotherapie für Erwachsene lässt die Möglichkeit offen
                weitere Fachkunden in Verhaltenstherapie oder tiefenpsychologisch fundierter Psychotherapie zu erwerben.
                Außerdem qualifizieren wir Sie in zahlreichen Zusatzqualifikationen, wie übende und suggestive
                Verfahren, Hypnose, EMDR und Gruppenpsychotherapie. Zusätzlich haben Sie die Möglichkeit durch unser
                breites Aus-, Fort- und Weiterbildungsangebot individuelle Schwerpunkte zu setzen und sich unteranderem
                in Schematherapie, Psychoonkologie oder Traumatherapie fortzubilden.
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
                title: "Fachpsychotherapie für Erwachsene - Gebiet",
                link: "/docs/Fachpsychotherapie für Erwachsene - Gebiet.pdf",
            },
            {
                title: "Fachpsychotherapie für Erwachsene - Bereich",
                link: "/docs/Fachpsychotherapie für Erwachsene - Bereich.pdf",
            },
        ],

        btn: {
            text: "Jetzt Bewerben",
            href: "#bewerbung",
        },
    },
];

export const misalignedGridSectionCards: BlueBackgroundSectionCardType[] = [
    // first 3... the last should occupy the whole row
    {
        type: "tab",
        title: "Verhaltenstherapie",
        text: "Wir möchten ein ideales Lern- und Arbeitsumfeld für alle Teilnehmer*innen unserer Ausbildung, Fortbildung und Weiterbildung sowie unseren Lehrtherapeut*innen schaffen. Kurze Kommunikationswege und ein lösungsorientierter Feedbackprozess sollen dabei helfen, Problemfelder zu identifizieren und zu beheben. Text bitte kürzen",
        image: brainWorkImg,
        gridClasses: "md:row-start-1 md:col-span-6",
    },
    {
        type: "tab",
        title: "Gesprächstherapie",
        text: "Unabhängig von Leistung, sozialem Status, Religion, Geschlecht oder der Hautfarbe sind alle Menschen gleich. Wir wertschätzen einander für unter-schiedliche Fähigkeiten und fördern uns gegenseitig, um Text bitte kürzen",
        image: headTreeWateringImg,
        gridClasses: "md:row-start-1 md:col-span-4",
    },
    {
        type: "tab",
        title: "Tiefenpsychologisch fundierte Psychotherapie",
        text: "Wir kommunizieren Entscheidungen transparent nach außen. Alle Teilnehmer*innen unserer Approbationsausbildung und Weiterbildung haben ein Mitspracherecht: ein eigener Ausschuss dient als Sprachrohr in unseren. Text bitte kürzen",
        image: sofaRobotImg,
        gridClasses: "md:row-start-2 md:col-span-10",
    },
    // second 4
    {
        type: "tab",
        title: "Gruppenpsychotherapie",
        text: "Gruppentherapeutische Interventionen sind sehr effektiv und erfolgsversprechend. Patient:innen können gemeinsam gewählte Problemkonstruktionen in Frage stellen und sich wechselseitig alternative Lösungsangebote machen. Die Gruppe stärkt soziale Kompetenzen und das Selbstbewusstsein von Teilnehmer:innen.",
        image: trioChairsMediumImg,
        gridClasses: "md:row-start-1 md:col-span-6",
    },
    {
        type: "tab",
        title: "EMDR",
        text: "EMDR ist eine schulenübergreifende wissenschaftlich gut untersuche und anerkannte Methode zur Behandlung von Trauma und Traumafolgestörungen, sowie phobischen oder somatoformen Erleben.",
        image: flowerRockRopeMediumImg,
        gridClasses: "md:row-start-1 md:col-span-4",
    },
    {
        type: "tab",
        title: "Übende und suggestive Verfahren",
        text: "Die Progressive Muskelrelaxation (PMR) und das Autogene Training (AT) sind von Patient:innen gut  zu erlernende und palliativ orientierte Techniken zur Stressreduktion und -bewältigung.",
        image: pestleMotorMediumImg,
        gridClasses: "md:row-start-2 md:col-span-5",
    },
    {
        type: "tab",
        title: "Hypnose",
        text: "Die Hypnose dient der Tranceinduktion zur Reduktion des rational orientierten Alltagsbewusstseins von Patient:innen, um mit dem Unbewussten Kontakt aufzunehmen und hilfreiche Suggestionen und positive Veränderungen anzustoßen.",
        image: fingerFocusImg,
        gridClasses: "md:row-start-2 md:col-span-5",
    },
    // trird 4
    {
        type: "tab",
        title: "Schematherapie",
        text: "Schematherapie ist ein anteilsbasierter und emotionsfokussierter therapeutischer Ansatz. Schematherapeutisch werden besitzergreifende Modi und überdauernde Schemata über Imaginationstechniken und Stuhlarbeiten und -dialoge bearbeitet.",
        image: robotInCucumbersImg,
        gridClasses: "md:row-start-1 md:col-span-6",
    },
    {
        type: "tab",
        title: "Paartherapie",
        text: "Paarberatung und -therapie fokussiert Fühl-, Denk- und Verhaltensmuster in Paarbeziehungen. Problemunterhaltende Kommunikations- und Interaktionsmuster können Liebe, Intimität und wechselseitiges Vertrauen untergraben und zu wenig günstigen Prozessen führen. Therapeutisch wird an der Wiederentdeckung des gemeinsamen Paarcharakters und der Auflösung konfliktbehafteter Muster gearbeitet.",
        image: backToBackRobotsMediumImg,
        gridClasses: "md:row-start-1 md:col-span-4",
    },
    {
        type: "tab",
        title: "Psychoonkologie",
        text: "Psychoonkologie fokussiert die psychischen Auswirkungen einer Krebserkrankung für Betroffene und deren Angehörige. Ziel ist die das Angebot einer supportiv-unterstützenden Begleitung, die über die Palliativpsychologie hinausgeht.",
        image: saladLikeImg,
        gridClasses:
            "md:row-start-2 md:col-span-10 md:grid md:grid-cols-2 [&_img]:-mt-10 [&_img]:md:-mt-40 [&_img]:md:pr-6",
    },
    // {
    //   type: 'tab',
    //   title: 'Traumatherapie',
    //   text: 'Wir verstehen, dass Teilnehmer*innen der Ausbildung, Fortbildung und Weiterbildung unterschiedliche Erwartungen und Voraussetzungen haben. Systemica steht für einen fairen Ausgleich zwischen Text bitte kürzen',
    //   image: crackedSkullImg,
    //   gridClasses: 'md:row-start-2 md:col-span-10',
    //     // 'md:row-start-2 md:col-span-5 [&_img]:md:translate-y-[15%] [&_img]:-mt-10 [&_img]:md:-mt-40',
    // },
];

export const gridSectionsData2: GridSectionsDataType = [
    {
        type: "paragraph",
        title: "Zielgruppe und Voraussetzungen",
        size: "text-2xl md:text-3xl",
        paragraphs: [
            <>
                Die Weiterbildung richtet sich an Absolvent:innen eines Masterstudiengangs in Psychologie und
                Psychotherapie mit erfolgter Approbationsprüfung oder bereits erfolgtem Weiterbildungsabschnitt im
                stationären oder institutionellen Bereich. Da Sie bis zu einem Jahr auch in einem anderen Gebiet, als
                der gewählten Fachpsychotherapiebezeichnung, erbringen können, freuen wir uns auch über Bewerbungen von
                Psychotherapeut:innen in Weiterbildung für Kinder und Jugendliche oder Neuropsychologischer
                Psychotherapie.
            </>,
        ],
    },
    {
        type: "paragraph",
        title: "Abschluss der Weiterbildung in Fachpsychotherapie für Erwachsene",
        size: "text-2xl md:text-3xl",
        paragraphs: [
            <>
                Die Weiterbildung schließt mit der Weiterbildungsbezeichnung Fachpsychotherapeut:in für Erwachsene gemäß
                der Weiterbildungsordnung für Psychotherapeut:innen der LPK BW ab. Hierzu ist das Einreichen von sechs
                Prüfungsfällen sowie eine halbstündige mündliche Prüfung notwendig.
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
