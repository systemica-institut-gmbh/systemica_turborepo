import Link from "next/link";

import blackKidCoverImg from "@/public/images/people/black-kid-cover.png";
import systemischeTherapieUlmImg from "@/public/images/blogs/systemische-therapie-ulm.jpg";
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
    date: new Date("2024-04-30"),
    title: "Systemische Therapie Ulm",
    subTitle: "Systemische Therapie Ulm",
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
    mainImageCaption: "Systemische Therapie Ulm.",
    mainSection: {
        image: systemischeTherapieUlmImg,
        title: "Unsere Aus-, Fort- und Weiterbildungsangebote für die Systemische Therapie Ulm",
        text: (
            <>
                Sie möchten in Ulm Systemische Therapie erlernen? Systemica ist sowohl vom Regierungspräsidium Stuttgart
                staatlich anerkannter Ausbildungsträger als auch die Landespsychotherapeutenkammer Baden-Württemberg als
                Weiterbildungsinstitut zertifiziert.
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
            title: "Systemische-integrative Therapie für den Erwerb der Approbation in Ulm",
            text: (
                <>
                    {" "}
                    <Link href={"/"}>Systemica</Link> bietet Psycholog:innen die{" "}
                    <Link href={"/psychologische-psychotherapie"}>
                        systemisch-integrative Ausbildung zur Psychologischen Psychotherapeut:in
                    </Link>{" "}
                    an, während Pädagog:innen die{" "}
                    <Link href={"/kinder-und-jugendlichenpsychotherapie"}>
                        systemisch-integrative Ausbildung zur Kinder- und Jugendlichenpsychotherapeut:in
                    </Link>{" "}
                    absolvieren können. Unsere Approbation für die Systemische Therapie Ulm ist integrativ, praxisnah
                    und theoretisch gut fundiert.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Systemische-integrative Therapie im Rahmen der zukünftigen fachpsychotherapeutischen Weiterbildung in Ulm",
            text: (
                <>
                    Neben der <Link href={"/approbationsausbildung"}>Approbationsausbildung</Link> bietet{" "}
                    <Link href={"/"}>Systemica</Link> zukünftigen Absolvent:innen der Masterstudiengänge Psychologie mit
                    Schwerpunkt Klinische Psychologie und Psychotherapie die neue{" "}
                    <Link href={"/fachpsychotherapeutische-weiterbildung"}>Fachpsychotherapieweiterbildung</Link> mit
                    systemisch-integrative Fokus an.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Systemische-integrative Therapie für therapeutisch Tätige in Ulm",
            text: (
                <>
                    <Link href={"/"}>Systemica</Link> bietet zukünftig auch Tätigen im therapienahen und psychosozialen
                    Bereich die{" "}
                    <Link href={"/fachpsychotherapeutische-weiterbildung"}>Weiterbildung in Systemischer Therapie</Link>{" "}
                    in Ulm an. In der Weiterbildung erhalten Teilnehmer:innen wirkungsvolle systemisch fundierte
                    Therapiekonzepte für die Behandlung von Einzelpersonen, Paaren und Familien.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Unsere Behandlungsangebot für die Systemische Therapie Ulm",
            text: (
                <>
                    Das Systemica Institut in Ulm bietet Ihnen im Rahmen des angeschlossenen Ambulanzbetriebs
                    kassenärztlich und privat getragene{" "}
                    <Link href={"http://systemica-ambulanz.de"} target="_blank">
                        systemisch fundierte psychotherapeutische Behandlungen
                    </Link>{" "}
                    durch hervorragend geschulte Aus- und Weiterbildungsteilnehmer:innen an. Insofern Sie sich für eine
                    Behandlung für systemische Therapie Ulm interessieren, können Sie{" "}
                    <Link href={"http://systemica-ambulanz.de/patientinnenportal"} target="_blank">
                        digital
                    </Link>{" "}
                    oder <Link href={"tel:073171886242"}>telefonisch</Link> einen Ersttermin vereinbaren.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Systemisch fundierte Psychotherapie anerkannt durch alle Kassen",
            text: (
                <>
                    <Link href={"/"}>Systemica</Link> bietet gesetzlich und privat krankenversicherten Patient:innen
                    systemische Einzel- und Gruppentherapie an. In beiden Formaten können auch relevante Bezugspersonen
                    im Rahmen des Mehrpersonensettings in die psychotherapeutische Behandlung miteinbezogen werden. Die
                    Behandlung für systemische Therapie Ulm findet durch Psychotherapeut:innen in Aus- und Weiterbildung
                    statt.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Systemische Beratung für Selbstzahler:innen",
            text: (
                <>
                    <Link href={"/"}>Systemica</Link> bietet Selbstzahler:innen systemische Beratung bei schwierigen
                    Lebenskontexten oder anderen subklinischen Problemen. Die Beratung erfolgt nach Wunsch durch
                    fortgeschrittene Aus- und Weiterbildungsteilnehmer:innen oder durch betreuende
                    Psychotherapeut:innen.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Systemische Paarberatung und -therapie sowie Familientherapie",
            text: (
                <>
                    <Link href={"/"}>Systemica</Link> bietet Selbstzahler:innen systemische Paarberatung und -therapie
                    sowie familientherapeutische Sitzungen an. Sowie psychischer Störungswert vorliegt können die
                    Behandlungen auch durch die Krankenkasse getragen werden. Andernfalls müssen diese leider privat
                    getragen werden.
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
    previewText: "Sie möchten in Ulm Systemische Therapie erlernen? Systemica ist...",
};
