import Link from "next/link";

import blackKidCoverImg from "@/public/images/people/black-kid-cover.png";
import verhaltenstherapieImg from "@/public/images/blogs/verhaltenstherapie.jpg";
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
    date: new Date("2024-10-29"),
    title: "Verhaltenstherapie",
    subTitle: "Verhaltenstherapie",
    previewText: "Verhaltenstherapie ist ein psychotherapeutisches Richtlinienverfahren, dass den Menschen...",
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
    mainImageCaption: "Verhaltenstherapie.",
    mainSection: {
        image: verhaltenstherapieImg,
        title: "Was ist Verhaltenstherapie?",
        text: (
            <>
                Verhaltenstherapie ist ein psychotherapeutisches Richtlinienverfahren, dass den Menschen als ein sich
                selbst steuerndes, aktives und planvoll handelndes Individuum auffasst. Dabei geht die
                verhaltenstherapeutische Sicht davon aus, dass Individuen zwar von ihrer Umwelt beeinflusst werden, aber
                auch im Stande sind ihre Umwelt zu verändern. Malapdatives oder dysfunktionales Verhalten, das sich
                dadurch auszeichnet, dass es nicht den eigenen Zielen dient oder unrealistisch ist, wird, wie
                alternatives funktionales Verhalten erlernt und kann in therapeutischen Sitzungen umgelernt werden. Aus
                verhaltenstherapeutischer Perspektive entstehen Psychische Störungen durch dysfunktionale oder fehlende
                Verhaltensmuster in Anpassung an äußere und innere Reize, weshalb Verhaltenstherapeut:innen mit
                Patient:innen in der Regel das Hier-und-Jetzt anhand verschiedener schwieriger Situationen fokussieren.
                Zentral sind dabei die vier psychischen Erlebnisebenen:
                <ul className="my-5 list-disc pl-10">
                    <li>Kognitionen (Gedanken, Bewertungen)</li>
                    <li>Emotionen (gefühlsmäßige Reaktionen)</li>
                    <li>Physiologie (körperliche Veränderungen)</li>
                    <li>Verhalten (behaviorale motorische Reaktion)</li>
                </ul>
                Übergeordnet erfolgen auch Ziel- und Planalysen, die in Verbindung mit Situationsanalysen in einem
                hypothetischen Bedingungsmodell eingehen, das mit Patient:innen gemeinsam erarbeitet wird und die
                zugrundeliegende Störung erklären soll.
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
            title: "Dritte Welle Verhaltenstherapie?",
            text: (
                <>
                    Die Verhaltenstherapie ist das am stärksten wissenschaftlich untersuchte und auch am meisten an
                    Universitäten gelehrte psychotherapeutische Verfahren. Insgesamt gab es dabei in den letzten Jahren
                    auch zahlreiche Integrationen und Neuentwicklungen, die man als Dritte Welle Verhaltenstherapie
                    bezeichnet. Dazu gehören unter anderem die Cognitive Behavioral Analysis of Psychotherapy (CBASP),
                    die Dialektisch-behaviorale Therapie (DBT) und die Mindfulness-Based Cognitive Therapie (MBCT). Die
                    modernen Ansätze ergänzen dabei die verhaltenstherapeutische Praxis um Prinzipien, wie Achtsamkeit,
                    Akzeptanz und Mitgefühl. Während sich CBASP vor allem in der Behandlung von chronischen Depressionen
                    bewährt hat, wirkt die DBT nachhaltig bei der Beeinflussung impulsiver Interaktionsstörungen vor
                    allem vom Borderline-Typus. MBCT bringt Achtsamkeit als ein zentrales Konzept, also das urteilsfreie
                    Wahrnehmen von Gefühlen und Gedanken im jeweiligen Moment, in die Psychotherapie. MBCT hat sich
                    dabei insbesondere in der Behandlung affektiver und somatoformer Störungen als effektiv erwiesen.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Menschenbild Verhaltenstherapie",
            text: (
                <>
                    Das verhaltenstherapeutische Menschenbild zeichnet sich dadurch aus, dass die Therapeut:in das
                    psychotherapeutische Geschehen strukturiert, das über eine Problemanalyse zu einem hypothetischen
                    Bedingungsmodell führt. Die Therapeut:in in ihrer ausgewiesenen Expertenrolle wählt Techniken aus,
                    leitet zur Veränderung an und dient als Modell, das zielgerichtetes Verhalten konsequent verstärkt
                    und zu neuem Verhalten motiviert. Verhaltenstherapie lebt von einer starken
                    Problemoperationalisierung. So wird symptomorientiert diagnostiziert und zielorientiert gearbeitet.
                    Daraus resultiert eine nahezu unerschöpfliche Anzahl verhaltenstherapeutischer Techniken für
                    verschiedene psychische Symptome. Nichtsdestotrotz zeichnen sich verhaltenstherapeutische Sitzungen
                    auch durch Psychoedukation aus, das heißt das Patient:innen Hilfe zur Selbsthilfe erhalten.
                    Therapeutische Aufgaben in Form von Hausaufgaben vervollständigen dabei die Therapiesitzungen.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Verhaltenstherapie Übungen",
            text: (
                <>
                    Verhaltenstherapie Übungen fokussieren vor allem das Umlernen von Verhaltensmustern und die Stärkung
                    von Patient:innen in ihrer Problemlösekompetenz. Durch kognitive Umstrukturierung und dem
                    sokratischen naiven Dialog sollen Patient:innen eigene Grundannahmen hinterfragen und als nicht
                    förderlich erkennen. Dysfunktionale Kognitionen und Bewertungen als Ursache psychischen Leidens
                    werden damit abgebaut. Als erfolgreiche Methode hat sich dabei das ABC-Modell und die sogenannte
                    Spaltentechnik erwiesen. Andere behaviorale Methoden und Übungen umfassen Verhaltensexperimente und
                    expositive Techniken. Dabei wird die Patient:in dazu angeleitet sich eigenen Ängsten zu stellen und
                    die körperliche Reaktion wahrzunehmen, bis diese sich ohne – bisherig favorisierte Vermeidung und
                    Fluchtreaktion - verringert. Die verhaltenstherapeutische Exposition hat sich dabei als unglaublich
                    hilfreich und effektiv in der Behandlung von Angststörungen, Zwangsstörungen und traumatischen
                    Störungen erwiesen.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Verhaltenstherapie in der Nähe",
            text: (
                <>
                    Sie möchten Verhaltenstherapie in der Nähe wahrnehmen, finden aber keine Psychotherapeut:in? Das
                    Hilfsportal der Kassenärztlichen Bundesvereinigung (KBV) bietet über die Rufnummer 116 117
                    Unterstützung bei der Vermittlung psychotherapeutischer Gespräche. Anderseits können Sie auch die
                    Suchdienste der Deutschen Psychotherapeuten Vereinigung (DPtV), der Landenspychotherapeutenkammern
                    (LPKs) oder die der Kassenärztlichen Vereinigungen (KVen) probieren. In der Regel sind die meisten
                    kassenzugelassen Psychotherapeut:innen verhaltenstherapeutisch ausgebildet. Zu Beginn werden mit
                    Ihnen probatorische Sitzungen zum Kennenlernen vereinbart, wobei nach Vorliegen einer
                    behandlungswertigen Störung und beidseitig bestätigtem Wunsch nach einer Zusammenarbeit die
                    Psychotherapie bei Ihrer Versicherung beantragt wird. Die Verhaltenstherapeut:in wird Sie über die
                    Länge, ihr Störungsbild und Alternativen zur psychotherapeutischen Behandlung aufklären.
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
