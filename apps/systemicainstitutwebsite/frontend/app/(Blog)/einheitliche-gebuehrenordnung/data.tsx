import blackKidCoverImg from "@/public/images/people/black-kid-cover.png";
import einheitlicheGebuehrenordnungImg from "@/public/images/blogs/einheitliche-gebuehrenordnung.jpg";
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
    date: new Date("2023-11-21"),
    title: "Einheitliche Gebührenordnung",
    subTitle: "Einheitliche Gebührenordnung",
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
    mainImageCaption: "Einheitliche Gebührenordnung.",
    mainSection: {
        image: einheitlicheGebuehrenordnungImg,
        title: "Einheitliche Gebührenordnung",
        text: "Am 22.08.2018 hat die erste und damit konstituierende Sitzung der Wissenschaftlichen Kommission für ein modernes Vergütungssystem (KOMV) stattgefunden. Die Kommission besteht aus 13 Wissenschaftler*innen und wurde von Jens Spahn eingesetzt um bis Ende 2019 Reformvorschläge für die ärztlichen Vergütungssysteme EBM und GOÄ vorzulegen. Ziel ist ein modernes Vergütungssystem, das sowohl den aktuellen wissenschaftlichen Forschungsstand, Weiterentwicklungen als auch den Versorgungsbedarf der Bevölkerung abbilden soll.",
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
    previewText: "Am 22.08.2018 hat die erste und damit konstituierende Sitzung...",
};
