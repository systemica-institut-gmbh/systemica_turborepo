import calendarClockImg from "@/public/images/photos/calendar-clock.png";
import robotAidImg from "@/public/images/photos/robot-aid.png";
import therapyDuoChairsImg from "@/public/images/photos/therapy-duo-chairs-tree.png";
import systemicaTrioImg from "@/public/images/people/systemica-trio.png";
import beamBalanceStonesImg from "@/public/images/photos/beam-balance-stones.png";
import classChairsImg from "@/public/images/photos/class-chairs.png";
import teamRepsImg from "@/public/images/people/team-reps.png";

import { HomeSectionType } from "@interfaces/index";

export const homeWhiteSections: HomeSectionType[] = [
    {
        title: "Approbationsausbildung",
        text: "Systemisch-integrative Ausbildung in Psychologischer Psychotherapie oder Kinder- und Jugendlichentherapie.",
        links: [
            {
                text: "Approbationsausbildung",
                href: "/approbationsausbildung",
            },
            {
                text: "Bewerbung",
                href: "/bewerbung",
            },
        ],
        image: systemicaTrioImg,
        bgColor: "bg-[#FFF]",
    },
    {
        title: "Fachpsychotherapeutische Weiterbildung",
        text: "Systemisch-integrative fachpsychotherapeutische Weiterbildung.",
        links: [
            {
                text: "Fachpsychotherapeutische Weiterbildung",
                href: "/fachpsychotherapeutische-weiterbildung",
            },
        ],
        image: robotAidImg,
        imageClasses: "px-5",
        bgColor: "bg-[#F8F9FA]",
    },
    {
        title: "Psychotherapie",
        text: "Systemisch fundierte Psychotherapie mit Einzel- und Gruppentherapieangeboten, anerkannt durch alle gesetzlichen und privaten Krankenkassen.",
        links: [
            {
                text: "Systemica Ambulanz",
                href: "https://systemica-ambulanz.de/",
                target: "_blank",
            },
            {
                text: "Patient:innenportal",
                href: "https://systemica-ambulanz.de/patientinnenportal",
                target: "_blank",
            },
        ],
        image: therapyDuoChairsImg,
        bgColor: "bg-[#FFF]",
    },
];

export const homeShadedSection: HomeSectionType[] = [
    {
        title: "Team",
        text: "Unser Lehrkörper für unsere systemisch-integrative Aus-, Fort- und Weiterbildung.",
        links: [
            {
                text: "Team",
                href: "/team",
            },
        ],
        image: teamRepsImg,
        imageClasses: "px-5",
        bgColor: "bg-[#F8F9Fa]",
    },
    {
        title: "Veranstaltungen",
        text: "Weiterentwicklung eigener Möglichkeitsräume durch individuell-praxisnahe Seminare.",
        links: [
            {
                text: "Veranstaltungen",
                href: "/veranstaltungen",
            },
        ],
        image: classChairsImg,
        bgColor: "bg-[#F8F9Fa]",
    },
    {
        title: "Philosophie und Werte",
        text: "Systemica lebt Gleichberechtigung, Diversität, dialogorientierte Lehre, Fairness und Transparenz.",
        links: [
            {
                text: "Philosophie und Werte",
                href: "/philosophie-und-werte",
            },
        ],
        image: beamBalanceStonesImg,
        imageClasses: "pl-6 pr-4",
        bgColor: "bg-[#F8F9Fa]",
    },
    {
        title: "Kalender",
        text: "Alle unsere Angebote - Workshops, Seminare und Infoabende auf einen Blick.",
        links: [
            {
                text: "Kalender",
                href: "/kalender",
            },
        ],
        image: calendarClockImg,
        bgColor: "bg-[#F8F9Fa]",
    },
];
