import Link from "next/link";

import blackKidCoverImg from "@/public/images/people/black-kid-cover.png";
import systemischeBeratungImg from "@/public/images/blogs/systemische-beratung.jpg";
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
    date: new Date("2025-04-25"),
    title: "Systemische Beratung",
    subTitle: "Systemische Beratung",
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
    mainImageCaption: "Systemische Beratung.",
    mainSection: {
        image: systemischeBeratungImg,
        title: "Was ist systemische Beratung? Der Versuch einer Definition.",
        text: (
            <>
                Systemische Beratung umfasst ein breites Spektrum an zu bearbeitenden Anliegen, Auftragslagen und
                Vorgehensweisen üblicherweise von subklinischen Problemen und Herausforderungen mittels systemischer
                Methoden und Techniken. Grundhaltungen systemischer Berater:innen umfassen dabei die Allparteilichkeit,
                sowie den Respekt der Autonomie von Klient:innen und die beraterische Neutralität, eine starke Neugierde
                und Lust an Hypothesenbildung, die Verortung der Expertise bei Klient:innen, sowie eine starke
                Ressourcen- und Lösungsorientierung.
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
    previewText: "Systemische Beratung umfasst ein breites Spektrum an zu bearbeitenden Anliegen...",
    paragraphs: [
        {
            type: "paragraph",
            title: "Was passiert in einer Systemischen Beratung?",
            text: (
                <>
                    Zu Beginn einer systemischen Beratung wird die systemische Berater:in mit der Klient:in den Anlass
                    für die Aufnahme und das Interesse an einem externen Hilfsangebot klären. Für systemische
                    Berater:innen steht dabei die gemeinsame Abmachung und damit einhergehender gemeinsam vereinbarter
                    Ziele im Vordergrund. Nach einer Einschätzung zu Hilfsmöglichkeiten und Dauer wird die systemische
                    Berater:in Ressourcen der Klient:in und das soziale Beziehungsgefüge betrachten. Hierzu wird
                    bevorzugt auch mit einem Genogramm gearbeitet, um die familiäre Herkunft von Lebensmottos oder
                    Bedeutungsgebungen zu eruieren. Im Gegensatz zu anderen Beratungsangeboten fokussiert die
                    systemische Beratung Lösungen gegenüber einer genauen Operationalisierung von Problemen. So wird vor
                    dem Hintergrund der eigenen Biografie beispielsweise über Lösungen von Problemen in der
                    Vergangenheit oder vorstellbare Lösungen und alternative Sichtweisen auf gegenwärtig Problematisches
                    und Schwieriges gesprochen. Die <Link href={"/systemische-methoden"}>systemischen Methoden</Link>{" "}
                    sind dabei vielfältig, kreativ und zielen auf die prozessuale Föderung von Kompetenzen von
                    Klient:innen ab.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Menschenbild systemischer Berater:innen",
            text: (
                <>
                    Systemisch arbeitende Berater:innen begreifen Menschen als in sich bestrebt für sich selbst gute
                    Lösungen zu finden. Der Konstruktivismus geht dabei davon aus, dass es keine objektive Wirklichkeit
                    gibt und in der Arbeit mit Klient:innen andere Alternativen und Lösungskonstruktionen gegenüber der
                    gewählten Problemkonstruktion möglich sind. Systemische Berater:innen agieren dabei in der Regel
                    sehr umsichtig und zielorientiert und bieten eine prozessuale Begleitung bei problematischem und
                    schwierigem Erleben und Verhalten an. Der Nutzen von Hypothesen in der systemischen Beratung
                    orientiert sich am Mehrwert für Klient:innen und nicht am Vorhersagepotential für Probleme. Vielmehr
                    als die Fokussierung auf Belastendes und Problematisches steht die Entwicklung, Wiederentdeckung und
                    Nutzbarmachung klient:inneneigener Kompetenzen und Fähigkeiten im Vordergrund.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Arbeitsfelder für systemische Berater:innen",
            text: (
                <>
                    Der systemische Ansatz lässt sich in zahlreichen Bereichen – immer dann wenn Menschen mit anderen
                    Menschen zusammentreffen und arbeiten – einsetzen. So sind denkbare Arbeitsfelder sowohl der
                    systemisch therapeutische als auch systemisch beraterische Bereich, die berufliche Supervision, die
                    Seelsorge oder die Pflege, als auch Coaching oder die klassische Ehe-, Familien- und Lebensberatung.
                    Denkbar ist jeder Kontext, in dem es um die professionelle Ausgestaltung von Interaktions- und
                    Kommunikationsprozessen geht. Systemische Beratung kann daher sowohl für in der Beratung tätige
                    Psycholog:innen, Sozialarbeiter:innen, Heilpädagog:innen, Ärzt:innen und Lehrer:innen interessant
                    sein oder der Weiterqualifzierung von Betriebswirtschaftler:innen, Personaler:innen und Coach:innen
                    dienen.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Kosten für systemische Beratung",
            text: (
                <>
                    Systemische Beratung ist eine ausschließliche Selbstzahlerleistung und wird in der Regel durch
                    selbstständige Erbringer:innen für Kosten im Rahmen von 80 bis 120€ pro Beratungseinheit angeboten.
                    Dem gegenüber steht die Systemische Psychotherapie, die bei krankheitswertiger Symptomatik und
                    Belastung bei der Erbringung durch kassenzugelassene Therapeut:innen vollständig von den privaten
                    und gesetzlichen Krankenkassen bezahlt wird.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Systemische Beratung erlernen oder selbst in Anspruch nehmen",
            text: (
                <>
                    Bei Systemica können Sie sich in Systemischer Beratung weiterbilden lassen. Klient:innen bieten wir
                    Behandlungen in Systemischer Beratung als Selbstzahlerleistung in unserer{" "}
                    <Link href={"/systemische-therapie-ulm"}>Institutsambulanz in Ulm</Link>,{" "}
                    <Link href={"/systemische-therapie-stuttgart"}>Stuttgart</Link> oder{" "}
                    <Link href={"/systemische-therapie-karlsruhe"}>Karlsruhe</Link> an.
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
