import Link from "next/link";

import blackKidCoverImg from "@/public/images/people/black-kid-cover.png";
import psychotherapieausbildungKarlsruheImg from "@/public/images/blogs/psychotherapieausbildung-karlsruhe.jpg";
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
    date: new Date("2023-08-20"),
    title: "Psychotherapieausbildung Karlsruhe",
    subTitle: "Psychotherapieausbildung Karlsruhe",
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
    mainImageCaption: "Psychotherapieausbildung Karlsruhe.",
    mainSection: {
        image: psychotherapieausbildungKarlsruheImg,
        title: "Systemisch-integrative Psychotherapieausbildung Karlsruhe",
        text: (
            <>
                Sie möchten in Karlsruhe eine systemisch-integrative Psychotherapieausbildung machen?{" "}
                <Link href={"/"}>Systemica</Link> ist ein staatlich anerkanntes Ausbildungsinstitut, das die Ausbildung
                für Psychologische Psychotherapie für Erwachsene und die Kinder- und Jugendlichenpsychotherapie für die
                psychotherapeutische Behandlung von Kindern und Jugendlichen anbietet. Die Landespsychotherapeutenkammer
                Baden-Württemberg hat uns zusätzlich für die Psychotherapie Weiterbildung anerkannt.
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
    previewText: "Sie möchten in Karlsruhe eine systemisch-integrative Psychotherapieausbildung machen? Systemica...",
    paragraphs: [
        {
            type: "paragraph",
            title: "Systemisch-integrative Psychotherapieausbildung Karlsruhe bei Systemica",
            text: (
                <>
                    {" "}
                    <Link href={"/"}>Systemica</Link> als innovative Aus-, Weiter- und Fortbildungsstätte bietet Ihnen
                    viele Vorteile im Rahmen der Psychotherapieausbildung Karlsruhe an:
                    <ul className="my-5 list-disc pl-10">
                        <li>hervorragende Vergütung der Ambulanzstunden</li>
                        <li>transparente und faire Kostenübersicht</li>
                        <li>Möglichkeit zur Ableistung der praktischen Stunden in Lehrpraxen</li>
                        <li>kleine und feste Ausbildungsgruppen für die Theoretische Ausbildung und Selbsterfahrung</li>
                        <li>zahlreiche Klinik- und Praxispartner für klinisch-praktische Tätigkeit</li>
                        <li>kostenfreie Zusatzqualifizierungen im Ausbildungscurriculum</li>
                        <li>wertschätzendes und PiA-freundliches Umfeld für Ihre Ausbildung</li>
                        <li>individuelles Weiterbildungsbudget für Ihre eigene Schwerpunktsetzung</li>
                        <li>aktuelle fachpsychotherapeutische Bibliothek</li>
                        <li>Möglichkeit zur Entfaltung einer eigenen Forschungstätigkeit</li>
                        <li>Unterstützung bei der eigenen psychotherapeutischen Niederlassung</li>
                    </ul>
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Systemisch-integrative Psychotherapieausbildung Karlsruhe für Erwachsene",
            text: (
                <>
                    Sofern Sie Psychologie oder Klinischen Psychologie und Psychotherapie studiert haben, steht Ihnen
                    die Aus- und Weiterbildung zur Psychotherapeut:in und der damit einhergehende Erwerb der Fachkunde
                    in Systemischer Therapie offen. Unser Aus-, Fort- und Weiterbildungsangebot ist
                    systemisch-integrativ und berücksichtigt alle psychotherapeutischen Verfahren.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Systemisch-integrative Psychotherapieausbildung Karlsruhe für Kinder und Jugendliche",
            text: (
                <>
                    Falls Sie einen pädagogischen oder psychologischen Studiengang studiert haben, steht Ihnen die
                    psychotherapeutische Aus- und Weiterbildung zur Kinder- und Jugendlichenpsychotherapeut:in mit
                    systemischem Fokus offen. Die Aus- und Weiterbildung ist systemisch-integrativ und berücksichtigt
                    alle psychotherapeutischen Verfahren, zu denen wir Unterschiede und Gemeinsamkeit mit systemischem
                    Denken sichtbar machen.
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
