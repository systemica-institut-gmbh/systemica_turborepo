import { HomeSectionType } from "@interfaces/index";

import systemicaTrioImg from "@/public/images/people/systemica-trio.png";
import duoRobotDiceImg from "@/public/images/photos/duo-robot-dice-discussion.png";
import trioPuppetsImg from "@/public/images/photos/trio-puppets.png";
import robotsRopeKnotImg from "@/public/images/photos/robot-rope-knot.png";
import robotOpenDoorImg from "@/public/images/photos/robot-open-door.png";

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
        bgColor: "bg-[#F8F9FA]",
    },
    {
        title: "Psychotherapieausbildung Psychologische Psychotherapie",
        text: "Systemisch-integrative Ausbildung in Psychologischer Psychotherapie, um mit Erwachsenen, Kindern und Jugendlichen zu arbeiten.",
        links: [
            {
                text: "Psychologische Psychotherapie",
                href: "/psychologische-psychotherapie",
            },
            {
                text: "Bewerbung",
                href: "/bewerbung",
            },
        ],
        image: duoRobotDiceImg,
        bgColor: "bg-[#F8F9FA]",
    },
    {
        title: "Psychotherapieausbildung Kinder- und Jugendlichenpsychotherapie",
        text: "Systemisch-integrative Ausbildung in Kinder- und Jugendlichentherapie, um mit Kindern, Jugendlichen und Familien zu arbeiten.",
        links: [
            {
                text: "Kinder- und Jugendlichenpsychotherapie",
                href: "/kinder-und-jugendlichenpsychotherapie",
            },
            {
                text: "Bewerbung",
                href: "/bewerbung",
            },
        ],
        image: trioPuppetsImg,
        bgColor: "bg-[#F8F9FA]",
    },
];

export const homeShadedSections: HomeSectionType[] = [
    {
        title: "Zusatzqualifikationen unserer Approbationsausbildung",
        text: "Übende und suggestive Verfahren, Hypnose, Gruppenpsychotherapie und EMDR sind bereits im Grundcurriculum enthalten.",
        links: [
            {
                text: "Zusatzqualifikationen",
                href: "/zusatzqualifikationen",
            },
        ],
        image: robotsRopeKnotImg,
        bgColor: "bg-[#F8F9FA]",
    },
    {
        title: "Ihre Bewerbung bei Systemica",
        text: "Systemisches Denken in therapeutischen Kontexten wissenschaftlich fundiert und praxisnah erleben und gemeinsam gestalten.",
        links: [
            {
                text: "Bewerbung",
                href: "/bewerbung",
            },
        ],
        image: robotOpenDoorImg,
        bgColor: "bg-[#F8F9FA]",
    },
];
