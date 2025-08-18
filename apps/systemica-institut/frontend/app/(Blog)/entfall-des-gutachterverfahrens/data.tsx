import blackKidCoverImg from "@/public/images/people/black-kid-cover.png";
import entfallDesGutachterverfahrensImg from "@/public/images/blogs/entfall-des-gutachterverfahrens.jpg";
import systemicaMockupImg from "@/public/images/photos/systemica-mockup.png";
import facebookIcon from "@/public/images/icons/facebook.svg";
import mailIcon from "@/public/images/icons/mail.svg";
import greenPhoneIcon from "@/public/images/icons//phone-green.svg";
import greenMailIcon from "@/public/images/icons/mail-green.svg";
import twitterIcon from "@/public/images/icons/twitter.svg";
import madlenRighiImg from "@/public/images/people/madlen-righi.png";
import systemicaWhiteLogo from "@/public/images/logos/systemica-white.svg";
import { BlogType } from "@interfaces/index";

export const blog: BlogType = {
    coverImage: blackKidCoverImg,
    likes: 1,
    date: new Date("2023-01-26"),
    title: "Entfall Des Gutachterverfahrens",
    subTitle: "Entfall Des Gutachterverfahrens",
    socialLinks: [
        {
            text: "Facebook",
            icon: facebookIcon,
            url: "https://www.facebook.com",
        },
        {
            text: "Twitter",
            icon: twitterIcon,
            url: "https://www.twitter.com",
        },
        {
            text: "Mail",
            icon: mailIcon,
            url: "mailto:kontakt@systemica-institut.de",
        },
    ],
    previewText: "Mit der Reform des Psychotherapeut:innengesetzes entfällt ab dem 23. November...",
    mainImageCaption: "Entfall des Gutachterverfahrens.",
    mainSection: {
        image: entfallDesGutachterverfahrensImg,
        title: "Gutachterverfahrens",
        text: "Mit der Reform des Psychotherapeut:innengesetzes entfällt ab dem 23. November 2019 zur weiteren Förderung der Gruppentherapie die Gutachterpflicht. Gleichzeitig wurde der Gemeinsame Bundesausschuss damit beauftragt sämtliche Regelungen zum Antrags- und Gutachterverfahren aufzuheben, sobald er ein Verfahren zur Qualitätssicherung eingeführt hat. Dieses Verfahren ist bis zum 31. Dezember 2020 zu beschließen.",
        bgColor: "bg-[#FFF]",
    },
    mainBlueSection: {
        logo: systemicaWhiteLogo,
        title: "Systemisch erleben in Ausbildung, Fortbildung und Weiterbildung",
        text: "Systemica steht in der Systemischen Weiterbildung und der Approbationsausbildung in Psychologischer Psychotherapie und Kinder- und Jugendlichenpsychotherapie.",
        buttons: [
            {
                text: "Mehr erfahren",
                href: "/",
                color: "text-[#005859]",
                bgColor: "bg-[#fff]",
            },
        ],
        img: systemicaMockupImg,
    },
    paragraphs: [],
    sectionCard: {
        type: "card",
        personName: "Frau Madlen Righi",
        text: "Wir freuen uns auf Ihre Kontaktaufnahme.",
        links: [
            {
                icon: greenPhoneIcon,
                text: "0731 718 862 40",
                href: "tel:073171886240",
                altText: "Phone icon",
            },
            {
                icon: greenMailIcon,
                text: "E-Mail schreiben",
                href: "mailto:kontakt@systemica-institut.de",
                altText: "Terminal icon",
            },
        ],
        image: madlenRighiImg,
        imgAltText: "Madlen Righi portrait",
        unResponsive: true,
    },
};
