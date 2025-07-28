import blackKidCoverImg from "@/public/images/people/black-kid-cover.png";
import unsereWerteImg from "@/public/images/blogs/unsere-werte.jpg";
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
    likes: 2,
    date: new Date("2023-03-03"),
    title: "Unsere Werte",
    subTitle: "Unsere Werte",
    previewText: "Werte formen Menschen. Sie bestimmen unser Verhalten und prägen...",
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
    mainImageCaption: "Unsere Werte.",
    mainSection: {
        image: unsereWerteImg,
        title: "Unsere Werte",
        text: "Werte formen Menschen. Sie bestimmen unser Verhalten und prägen unser Zusammenleben. Bei Systemica richten wir unser Handeln an den folgenden Kernwerten aus, die uns als Kompass und Richtschnur dienen:",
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
    paragraphs: [
        {
            type: "paragraph",
            title: "Offenheit und Interesse",
            text: "Wir begegnen unseren Aus- und Weiterbildungsteilnehmer*innen neugierig und unvoreingenommen auf Augenhöhe. Unterschiedliche Meinungen und Lösungsansätze sind willkommen. Bei Konflikten besitzen wir die Eigenschaft, immer wieder aufeinander zuzugehen und Kompromisse zu finden.",
        },
        {
            type: "paragraph",
            title: "Diversität",
            text: "Unabhängig von Leistung, sozialem Status, Religion, Geschlecht oder der Hautfarbe sind alle Menschen gleich. Wir wertschätzen einander für unterschiedliche Fähigkeiten und fördern uns gegenseitig, um neue Ressourcen zu entwickeln und zu stärken.",
        },
        {
            type: "paragraph",
            title: "Dialogorientierte Lehre",
            text: "Wir möchten ein ideales Lern- und Arbeitsumfeld für Aus- und Weiterbildungsteilnehmer*innen sowie Dozent*innen und Supervisor*innen schaffen. Kurze Kommunikationswege und ein lösungsorientierter Feedbackprozess sollen dabei helfen, Problemfelder zu identifizieren und zu beheben. Durch regelmäßige Veranstaltungen fördern wir den gemeinsamen Austausch:  So können wir uns weiterentwickeln und gemeinsam wachsen.",
        },
        {
            type: "paragraph",
            title: "Transparenz",
            text: "Wir kommunizieren Entscheidungen transparent nach außen. Die Ausbildungsteilnehmer*innen haben außerdem ein Mitspracherecht: Ein eigener Ausschuss soll als Sprachrohr für die Aus- und Weiterbildungsteilnehmenden agieren und deren Bedürfnisse vertreten. Gemeinsam werden wir die Fortentwicklung des Instituts planen und umsetzen.",
        },
        {
            type: "paragraph",
            title: "Fairness",
            text: "Wir verstehen, dass Aus- und Weiterbildungsteilnehmer*innen unterschiedliche Erwartungen und Voraussetzungen haben. Ein fairer Ausgleich zwischen den Ausbildungskosten und der Vergütung der geleisteten Ambulanzstunden hat oberste Priorität. Offene Sprechstunden ermöglichen kurze Wege zu Ansprechpartner*innen, die Weiterbildungspauschale erschließt eigene Entwicklungsräume.",
        },
    ],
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
