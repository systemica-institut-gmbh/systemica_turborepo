import Link from "next/link";

import blackKidCoverImg from "@/public/images/people/black-kid-cover.png";
import systemischeMethodenImg from "@/public/images/blogs/systemische-methoden.jpg";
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
    date: new Date("2023-01-05"),
    title: "Systemische Methoden",
    subTitle: "Systemische Methoden",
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
    mainImageCaption: "Systemische Methoden.",
    mainSection: {
        image: systemischeMethodenImg,
        title: "Systemische Methoden in Therapie und Beratung",
        text: (
            <>
                Systemische Methoden in der sind sehr vielschichtig, reich und kreativ. Es gibt eine Vielzahl
                systemischer Strömungen und Schulen, die verschiedene systemische Methoden und Techniken hervorgebracht
                haben, die im Folgenden vorgestellt werden sollen.
                <br />
                <br />
                Der strukturelle Ansatz von Minchuchin umfasst beispielsweise Joining oder Enactment mit dem Ziel
                Systemmuster zu eruieren und deren Grenzen umzustrukturieren. Aus strategischer Perspektive nach Haley
                werden dysfunktionale Muster reorganisiert. Hierzu bedienen sich systemische Berater:innen der positiven
                Umdeutung von Problemen, Verschreibungen und allgemeiner paradoxer Interventionen. Die
                erlebnisbasierte-symbolische Perspektive nach Satir dient der Förderung des Selbstwerts von Klient:innen
                und der Ermöglichung von emotionaler Nähe und Kommunikation in Familien. Dazu wird mit Genogrammen,
                Skulpturen, Zeitlinien oder Sprechchören gearbeitet. Die zirkuläre Perspektive gemäß Selvini Palazzoli
                fokussiert die Funktionalität von Problemen und die systematische Übernahme von Systemfunktionen.
                Selvini Palazzoli arbeitete hierzu mit zirkulären Fragen und zeichnete sich durch eine starke
                Neutralität und Allparteilichkeit aus. Lösungsorientierte Ansätze der systemischen Schulen nach de
                Shazer oder Berg fokussieren die konsequente Orientierung an Lösungen gegenüber der Analyse von
                Problemen und Schwierigkeiten durch hypothetische und Wunderfragen. Ergänzt wir die Lösungsorientierung
                durch die hypnosystemische Perspektive beispielsweise nach Schmidt, die mit einer starken
                Aufmerksamkeitslenkung von einer Problemtrance zur Entwicklung einer Lösungstrance arbeitet. Aus
                narrativer Sicht gemäß Epston und White stehen klienten:eigene Erzählungen, sogenannte Narrationen und
                die damit verbundenen Gefühle und Gedanken im Fokus.
                <br />
                <br />
                Zusätzlich sind systemische Methoden durch Anlagen an andere therapeutische Schulen bereichert, sodass
                systemisches Denken, Handeln, Beraten und Therapieren die Möglichkeit zu integrativem Arbeiten
                ermöglicht.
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
            title: "Wirkungsweise und Ziele systemischer Methoden",
            text: (
                <>
                    Systemische Methoden dienen generell der Erweiterung von Handlungsmöglichkeiten von Betroffenen.
                    Interventionen zielen darauf ab, dass wenig zufriedenstellende und problematische Kommunikations-
                    und Intermuster beeinflusst werden, um zu mehr Wohlbefinden und Zufriedenheit zu kommen. So werden
                    überstabile Muster in der Regel aufgeweicht (bspw. depressives Erleben und ein zu viel an Rückzug
                    und ein zu wenig an Aktivität) während flexible Muster stabilisiert werden. In der{" "}
                    <Link href={"/systemische-therapie"}>systemischen Therapie</Link> oder der{" "}
                    <Link href={"/systemische-beratung"}>systemischen Beratung</Link> sieht man dabei bereits Fragen und
                    das Angebot alternativer Konstruktionen als therapeutische oder beraterische Intervention an.
                    Oberste Maxime in der Arbeit mit systemischen Methoden ist die Neutralität gegenüber gewählten
                    Lösungen, Problemerklärungen und beteiligten Systemmitglieder:innen.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Systemische Methoden erlernen oder praxisnah erleben",
            text: (
                <>
                    Bei Systemica können Sie in unseren kostenfreien Angeboten
                    <Link href={"/systemische-methoden"}>systemische Methoden</Link> erleben. Zusätzlich können Sie bei
                    Systemica die{" "}
                    <Link href={"/psychologische-psychotherapie"}>Ausbildung in Psychologischer Psychotherapie</Link>{" "}
                    oder <Link href={"/kinder-und-jugendlichenpsychotherapie"}>Kinder- und Jugendlichentherapie</Link>{" "}
                    absolvieren. Falls Sie keine Approbation anstreben, bieten wir Ihnen die{" "}
                    <Link href={"/systemische-therapie"}>systemische Therapie</Link> oder die{" "}
                    <Link href={"/systemische-beratung"}>systemische Beratung</Link> als Weiterbildungsmöglichkeit für
                    therapienahe und andere beratende Berufe.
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
    previewText: "Systemische Methoden in der sind sehr vielschichtig, reich und kreativ...",
};
