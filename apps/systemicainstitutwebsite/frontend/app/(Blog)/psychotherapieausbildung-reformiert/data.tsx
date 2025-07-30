import blackKidCoverImg from "@/public/images/people/black-kid-cover.png";
import psychotherapieausbildungReformiertImg from "@/public/images/blogs/psychotherapieausbildung-reformiert.jpg";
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
    date: new Date("2023-06-10"),
    title: "Psychotherapieausbildung Reformiert",
    subTitle: "Psychotherapieausbildung Reformiert",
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
    previewText: "Am 26.09.2019 hat der Bundestag die Reform des Psychotherapeut:innengesetzes...",
    mainImageCaption: "Psychotherapieausbildung Reformiert.",
    mainSection: {
        image: psychotherapieausbildungReformiertImg,
        title: "Psychotherapieausbildung",
        text: "Am 26.09.2019 hat der Bundestag die Reform des Psychotherapeut:innengesetzes verabschiedet. Der Bundesrat hat dem Gesetz ebenfalls zugestimmt. Damit wird Psychotherapie ein eigenes universitäres Fach, das nach einem 3-jährigen Bachelorstudium mit konsekutivem 2-jährigem Masterstudium zur Approbationsprüfung führt. An das Studium schließt sich eine Fachweiterbildung an, die von der Bundespsychotherapeut:innenkammer erarbeitet wird. Als wahrscheinlich gilt eine 5-jährige Weiterbildung, von der jeweils 2 Jahre im stationären und ambulanten Kontext zu erbringen sind. Ein weiteres zusätzliches Jahr wird vermutlich auf angrenzende Bereiche der Psychotherapie entfallen (Suchberatung, Jugendhilfe, …).",
        bgColor: "bg-[#FFF]",
    },
    mainBlueSection: {
        logo: systemicaWhiteLogo,
        title: "Systemisch erleben in Ausbildung, Fortbildung und Weiterbildung",
        text: "Systemica steht in der Systemischen Weiterbildung und der Approbationsausbildung in Psychologischer Psychotherapie und Kinder- und Jugendlichenpsychotherapie. ",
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
