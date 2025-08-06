import Link from "next/link";

import blackKidCoverImg from "@/public/images/people/black-kid-cover.png";
import weiterbildungPsychotherapieImg from "@/public/images/blogs/weiterbildung-psychotherapie.jpg";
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
    date: new Date("2025-01-31"),
    title: "Weiterbildung Psychotherapie",
    subTitle: "Weiterbildung Psychotherapie",
    previewText: "Die Weiterbildung Psychotherapie richtet sich an psychologische, pädagogische und...",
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
    mainImageCaption: "Weiterbildung Psychotherapie.",
    mainSection: {
        image: weiterbildungPsychotherapieImg,
        title: "Weiterbildung Psychotherapie",
        text: (
            <>
                Die Weiterbildung Psychotherapie richtet sich an psychologische, pädagogische und ärztliche
                Kolleg:innen, die sich psychotherapeutisch aus-, fort- und weiterbilden lassen möchten. Systemica bietet
                den verschiedenen Berufsgruppen die jeweils gesetzlich notwendige oder in der Weiterbildungsordnung
                definierte Qualifizierung zur Psychotherapeut:in an:
                <ul className="my-5 list-disc pl-5 md:pl-10">
                    <li>
                        Absolvent:innen eines Psychologie- oder pädagogischen Studiengangs können die Ausbildung zur
                        Psychologischen Psychotherapeut:in oder Kinder- und Jugendlichenpsychotherapeut:in absolvieren
                    </li>
                    <li>
                        Absolvent:innen, die Klinische Psychologie und Psychotherapie studiert haben, können die
                        Weiterbildung zur Fachpsychotherapeut:in für Erwachsene oder für Kinder- und Jugendliche
                        absolvieren. Interessent:innen für die Fachpsychotherapeut:in in Neuropsychologie stehen
                        Theorie- und Selbsterfahrungsveranstaltungen offen
                    </li>
                    <li>
                        Ärztliche Kolleg:innen können Theorie und Selbsterfahrung für die Weiterbildung zur Fachärzt:in
                        oder die Zusatzbezeichnung Psychotherapie absolvieren
                    </li>
                    <li>
                        Psychotherapeut:innen und Fachpsychotherapeut:innen können sich im Rahmen der Fort- und
                        Weiterbildungsmaßnahmen weiterqualifizieren oder eine zusätzliche Fachkunde erwerben
                    </li>
                </ul>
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
            title: "Weiterbildung Psychotherapie für Psychotherapeut:innen",
            text: (
                <>
                    Die Weiterbildung Psychotherapie für Psychotherapeut:innen richtet sich an bereits tätige oder
                    niedergelassene psychotherapeutische Kolleg:innen, die sich im Rahmen der Fortbildungspflicht
                    weiter- und fortbilden lassen möchten. Systemica bietet hierzu die Möglichkeit eine weitere
                    Fachkunde oder kassenärztlich relevante Zusatzqualifikationen zu erwerben.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Weiterbildung Psychotherapie für Ärzte und Ärztinnen",
            text: (
                <>
                    Die Weiterbildung Psychotherapie für Ärzte und Ärztinnen richtet sich an ärztliche Kolleg:innen, die
                    sich im fachärztlichen Gebiet der Psychiatrie und Psychotherapie, Psychosomatik und Psychotherapie
                    oder der Kinder- und Jugendpsychiatrie und -psychotherapie weiterbilden lassen möchten. Systemica
                    kooperiert hierzu mit zahlreichen Kliniken und weiterbildungsbefugten Ärzt:innen. Sie können daher
                    bei uns theoretische und selbsterfahrungsbezogene Bestandteile der jeweiligen fachärztlichen
                    Weiterbildung ableisten. Für Fachärzt:innen, die bereits in der patientennahen Grundversorgung
                    arbeiten, können wir zudem die Zusatzbezeichnung Psychotherapie anbieten, die auch die Qualifikation
                    für die Abrechnung psychotherapeutischer Leistungen im kassenärztlichen System bildet.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Psychotherapie Weiterbildung für Fachpsychotherapeut:innen",
            text: (
                <>
                    Die Psychotherapie Weiterbildung für Fachpsychotherapeut:innen richtet sich an Absolvent:innen des{" "}
                    <Link href={"/psychotherapie-studium"}>Psychotherapiestudiums</Link>, also mit einem gemäß dem
                    PsychThG qualifizierenden Masterabschluss in Klinischer Psychologie und Psychotherapie
                    einschließlich der Approbationsprüfung. Psychotherapeutische Kolleg:innen, die sich im
                    fachpsychotherapeutischen Gebiet der Erwachsenenpsychotherapie oder der Kinder- und
                    Jugendpsychotherapie weiterbilden lassen möchten, können bei Systemica sowohl die notwendige Theorie
                    und Selbsterfahrung als auch die praktische Weiterbildung im ambulanten Kontext erbringen. Systemica
                    kooperiert ebenfalls mit zahlreichen Kliniken und weiterbildungsbefugten Ärzt:innen, um während der
                    stationären Zeit Theorie und Selbsterfahrung sicherzustellen. Für Interessent:innen der
                    fachpsychotherapeutischen Weiterbildung in Neuropsychologie bieten wir ebenfalls gemäß der
                    Weiterbildungsordnung die theoretischen und selbsterfahrungsbezogenen Bestandteile an.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Weiterbildung Psychotherapie in Systemischer Therapie",
            text: (
                <>
                    Systemica als systemisch-integratives Weiterbildungsinstitut bietet Ihnen die Weiterbildung
                    Psychotherapie in Systemischer Therapie an. Unser psychotherapeutisches Seminarangebot richtet sich
                    gleichermaßen an Interessent:innen für die Psychotherapieausbildung, die fachpsychotherapeutische
                    Weiterbildung, sowie die Fort- und Weiterbildung von Ärzt:innen und bereits niedergelassene
                    Psychotherapeut:innen. Wir möchten Ihnen als Teilnehmer:in neuste Ansätze im systemischen Denken und
                    Handeln erfahrungs- und evidenzbasiert vermitteln und mit Ihnen gemeinsam zur Anwendung bringen.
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
