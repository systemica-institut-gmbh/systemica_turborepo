import { HomeSectionType } from "@interfaces/index";

import chessBoardLargeImg from "@/public/images/photos/chess-board-large.png";
import mirrorLadyMediumImg from "@/public/images/photos/mirror-lady-medium.png";
import metalBallCircleImg from "@/public/images/photos/metal-ball-circle.png";
import teamRepsImg from "@/public/images/people/team-reps.png";
import greenBrownKnotImg from "@/public/images/photos/green-brown-note.png";
import beamBalanceStonesImg from "@/public/images/photos/beam-balance-stones.png";
import trioMapImg from "@/public/images/photos/trio-map.png";

export const heroSection: HomeSectionType = {
    title: "Institutsbeschreibung",
    text: "Systemica ist ein Aus-, Fort- und Weiterbildungsinstitut mit systemisch-integrativem Fokus.",
    links: [
        {
            text: "Institutsbeschreibung",
            href: "/institutsbeschreibung",
        },
    ],
    image: chessBoardLargeImg,
    bgColor: "bg-[#f8f9fa]",
};

export const homeShadedSection: HomeSectionType[] = [
    {
        title: "Systemisch erleben",
        text: "Unsere Videobeiträge geben Ihnen Einblicke in unsere systemische Denk- und Arbeitsweise. Praktikant:innen sind gerne willkommen.",
        links: [
            {
                text: "Systemisch erleben",
                href: "/systemisch-erleben",
            },
        ],
        image: mirrorLadyMediumImg,
        bgColor: "bg-[#F8F9Fa]",
    },
    {
        title: "Systemische Psychotherapie",
        text: "Systemische Psychotherapie ist die Anwendung systemischen Denkens auf therapeutische Kontexte.",
        links: [
            {
                text: "Systemische Psychotherapie",
                href: "/systemische-psychotherapie",
            },
        ],
        image: metalBallCircleImg,
        bgColor: "bg-[#F8F9Fa]",
    },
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
        bgColor: "bg-[#F8F9Fa]",
    },
    {
        title: "Kooperationspartner",
        text: "Mit uns kooperierende Kliniken und Einrichtungen, Partnerinstitut und Lehrpaxen.",
        links: [
            {
                text: "Kooperationspartner",
                href: "/kooperationspartner",
            },
        ],
        image: greenBrownKnotImg,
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
        bgColor: "bg-[#F8F9Fa]",
        imageClasses: "ml-4 md:mx-auto",
    },
    {
        title: "Standorte",
        text: "Systemica finden Sie in Ulm, Stuttgart und Karlsruhe.",
        links: [
            {
                text: "Standorte",
                href: "/standorte/",
            },
        ],
        image: trioMapImg,
        bgColor: "bg-[#F8F9Fa]",
    },
];
