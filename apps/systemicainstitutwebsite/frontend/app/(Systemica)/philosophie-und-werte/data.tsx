import { BlueBackgroundSectionCardType, FormInputGroupType, HomeSectionType } from "@interfaces/index";
import openDoorImg from "@/public/images/photos/open-door.png";
import talkieCansImg from "@/public/images/photos/talkie-cans.png";
import blackWhiteHelpingHandImg from "@/public/images/photos/black-white-helping-hand.png";
import systemicaPearlsImg from "@/public/images/photos/systemica-pearls.png";
import beamBalanceStonesImg from "@/public/images/photos/beam-balance-stones.png";

export const heroSection: HomeSectionType = {
    title: "Philosophie und Werte",
    text: "Werte formen Menschen. Sie bestimmen unser Verhalten und prägen unser Zusammenleben. Bei Systemica richten wir unser Handeln an den folgenden Kernwerten aus, die uns als Kompass und Richtschnur dienen.",
    bgColor: "bg-[#F8F9FA]",
};

export const doorSection: HomeSectionType = {
    title: "Offenheit und Interesse",
    text: "Wir begegnen unseren Teilnehmer:innen in Aus-, Fort- und Weiterbildung neugierig und unvoreingenommen auf Augenhöhe. Unterschiedliche Meinungen und Lösungsansätze sind willkommen. Bei Konflikten besitzen wir die Eigenschaft, immer wieder aufeinander zuzugehen und Kompromisse zu finden.",
    links: [
        {
            text: "Unsere weiteren Werte",
            href: "/philosophie-und-werte#werte",
        },
    ],
    bgColor: "bg-[#fff]",
    image: openDoorImg,
};

export const blueBackgroundSectionCards: BlueBackgroundSectionCardType[] = [
    {
        type: "tab",
        title: "Dialogorientierte Lehre",
        text: "Wir möchten ein ideales Lern- und Arbeitsumfeld für alle Aus-, Fort- und Weiterbildungsteilnehmer:innen sowie unseren Lehrtherapeut:innen schaffen. Kurze Kommunikationswege und ein lösungsorientierter Feedbackprozess sollen dabei helfen, Problemfelder zu identifizieren und zu beheben.",
        image: talkieCansImg,
        gridClasses: "md:row-start-1 md:col-span-6",
    },
    {
        type: "tab",
        title: "Diversität",
        text: "Unabhängig von Leistung, sozialem Status, Religion, Geschlecht oder der Hautfarbe sind alle Menschen gleich. Wir wertschätzen einander für unterschiedliche Fähigkeiten und fördern uns gegenseitig, um neue Ressourcen zu entwickeln und zu stärken.",
        image: blackWhiteHelpingHandImg,
        gridClasses: "md:row-start-1 md:col-span-4",
    },
    {
        type: "tab",
        title: "Transparenz",
        text: "Wir kommunizieren Entscheidungen transparent nach außen. Jeder hat ein Mitspracherecht. Gemeinsam werden wir die Fort- und Weiterentwicklung des Instituts planen und umsetzen.",
        image: systemicaPearlsImg,
        gridClasses: "md:row-start-2 md:col-span-5",
    },
    {
        type: "tab",
        title: "Fairness",
        text: "Wir verstehen, dass Teilnehmer:innen unterschiedliche Erwartungen und Voraussetzungen haben. Systemica steht für einen fairen Ausgleich zwischen Kosten und der Vergütung der geleisteten Ambulanzstunden.",
        image: beamBalanceStonesImg,
        gridClasses: "md:row-start-2 md:col-span-5",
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
        title: "Nachricht",
        fields: [
            {
                type: "text",
                name: "message",
                placeholder: "Betreff *",
                value: "",
                classNames: "",
                required: true,
            },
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
