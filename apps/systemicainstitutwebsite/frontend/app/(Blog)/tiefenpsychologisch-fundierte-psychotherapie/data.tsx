import Link from "next/link";

import blackKidCoverImg from "@/public/images/people/black-kid-cover.png";
import tiefenpsychologischFundiertePsychotherapieImg from "@/public/images/blogs/tiefenpsychologisch-fundierte-psychotherapie.jpg";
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
    likes: 0,
    date: new Date("2025-02-11"),
    title: "Tiefenpsychologisch fundierte Psychotherapie",
    subTitle: "Tiefenpsychologisch fundierte Psychotherapie",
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
    previewText: "Der Ausdruck tiefenpsychologisch fundierte Psychotherapie findet sich so...",
    mainImageCaption: "Tiefenpsychologisch fundierte Psychotherapie.",
    mainSection: {
        image: tiefenpsychologischFundiertePsychotherapieImg,
        title: "Tiefenpsychologisch fundierte Psychotherapie",
        text: (
            <>
                Der Ausdruck tiefenpsychologisch fundierte Psychotherapie findet sich so nur in den deutschen
                Psychotherapierichtlinien. International wird eher von psychodynamischer Therapie gesprochen.
                Tiefenpsychologisch fundierte Psychotherapie fußt auf der psychoanalytischen beziehungsweise
                psychodynamischen Theorie. Diese grundsätzliche Verbindung zur{" "}
                <Link href={"/tiefenpsychologie"}>Tiefenpsychologie</Link> Tiefenpsychologie und ihrem Sprachgebrauch
                gilt als maßgebend. In der konkreten Gestaltung der Behandlung sind die tiefenpsychologisch fundierten
                Therapeuten:innen sehr frei. Im Gegensatz zur <Link href={"/psychoanalyse"}>Psychoanalyse</Link> findet
                sie im Sitzen mit höchstens zwei, meistens einer Stunde pro Woche statt. Dieses Setting begrenzt die
                Regression und die Übertragungsentwicklung auf die Psychotherapeut:in. Der Fokus liegt auf den aktuellen
                Konflikten des Patient:innen und ihrer tiefenpsychologischen Wurzeln.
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
            title: "Tiefenpsychologisch fundierte Psychotherapie Ablauf",
            text: (
                <>
                    Bei der tiefenpsychologisch fundierten Psychotherapie gemäß den vertragsärztlichen Richtlinien sind
                    bis zu fünf probatorische Sitzungen zu Lasten der Krankenversicherung möglich. Die Sitzungen dienen
                    der Diagnosestellung und der Evaluation der Eignung für dieses Verfahren. Außerdem gilt es die
                    Passung zwischen Behandler:in und Patient:in zu prüfen. Danach wird eine Kurzzeittherapie von bis zu
                    24 Sitzungen beantragt. Diese dient der ersten Behandlung, der Bestimmung des therapeutischen Fokus
                    und der Überprüfung, ob nicht doch eine Langzeittherapie notwendig ist. Durch die Reform der
                    Richtlinien ist auch eine anzeige-, aber nicht gutachterpflichtige Akuttherapie von einmal 12
                    Sitzungen zur Krisenintervention möglich. Die Therapie kann nach Befürwortung einer Gutachter:in auf
                    50 und dann noch einmal auf bis zu 80 Sitzungen verlängert werden. Selbstverständlich kann bei
                    entsprechender Indikation auch sofort eine Langzeittherapie von zunächst 50 Sitzungen beantragt
                    werden.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Tiefenpsychologisch fundierte Psychotherapie Wirkfaktoren",
            text: "Der größte therapeutische Wirkfaktor einer Psychotherapie liegt nach übereinstimmender Meinung in der Beziehung zwischen Therapeut:in und Patient:in. Dabei wird vorausgesetzt, dass die Beziehung von der Patient:in als hilfreich und wertschätzend erlebt und geschätzt wird. Wird eine tiefenpsychologisch fundierte Psychotherapie beendet, melden Patient:innen häufig zurück, dass es für sie sehr hilfreich war, die Therapeut:in als jemand zu erleben, der ihnen aufrichtig weiter helfen wollte. Dieses sogenannte supportive Element scheint seine Wichtigkeit auch in entsprechenden Untersuchungen (zum Beispiel von Lester Luborsky) zu bestätigen. Das Hilfreiche einer therapeutischen Beziehung gründet jedoch nicht nur in allgemeinem menschlichem Wohlwollen. Erst mit dem fachspezifischen und praxisorientierten Methodenwissen und der langen und intensiven Ausbildung strahlt der Therapeut die Sicherheit aus, durch die sich die Patient:innen in ihrer Not gehalten fühlen können und es zu wirksamen therapeutischen Veränderungen kommen kann.",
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
