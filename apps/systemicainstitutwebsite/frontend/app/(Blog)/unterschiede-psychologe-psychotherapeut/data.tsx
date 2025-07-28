import Link from "next/link";

import blackKidCoverImg from "@/public/images/people/black-kid-cover.png";
import unterschiedePsychologePsychotherapeutImg from "@/public/images/blogs/unterschiede-psychologe-psychotherapeut.jpg";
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
    date: new Date("2023-10-11"),
    title: "Unterschiede Psychologe Psychotherapeut",
    subTitle: "Unterschiede Psychologe Psychotherapeut",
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
    mainImageCaption: "Unterschiede Psychologe Psychotherapeut.",
    mainSection: {
        image: unterschiedePsychologePsychotherapeutImg,
        title: "Unterschiede Psychologe Psychotherapeut Psychiater",
        text: (
            <>
                In Deutschland existieren zahlreiche Begriffe für Berufsgruppen, die mit Patient:innen arbeiten, die mit
                schwierigem psychischem Erleben und Verhalten zu kämpfen haben. Da fällt die Auswahl der richtigen
                Helfer:innen nicht immer leicht und es erweist sich als hilfreich die Unterschiede zu kennen. Das ist
                nicht nur hinsichtlich des unterschiedlichen Leistungsspektrums, sondern auch hinsichtlich der Übernahme
                der Kosten beispielsweise durch gesetzliche oder private Krankenkassen wichtig.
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
            title: "Unterschiede Psychologe Psychotherapeut Psychiater hinsichtlich des Leistungsspektrums",
            text: (
                <>
                    Die Unterschiede Psychologe Psychotherapeut Psychiater zeigen sich vor allem hinsichtlich des
                    Leistungsspektrums von Psycholog:innen, Psychotherapeut:innen und Psychiater:innen. So bieten
                    erstere nur beratende Dienstleistungen im psychischen Bereich an, während Psychotherapeut:innen oder
                    Psychiater:innen auch heilkundliche psychotherapeutische Leistungen anbieten. Stehen also psychische
                    Symptome oder Störungen im Vordergrund dürfen Psycholog:innen gar nicht tätig werden.
                    Psychotherapeut:innen und Psychiater:innen nutzen dabei psychotherapeutische Verfahren, Techniken
                    und Methoden um bei Patient:innen eine Linderung der Symptomatik zu erzielen. Die genutzten
                    Verfahren sind dabei die sogenannten Richtlinienverfahen, also die{" "}
                    <Link href={"/systemische-therapie"}>Systemische Therapie</Link>, die{" "}
                    <Link href={"/verhaltenstherapie"}>Verhaltenstherapie</Link>, die{" "}
                    <Link href={"/tiefenpsychologisch-fundierte-psychotherapie"}>
                        Tiefenpsychologisch fundierte Therapie
                    </Link>{" "}
                    oder die <Link href={"/analytische-psychotherapie"}>analytische Psychotherapie</Link>. Private und
                    gesetzliche Krankenkassen übernehmen dabei ebenfalls die notwendigen psychotherapeutischen
                    Leistungen. Unterschiede Psychologe Psychotherapeut Psychiater betreffen daher das Leistungsspektrum
                    und eine mögliche Kostenübernahme einer notwendigen Heilbehandlung.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Unterschiede Psychologe Psychiater Psychotherapeut hinsichtlich des beruflichen Werdegangs",
            text: (
                <>
                    Unterschiede Psychologe Psychiater Psychotherapeut hinsichtlich des beruflichen Werdegangs zeigen
                    sich vor allem zwischen Psychiater:innen und Psycholog:innen und Psychotherapeut:innen. Während
                    erste Humanmedizin studiert und dann eine fachärztliche Weiterbildung im Gebiet Psychiatrie und
                    Psychotherapie absolviert haben, haben Psycholog:innen und Psychotherapeut:innen in der Regel ein
                    Psychologiestudium absolviert. Für den Titel Psychotherapeut:in haben die Psychologieabsolvent:innen
                    dann eine postgraduale Ausbildung ans Studium angeschlossen. Arbeiten Psychotherapeut:innen
                    ausschließlich mit Kindern und Jugendlichen kann die postgraduale Ausbildung auch nach einem
                    pädagogischen Studiengang erfolgt sein. In Spezialfällen können aber auch ärztliche Kolleg:innen als
                    Psychotherapeut:innen bezeichnet werden, da diese ebenfalls psychotherapeutisch tätig sein dürfen.
                    Häufig führen Sie dann auch den Zusatz „ärztliche“ Psychotherapeut:in.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Unterschied Psychotherapeut und Psychiater hinsichtlich der Nutzung von Psychopharmaka",
            text: (
                <>
                    Der deutlichste Unterschied Psychotherapeut und Psychiater zeigt sich jedoch bei der Nutzung von
                    Psychopharmaka in der Behandlung von Patient:innen mit Störungen mit psychischem Krankheitswert.
                    Psychotherapeut:innen dürfen dabei aufgrund Ihres Grundberufes keine Medikamente verschreiben,
                    wohingegen Psychiater:innen Medikamente aktiv zur Besserung der psychischen Symptomatik einsetzen.
                    In der Folge hat es sich etabliert, dass Psychiater:innen häufig in kleinerem Umfang
                    psychotherapeutische Leistungen anbieten, während Psychotherapeut:innen ausschließlich mit den
                    Gesprächsleistungen arbeiten. Steht also der Wunsch nach Psychopharmaka in Vordergrund sollten
                    Patient:innen immer eine begleitende oder auch eine ausschließliche Behandlung bei Psychiater:innen
                    wählen. Wir hoffen wir konnten Ihnen einen Überblick zu Unterschiede Psychologe Psychotherapeut
                    Psychiater geben.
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
    previewText: "In Deutschland existieren zahlreiche Begriffe für Berufsgruppen, die mit...",
};
