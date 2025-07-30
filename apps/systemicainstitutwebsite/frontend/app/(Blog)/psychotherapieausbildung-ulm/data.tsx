import Link from "next/link";

import blackKidCoverImg from "@/public/images/people/black-kid-cover.png";
import psychotherapieausbildungUlmImg from "@/public/images/blogs/psychotherapieausbildung-ulm.jpg";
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
    date: new Date("2023-02-28"),
    title: "Psychotherapieausbildung Ulm",
    subTitle: "Psychotherapieausbildung Ulm",
    previewText: "Sie möchten in Ulm eine systemisch-integrative Psychotherapieausbildung absolvieren? Systemica...",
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
    mainImageCaption: "Psychotherapieausbildung Ulm.",
    mainSection: {
        image: psychotherapieausbildungUlmImg,
        title: "Systemisch-integrative Psychotherapieausbildung Ulm",
        text: (
            <>
                Sie möchten in Ulm eine systemisch-integrative Psychotherapieausbildung absolvieren?{" "}
                <Link href={"/"}>Systemica</Link> ist eine durch Regierungspräsidium Baden-Württemberg staatlich
                anerkannte Ausbildungsstätte, die die Psychologische Psychotherapie für Erwachsene und die Kinder- und
                Jugendlichenpsychotherapie für Kinder und Jugendliche anbieten. Durch die Landespsychotherapeutenkammer
                Baden-Württemberg sind wir zusätzlich für die psychotherapeutische Weiterbildung zertifiziert.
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
            title: "Systemisch-integrative Psychotherapieausbildung Ulm bei Systemica",
            text: (
                <>
                    {" "}
                    <Link href={"/"}>Systemica</Link> als junges und innovatives Aus-, Weiter- und Fortbildungsinstitut
                    bietet Ihnen zahlreiche Vorteile im Rahmen der Psychotherapieausbildung Ulm an:
                    <ul className="my-5 list-disc pl-10">
                        <li>Vergütung der Praktischen Ausbildung über dem vom Gesetzgeber definierten Niveau</li>
                        <li>transparente und übersichtliche PiA-freundliche Kosten</li>
                        <li>Ableistung der Praktischen Ausbildung in Lehrpraxen</li>
                        <li>Übersichtliche Stammgruppen für Theorie und Selbsterfahrung</li>
                        <li>viele Kooperationspartner für die Praktische Tätigkeit</li>
                        <li>kostenfreie Möglichkeit zum Erwerb kassenärztlich relevanter Zusatzqualifizierungen</li>
                        <li>ein wertschätzendes und joviales Arbeitsumfeld</li>
                        <li>jährliches Weiterbildungsbudget für ihre Professionalisierung</li>
                        <li>psychotherapeutische Fachbibliothek auf dem aktuellen Stand</li>
                        <li>Teilnahme an Wissenschaft und Forschung und Unterstützung eigener Projekte</li>
                        <li>Unterstützung bei Niederlassungswunsch nach der Ausbildung</li>
                    </ul>
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Systemisch-integrative Psychotherapieausbildung Ulm für Erwachsene",
            text: (
                <>
                    Systemica bietet Absolvent:innen der Psychologie oder Klinischen Psychologie und Psychotherapie die
                    Weiterqualifizierung zur Psychotherapeut:in und den Erwerb der Fachkunde in Systemischer Therapie
                    an. Unsere Angebote sind systemisch-integrativ und berücksichtigen alle psychotherapeutischen
                    Verfahren, die wir in den systemischen Kontext stellen.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Systemisch-integrative Psychotherapieausbildung Ulm für Kinder und Jugendliche",
            text: (
                <>
                    Systemica bietet Absolvent:innen der Psychologie oder Klinischen Psychologie und Psychotherapie
                    sowie Pädagog:innen die Weiterqualifizierung zur Kinder- und Jugendlichenpsychotherapeut:in in
                    Systemischer Therapie an. Unsere Angebote sind systemisch-integrativ und berücksichtigen alle
                    psychotherapeutischen Verfahren, die wir in den systemischen Kontext stellen.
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
