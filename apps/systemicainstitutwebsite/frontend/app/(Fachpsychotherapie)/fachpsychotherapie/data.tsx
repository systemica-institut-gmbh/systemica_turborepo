import robotAidImg from "@/public/images/photos/robot-aid.png";
import systemicaTrioImg from "@/public/images/people/systemica-trio.png";
import trioPuppetsImg from "@/public/images/photos/trio-puppets.png";
import neuronRobotImg from "@/public/images/photos/neuron-robot.png";
import greenBrownKnotImg from "@/public/images/photos/green-brown-note.png";
import scaleHeadWoodImg from "@/public/images/photos/scale-head-wood.png";
import robotOpenDoorImg from "@/public/images/photos/robot-open-door.png";
import systemicaTrio2BorderedImg from "@/public/images/people/systemica-trio-2-bordered.png";

import { HomeSectionType } from "@interfaces/index";

export const homeWhiteSections: HomeSectionType[] = [
    {
        title: "Fachpsychotherapeutische Weiterbildung",
        text: "Systemisch-integrative Fachpsychotherapeutische Weiterbildung.",
        links: [
            {
                text: "Fachpsychotherapeutische Weiterbildung",
                href: "/fachpsychotherapeutische-weiterbildung",
            },
            {
                text: "Bewerbung",
                href: "/bewerbung-fachpsychotherapeutin",
            },
        ],
        image: robotAidImg,
        bgColor: "bg-[#F8F9FA]",
    },
    {
        title: "Fachpsychotherapie für Erwachsene",
        text: "Systemisch-integrative Weiterbildung in Fachpsychotherapie für Erwachsene.",
        links: [
            {
                text: "Fachpsychotherapie für Erwachsene",
                href: "/fachpsychotherapie-fuer-erwachsene",
            },
            {
                text: "Bewerbung",
                href: "/bewerbung-fachpsychotherapeutin",
            },
        ],
        image: systemicaTrioImg,
        bgColor: "bg-[#F8F9FA]",
    },
    {
        title: "Fachpsychotherapie für Kinder und Jugendliche",
        text: "Systemisch-integrative Weiterbildung in Fachpsychotherapie für Kinder und Jugendliche.",
        links: [
            {
                text: "Fachpsychotherapie für Kinder und Jugendliche",
                href: "/fachpsychotherapie-fuer-kinder-und-jugendliche",
            },
            {
                text: "Bewerbung",
                href: "/bewerbung-fachpsychotherapeutin",
            },
        ],
        image: trioPuppetsImg,
        bgColor: "bg-[#F8F9FA]",
    },
];

export const homeShadedSection: HomeSectionType[] = [
    {
        title: "Fachpsychotherapie für Neuropsychologie",
        text: "Systemisch-integrative Weiterbildung in Fachpsychotherapie für Neuropsychologie.",
        links: [
            {
                text: "Fachpsychotherapie für Neuropsychologie",
                href: "/fachpsychotherapie-fuer-neuropsychologie",
            },
            {
                text: "Bewerbung",
                href: "/bewerbung-fachpsychotherapeutin",
            },
        ],
        image: neuronRobotImg,
        bgColor: "bg-[#F8F9FA]",
    },
    // {
    //   title: 'Mehr als nur eine Fachkunde',
    //   text: 'Weiterentwicklung eigener Möglichkeitsräume durch individuell-praxisnahe Seminare.',
    //   links: [
    //     {
    //       text: 'Mehr als nur eine Fachkunde',
    //       href: '/mehr-als-nur-eine-fachkunde',
    //     },
    //   ],
    //   image: scaleHeadWoodImg,
    //   bgColor: 'bg-[#F8F9FA]',
    // },
    {
        title: "Kooperation bei externer Weiterbildungsstätte",
        text: "Kooperation mit Systemica als koordinierendes Weiterbildungsinstitut, um alle Bestandteile der fachpsychotherapeutischen Weiterbildung anbieten zu können.",
        links: [
            {
                text: "Kooperation bei externer Weiterbildungsstätte",
                href: "/kooperation-bei-externer-weiterbildungsstaette",
            },
        ],
        image: greenBrownKnotImg,
        bgColor: "bg-[#F8F9FA]",
    },
    {
        title: "Bewerbung Fachpsychotherapie",
        text: "Fachpsychotherapie mit zahlreichen Gestaltungsspielräumen praxisnah und wissenschaftlich fundiert erleben.",
        links: [
            {
                text: "Bewerbung",
                href: "/bewerbung-fachpsychotherapeutin",
            },
        ],
        image: robotOpenDoorImg,
        bgColor: "bg-[#F8F9FA]",
    },
    {
        title: "Zusatzleistungen und Vorteile bei Systemica",
        text: "Systemica bietet zahlreiche psychotherapeutisch relevante Zusatzqualifikationen, Bonis und Extras.",
        links: [
            {
                text: "Zusatzleistungen und Vorteile bei Systemica",
                href: "/zusatzleistungen-und-vorteile-bei-systemica",
            },
        ],
        image: systemicaTrio2BorderedImg,
        bgColor: "bg-[#F8F9FA]",
    },
];
