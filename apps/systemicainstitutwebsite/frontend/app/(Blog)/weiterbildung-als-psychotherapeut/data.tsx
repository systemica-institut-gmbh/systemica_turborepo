import Link from "next/link";

import blackKidCoverImg from "@/public/images/people/black-kid-cover.png";
import weiterbildungAlsPsychotherapeutImg from "@/public/images/blogs/weiterbildung-als-psychotherapeut.jpg";
import systemicaMockupImg from "@/public/images/photos/systemica-mockup.png";
import facebookIcon from "@/public/images/icons/facebook.svg";
import mailIcon from "@/public/images/icons/mail.svg";
import twitterIcon from "@/public/images/icons/twitter.svg";
import greenPhoneIcon from "@/public/images/icons/phone-green.svg";
import greenMailIcon from "@/public/images/icons/mail-green.svg";
import madlenRighiImg from "@/public/images/people/madlen-righi.png";
import systemicaWhiteLogo from "@/public/images/logos/systemica-white.svg";
import { BlogType } from "@interfaces/index";

export const blog: BlogType = {
    coverImage: blackKidCoverImg,
    likes: 0,
    date: new Date("2023-08-11"),
    title: "Weiterbildung als Psychotherapeut",
    subTitle: "Weiterbildung als Psychotherapeut",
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
    mainImageCaption: "Weiterbildung als Psychotherapeut.",
    mainSection: {
        image: weiterbildungAlsPsychotherapeutImg,
        title: "Weiterbildung als Psychotherapeut",
        text: (
            <>
                Wer in Deutschland Psychotherapeut:in werden möchte, muss entweder ein{" "}
                <Link href={"/psychotherapie-studium"}>Studium der Psychotherapie</Link>, der Psychologie, der Pädagogik
                oder der Humanmedizin absolviert haben. So darf die geschützte Berufsbezeichnung Psychotherapeut:in
                ausschließlich von Psychologischen Psychotherapeut:innen und Kinder- und
                Jugendlichenpsychotherapeut:innen, sowie Ärzt:innen verwendet werden. Aufgrund einer Reform des
                Psychotherapeutengesetzes gibt es dabei noch verschiedene Zugangswege und Formen der Weiterbildung als
                Psychotherapeut, die sich zum Teil nach dem studierten Grundberuf und auch dem zeitlichen Beginn des
                Studiums richten, die im folgenden näher erklärt werden.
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
            title: "Weiterbildung als Psychotherapeut nach altem Recht",
            text: (
                <>
                    Die Weiterbildung als Psychotherapeut nach altem Recht gilt für Absolvent:innen, die ihren zur{" "}
                    <Link href={"/psychotherapieausbildung"}>Psychotherapieausbildung</Link> qualifizierenden
                    Studiengang vor dem 1. September 2020 begonnen haben. In diesem Fall ist die psychotherapeutische
                    Weiterbildung auch rechtlich gesehen eine Ausbildung der besonderen Art. Die Ausbildung gliedert
                    sich dabei in zwei Berufsbezeichnungen auf. Absolvent:innen pädagogischer oder psychologischer
                    Studiengänge können die Ausbildung zur Kinder- und Jugendlichenpsychotherapeut:in absolvieren, die
                    für die Behandlung psychischer Erkrankungen bei Personen bis einschließlich des 21. Lebensjahres
                    qualifiziert. Psycholog:innen steht zusätzlich die Ausbildung zur Psychologischen Psychotherapeut:in
                    offen, die vollumfänglich für die Behandlung psychischer Erkrankungen qualifiziert. Beide
                    Ausbildungen sind facharztäquivalent und führen zur Approbation und Fachkunde, die es erlaubt sich
                    kassenärztlich niederzulassen und in eigener Verantwortung Patient:innen zu behandeln.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Weiterbildung als Psychotherapeut nach neuem Recht",
            text: (
                <>
                    Die Weiterbildung als Psychotherapeut nach neuem Recht gilt für Absolvent:innen, die den zur{" "}
                    <Link href={"/fachpsychotherapeutische-weiterbildung"}>
                        fachpsychotherapeutischen Weiterbildung
                    </Link>{" "}
                    für Erwachsene oder Kinder und Jugendliche qualifizierenden Studiengang in Klinischer Psychologie
                    und Psychotherapie (sogenanntes <Link href={"/psychotherapie-studium"}>Psychotherapie Studium</Link>
                    ) nach dem 1. September 2020 begonnen haben. Die fachpsychotherapeutische Weiterbildung dauert dabei
                    mindestens fünf Jahre und kann für Erwachsene, Kinder und Jugendliche oder auch im Bereich der
                    Neuropsychologischen Psychotherapie erbracht werden. Während die Approbation zum Abschluss des
                    Studiengangs erfolgt und für die psychotherapeutische Behandlung aller Altersgruppen qualifiziert,
                    wird im Rahmen der fachpsychotherapeutischen Weiterbildung die Fachkunde für einen jeweiligen
                    Altersbereich erworben. Der Fachpsychotherapeutenstandard ist dabei mit den ärztlichen Fachärzten
                    vergleichbar und erlaubt eine kassenärztliche Niederlassung sowie die eigenverantwortliche
                    Behandlung von Patient:innen mit psychischem Krankheitswert.
                </>
            ),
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
    previewText: "Wer in Deutschland Psychotherapeut:in werden möchte, muss entweder ein Studium der...",
};
