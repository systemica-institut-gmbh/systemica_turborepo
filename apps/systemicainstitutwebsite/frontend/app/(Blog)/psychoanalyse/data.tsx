import Link from "next/link";

import blackKidCoverImg from "@/public/images/people/black-kid-cover.png";
import psychoanalyseImg from "@/public/images/blogs/psychoanalyse.jpg";
import systemicaMockupImg from "@/public/images/photos/systemica-mockup.png";
import facebookIcon from "@/public/images/icons/facebook.svg";
import twitterIcon from "@/public/images/icons/twitter.svg";
import mailIcon from "@/public/images/icons/mail.svg";
import greenPhoneIcon from "@/public/images/icons//phone-green.svg";
import greenMailIcon from "@/public/images/icons/mail-green.svg";
import madlenRighiImg from "@/public/images/people/madlen-righi.png";
import systemicaWhiteLogo from "@/public/images/logos/systemica-white.svg";
import { BlogType } from "@interfaces/index";

export const blog: BlogType = {
    coverImage: blackKidCoverImg,
    likes: 0,
    date: new Date("2024-04-25"),
    title: "Psychoanalyse",
    subTitle: "Psychoanalyse",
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
    mainImageCaption: "Psychoanalyse.",
    mainSection: {
        image: psychoanalyseImg,
        title: "Psychoanalyse Freud",
        text: (
            <>
                Begründer der Psychoanalyse ist der Wiener Nervenarzt Sigmund Freud. Sein Interesse wurde geweckt, als
                Freuds ärztlicher Kollege Josef Breuer von der „Heilung“ einer hysterischen Patientin (namentlich Anna
                O.) durch eine sogenannte „Redekur“ berichtete. Deshalb gilt gemeinhin die 1985 von Sigmund Freud
                zusammen mit Breuer verfasste Schrift „Studien über Hysterie“ als Geburtsstunde des psychoanalytischen
                Denkens. Analyse bedeutet wörtlich Untersuchung im Sinne einer Zerlegung in die verschiedenen
                Bestandteile. Insofern ist die Analyse eine Methode der Erkenntnisgewinnung über psychische
                Gegebenheiten und bildet eine bestimmte psychologische Theorie. Umfassender wird diese Theorie auch als{" "}
                <Link href={"/tiefenpsychologie"}>Tiefenpsychologie</Link> oder psychodynamische Theorie bezeichnet. Im
                Bereich der Psychotherapie und Psychiatrie bezeichnet der Begriff auch eine bestimmte Form der
                hochfrequenten psychotherapeutischen Behandlung.
            </>
        ),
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
            title: "Psychoanalyse Therapie",
            text: (
                <>
                    Entscheidet sich jemand für eine Psychoanalyse Therapie begibt er sich in eine besondere Situation.
                    So wird in der Regel drei bis fünfmal die Woche eine Psychoanalytiker:in in ihrer Praxis aufgesucht
                    und auf deren Liege Platz genommen, um 45 Minuten über alles zu sprechen, was ihm oder ihr in den
                    Sinn kommt. Dabei soll nach der analytischen Grundregel keine innere Zensur stattfinden. Das heißt
                    das Patient:innen alles ansprechen sollen und bewusst nichts verschweigen oder verändern. So kommen
                    in einer regressiven Atmosphäre in der Regel Phantasien und Ängste zur Sprache, die sonst dem
                    Alltagsbewusstsein nicht zugänglich sind. Ferner stellt sich eine sogenannte Übertragungsneurose
                    ein, das heißt die Analytiker:in wird zur Leinwand, auf die jemand seine frühen
                    Beziehungserfahrungen oder Traumata projiziert und „überträgt“. Eventuell kommt es auch zu
                    Widerstand. Das heißt, jemand vermeidet bewusst Themen oder intellektualisiert, ohne dass die
                    Gefühle dazu spürbar werden. All das deutet die Behandler:in, indem sie es spiegelt und sprachlich
                    einordnet. Es handelt sich hier also um einen offenen und zeitlich nicht begrenzten
                    Selbsterfahrungsprozess. Deshalb ist die Psychoanalyse in diesem Sinn auch keine Leistung der
                    Krankenversicherung, sondern Selbstzahler:innen vorbehalten. Lediglich, die von ihr abgeleiteten,
                    aber begrenzten Modifikationen, namentlich die{" "}
                    <Link href={"/analytische-psychotherapie"}>analytische</Link> und die{" "}
                    <Link href={"/tiefenpsychologisch-fundierte-psychotherapie"}>
                        tiefenpsychologisch fundierte Psychotherapie
                    </Link>{" "}
                    werden als Heilbehandlungen erstattet.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Wie wirkt Psychoanalyse?",
            text: "Als zentraler Wirkfaktor der Psychoanalyse gilt gemeinhin die Bewusstmachung bisher verdrängte Triebe und Inhalte durch ihre sogenannte Deutung. Berühmt wurde der von Sigmund Freud konstituierte und sogenannte Ödipuskomplex mit seiner verdrängten Sexualität und Aggression. Im Laufe der Entwicklung der psychoanalytischen Theorie kamen noch andere Themen hinzu, wie der Grundkonflikt um Autonomie und Bindung, Dominanz oder Unterordnung sowie narzisstische Themen, die den Selbstwert betreffen. Dass Analyse durch Deutung wirkt, wurde immer wieder bezweifelt. So berichtet zum Beispiel Heinz Kohut in den 70er Jahren davon, wie seine Art der psychoanalytischen Therapie deutlich erfolgreicher wurde, als er auf Trieb- und Konfliktdeutungen gänzlich zugunsten einer akzeptierenden und verstehenden Haltung verzichtete. Ähnliches berichtete später auch der Psychoanalytiker Lester Luborsky. In seinen Untersuchungen zeigte sich, dass Patient:innen im Rahmen ihrer Psychoanalyse am deutlichsten nicht von Deutung und Bewusstwerdung profitiert haben, sondern die wohlwollende Unterstützung in der Therapie als am hilfreichsten empfanden.",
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
    previewText: "Begründer der Psychoanalyse ist der Wiener Nervenarzt Sigmund Freud...",
};
