import Link from "next/link";

import blackKidCoverImg from "@/public/images/people/black-kid-cover.png";
import psychologischePsychotherapieImg from "@/public/images/blogs/psychologische-psychotherapie.jpg";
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
    date: new Date("2025-04-28"),
    title: "Psychologische Psychotherapie",
    subTitle: "Psychologische Psychotherapie",
    previewText: "Psychologische Psychotherapie bezeichnet jede Handlung, die mittels wissenschaftlich geprüfter...",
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
    mainImageCaption: "Psychologische Psychotherapie Ulm.",
    mainSection: {
        image: psychologischePsychotherapieImg,
        title: "Psychologische Psychotherapie",
        text: (
            <>
                Psychologische Psychotherapie bezeichnet jede Handlung, die mittels wissenschaftlich geprüfter und
                anerkannter psychotherapeutischer Verfahren und Methoden zur Feststellung, Heilung oder Linderung von
                psychischen oder somatischen Störungen mit Krankheitswert, vorgenommen wird. Dabei wird die
                psychotherapeutische Heilbehandlung durch Psychologische Psychotherapeut:innen (PP) oder Kinder- und
                Jugendlichenpsychotherapeut:innen (KJP), die neben Fachärzt:innen für die Behandlung gesetzlich
                krankenversicherter Patient:innen zugelassen sind, erbracht. Früher wurden beide Berufsgruppen PP und
                KJP auch als nicht-ärztliche Psychotherapeut:innen bezeichnet, um den Unterschied zur Ärztlichen
                Psychotherapie aufzuzeigen. Mit der Reform des Psychotherapeutengesetzes (PsychThG) wird die
                Psychologische Psychotherapie zukünftig auch von Absolvent:innen der sogenannten{" "}
                <Link href={"/psychotherapie-studium"}>Psychotherapie Studiengänge</Link> erbracht werden. Da diese die
                Approbation und die geschützte Berufsbezeichnung Psychotherapeut:in bereits mit Absolvierung des
                Studiums erhalten, werden diese analog zum fachärztlichen System eine{" "}
                <Link href={"/fachpsychotherapie-weiterbildung"}>fachpsychotherapeutische Weiterbildung</Link>{" "}
                durchlaufen, die die Qualifikation für die Niederlassung und die Behandlung von kassenärztlichen
                Versicherten ermöglicht.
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
            title: "Psychologische Psychotherapie oder ärztliche Psychotherapie",
            text: (
                <>
                    Zwar darf Psychotherapie auch durch Heilpraktiker für Psychotherapie erbracht werden, der
                    Berufsbezeichnung Psychotherapeut:in ist hingegen geschützt. Dadurch wird häufig zwischen ärztlicher
                    und psychologischer Psychotherapie unterschieden. Ärztliche Psychotherapie kann dabei von jeder
                    Ärzt:in angeboten werden, ohne dass diese den Facharztstandard erfüllen muss. Damit die gesetzliche
                    Krankenkasse die Kosten bei einer ärztlichen Psychotherapeut:in übernimmt, muss diese in der Regel
                    eine fachärztliche Weiterbildung in Psychiatrie und Psychotherapie oder Psychosomatik und
                    Psychotherapie aufweisen. Für Fachärzt:innen in der patientennahen Grundversorgung ist die
                    Erbringung psychotherapeutischer Leistungen an die Zusatzbezeichnung Psychotherapie gebunden. Obwohl
                    Psychologische Psychotherapeut:innen bereits im Grundstudium Psychologie wesentliche Bestandteile
                    psychologisch psychotherapeutischen Arbeitens erlernen, ist die Aus- und Weiterbildung für
                    Psychologische Psychotherapie wesentlich umfangreicher als die ärztliche. Ärztliche Psychotherapie
                    bietet dagegen den Vorteil, dass diese gegebenenfalls mitverursache körperliche Ursachen
                    mitbehandeln können, während Patient:innen von Psychologischen Psychotherapeut:innen bei einer
                    somatisch tätigen ärztlichen Kolleg:in einen sogenannten Konsiliarbericht anfordern müssen.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Psychologische Psychotherapie oder Heilpraktiker für Psychotherapie",
            text: (
                <>
                    Heilpraktiker für Psychotherapie dürfen, obwohl sie keine Approbation und damit eine
                    Heilkundebefugnis besitzen psychotherapeutische Dienstleistungen anbieten. Da früher die Vergabe
                    eines sogenannten sektoralen Heilpraktikers für Psychotherapie nach Aktenlage durch die
                    Gesundheitsämter erfolgte, sind viele Heilpraktiker für Psychotherapie vom Grundstudium
                    Psycholog:innen. Im Gegensatz zu Psychologischen Psychotherapeut:innen haben diese aber keine
                    postgraduale{" "}
                    <Link href={"/ausbildung-zum-psychotherapeuten"}>Ausbildung zur Psychotherapeut:in</Link> absolviert
                    und dürfen damit auch keine Psychologische Psychotherapie anbieten. Gesetzliche Krankenkassen lehnen
                    daher die Kostenübernahme psychotherapeutischer Leistungen bei Heilpraktiker für Psychotherapie
                    grundsätzlich ab, wohingegen manche privaten Krankenversicherungen die Kosten zumindest teilweise
                    oder sogar vollständig übernehmen. Bemerkenswert ist, dass Heilpraktiker für Psychotherapie alle
                    möglichen psychotherapeutischen Verfahren ohne Evidenzbasierung anbieten dürfen und keiner
                    Qualitätskontrolle oder beruflicher Aufsicht unterliegen. Einem Umstand der für Psychologische oder
                    Ärztliche Psychotherapie aufgrund der Landeskammern automatisch gilt.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Psychologische Psychotherapie erlernen",
            text: (
                <>
                    Bei Systemica können Sie systemisch-integrative Psychologische Psychotherapie erlernen und sich aus-
                    und weiterbilden lassen. Zusätzlich steht unser Aus-, Fort- und Weiterbildungsangebot ärztlichen
                    Kolleg:innen offen, die sich für die Ärztliche Psychotherapie interessieren.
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
};
