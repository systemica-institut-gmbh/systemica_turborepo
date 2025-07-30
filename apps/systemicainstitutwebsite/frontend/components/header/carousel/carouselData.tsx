import notebookCoffeeMiniImg from "@/public/images/photos/notebook-coffee-mini.png";
import systemicaTrioMiniImg from "@/public/images/people/systemica-trio-small.png";
import duoRobotDiceMiniImg from "@/public/images/photos/duo-robot-dice-mini.png";
import trioPuppetsMiniImg from "@/public/images/photos/trio-puppets-mini.png";
import robotOpenDoorMiniImg from "@/public/images/photos/robot-open-door-mini.png";
import { CarouselImageCardType } from "@interfaces/index";

export const carouselCards: CarouselImageCardType[] = [
    {
        type: "image",
        image: notebookCoffeeMiniImg,
        text: "Infoveranstaltungen",
        href: "/veranstaltungen",
    },
    {
        type: "image",
        image: systemicaTrioMiniImg,
        text: "Approbationsausbildung ",
        href: "/approbationsausbildung",
    },
    {
        type: "image",
        image: duoRobotDiceMiniImg,
        text: "Psychologische Psychotherapie",
        href: "/psychologische-psychotherapie",
    },
    {
        type: "image",
        image: trioPuppetsMiniImg,
        text: "Kinder- und Jugendlichentherapie",
        href: "/kinder-und-jugendlichenpsychotherapie",
    },
    {
        type: "image",
        image: robotOpenDoorMiniImg,
        text: "Bewerbung",
        href: "/bewerbung",
    },
];
