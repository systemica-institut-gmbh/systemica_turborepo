import Link from "next/link";

import blackKidCoverImg from "@/public/images/people/black-kid-cover.png";
import systemischeTherapieKarlsruheImg from "@/public/images/blogs/systemische-therapie-karlsruhe.jpg";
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
    date: new Date("2024-11-09"),
    title: "Systemische Therapie Karlsruhe",
    subTitle: "Systemische Therapie Karlsruhe",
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
    mainImageCaption: "Systemische Therapie Karlsruhe.",
    mainSection: {
        image: systemischeTherapieKarlsruheImg,
        title: "Unsere Aus-, Fort- und Weiterbildungsangebote für die Systemische Therapie Karlsruhe",
        text: (
            <>
                Sie möchten in Karlsruhe Systemische Therapie erlernen? Systemica ist sowohl durch das Landesprüfungsamt
                Baden-Württemberg vom Regierungspräsidium Stuttgart staatlich anerkannt als auch durch die
                Landespsychotherapeutenkammer in Baden-Württemberg für die Weiterbildung zertifiziert.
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
    previewText: "Sie möchten in Karlsruhe Systemische Therapie erlernen? Systemica ist...",
    paragraphs: [
        {
            type: "paragraph",
            title: "Systemische-integrative Therapie für den Erwerb der Approbation in Karlsruhe",
            text: (
                <>
                    <Link href={"/"}>Systemica</Link> bietet Psycholog:innen die{" "}
                    <Link href={"/psychologische-psychotherapie"}>
                        systemisch-integrative Ausbildung zur Psychologischen Psychotherapeut:in
                    </Link>{" "}
                    an, während Pädagog:innen die{" "}
                    <Link href={"/kinder-und-jugendlichenpsychotherapie"}>
                        systemisch-integrative Ausbildung zur Kinder- und Jugendlichenpsychotherapeut:in
                    </Link>{" "}
                    absolvieren können. Unsere Approbation in Systemischer Therapie Karlsruhe ist erlebnisreich,
                    wissenschaftlich fundiert und mit zahlreichen praktischen Elementen.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Systemische-integrative Therapie im Rahmen der zukünftigen fachpsychotherapeutischen Weiterbildung in Karlsruhe",
            text: (
                <>
                    Neben der <Link href={"/approbationsausbildung"}>Approbationsausbildung</Link> bietet{" "}
                    <Link href={"/"}>Systemica</Link> die neue{" "}
                    <Link href={"/fachpsychotherapeutische-weiterbildung"}>
                        Weiterbildung für Fachpsychotherapeut:innen
                    </Link>{" "}
                    in systemisch-integrativer Therapie nach erfolgtem Abschluss des Masterstudiengangs Psychologie mit
                    Schwerpunkt Klinische Psychologie und Psychotherapie an.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Systemische-integrative Therapie für therapeutisch Tätige in Karlsruhe",
            text: (
                <>
                    <Link href={"/"}>Systemica</Link> erarbeitet gegenwärtig die Grundlagen um Tätigen im therapienahen
                    und psychosozialen Bereich die{" "}
                    <Link href={"/weiterbildung-psychotherapie"}>Weiterbildung in Systemischer Therapie</Link> in
                    Karlsruhe anbieten zu können. In der Weiterbildung erhalten Sie fundierte systemisch therapeutische
                    Konzepte für eine erfolgreiche Behandlung von Einzelpersonen, Paaren und Familien.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Unsere Behandlungsangebot für die Systemische Therapie Karlsruhe",
            text: (
                <>
                    Das Systemica Institut in Karlsruhe bietet Ihnen über den laufenden Ambulanzbetrieb durch Aus- und
                    Weiterbildungsteilnehmer:innen unserer Angebote kassenärztlich und privat getragene{" "}
                    <Link href={"http://systemica-ambulanz.de"} target="_blank">
                        systemisch fundierte psychotherapeutische Behandlungen
                    </Link>{" "}
                    an. Insofern Sie sich für eine Behandlung für systemische Therapie Karlsruhe interessieren, können
                    Sie Termine{" "}
                    <Link href={"http://systemica-ambulanz.de/patientinnenportal"} target="_blank">
                        digital
                    </Link>{" "}
                    oder <Link href={"tel:073171886242"}>telefonisch</Link> vereinbaren.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Systemisch fundierte Psychotherapie anerkannt durch alle Kassen",
            text: (
                <>
                    <Link href={"/"}>Systemica</Link> bietet Patient:innen mit psychischem Störungswert systemisch
                    fundierte Einzel- und gruppentherapeutische Sitzungen an. Beide Angebote werden durch die
                    gesetzliche oder private Krankenversicherung übernommen. Zusätzlich kann ihr für sie relevantes
                    Bezugssystem im Rahmen des Mehrpersonensettings in die psychotherapeutischen Sitzungen miteinbezogen
                    werden. Die Behandlung für systemische Therapie Karlsruhe übernehmen in Aus- und Weiterbildung
                    fortgeschrittene Psychotherapeut:innen.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Systemische Beratung für Selbstzahler:innen",
            text: (
                <>
                    Für Selbstzahler:innen bieten unsere Aus- und Weiterbildungsteilnehmer:innen systemische Beratung
                    an. Die Beratung kann bei herausfordernden Lebenssituationen stattfinden, ist jedoch daran gebunden,
                    dass Sie keine krankheitswertigen psychischen Symptome zeigen.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Systemische Paarberatung und -therapie sowie Familientherapie",
            text: (
                <>
                    Neben unseren beraterischen und therapeutischen Angeboten können wir ihnen systemische Paarberatung
                    und -therapie sowie Familientherapie anbieten. Sollten psychische Symptome und Störungen im
                    Vordergrund liegen, können die Behandlungen auch über die gesetzlichen und privaten Krankenkassen
                    abgerechnet werden. Andernfalls richtet sich unser Angebot an Selbstzahler:innen.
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
