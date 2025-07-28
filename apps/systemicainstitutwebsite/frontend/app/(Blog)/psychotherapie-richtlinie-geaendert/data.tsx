import blackKidCoverImg from "@/public/images/people/black-kid-cover.png";
import psychotherapieRichtlinieGeaendertImg from "@/public/images/blogs/psychotherapie-richtlinie-geaendert.jpg";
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
    likes: 0,
    date: new Date("2023-05-17"),
    title: "Psychotherapie-Richtlinie Geändert",
    subTitle: "Psychotherapie-Richtlinie Geändert",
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
    previewText: "Am 22.11.2019 hat der Gemeinsame Bundesausschuss die Änderung der...",
    mainImageCaption: "Psychotherapie-Richtlinie Geändert.",
    mainSection: {
        image: psychotherapieRichtlinieGeaendertImg,
        title: "Richtlinie Geändert",
        text: "Am 22.11.2019 hat der Gemeinsame Bundesausschuss die Änderung der Psychotherapie-Richtlinie beschlossen. Die Systemische Psychotherapie wurde für Erwachsene als eigenständiges Psychotherapieverfahren für gesetzlich Versicherte anerkannt. Die Systemische Therapie kann sowohl im Einzel- als auch im Mehrpersonensetting stattfinden. Übende und suggestive Interventionen sind ebenfalls durch systemisch arbeitende Therapeut*innen erbringbar.",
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
