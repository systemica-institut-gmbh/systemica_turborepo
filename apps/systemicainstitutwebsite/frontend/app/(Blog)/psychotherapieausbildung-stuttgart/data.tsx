import Link from "next/link";

import blackKidCoverImg from "@/public/images/people/black-kid-cover.png";
import psychotherapieausbildungStuttgartImg from "@/public/images/blogs/psychotherapieausbildung-stuttgart.jpg";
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
    date: new Date("2024-07-27"),
    title: "Psychotherapieausbildung Stuttgart",
    subTitle: "Psychotherapieausbildung Stuttgart",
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
    mainImageCaption: "Psychotherapieausbildung Stuttgart.",
    mainSection: {
        image: psychotherapieausbildungStuttgartImg,
        title: "Systemisch-integrative Psychotherapieausbildung Stuttgart",
        text: (
            <>
                Sie möchten in Stuttgart eine systemisch-integrative Psychotherapieausbildung beginnen?{" "}
                <Link href={"/"}>Systemica</Link> bietet als psychotherapeutisches Aus-, Weiter- und
                Fortbildungsinstitut die Ausbildung in Psychologischer Psychotherapie für Erwachsene und die Ausbildung
                in Kinder- und Jugendlichenpsychotherapie für die Behandlung von Kindern und Jugendlichen an. Wir sind
                durch das Landesprüfungsamt in Stuttgart sowie die Landespsychotherapeutenkammer Baden-Württemberg
                zertifziert.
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
    previewText: "Sie möchten in Stuttgart eine systemisch-integrative Psychotherapieausbildung beginnen? Systemica...",
    paragraphs: [
        {
            type: "paragraph",
            title: "Systemisch-integrative Psychotherapieausbildung Stuttgart bei Systemica",
            text: (
                <>
                    Als modernes und innovatives Aus-, Weiter- und Fortbildungsinstitut bietet wir Ihnen eine Vielzahl
                    an Vorteilen im Rahmen der Psychotherapieausbildung Stuttgart an:
                    <ul className="my-5 list-disc pl-10">
                        <li>Überdurchschnittliche Vergütung Ihrer ambulant erbrachten Stunden</li>
                        <li>PiA-freundliche Kosten zu jedem Zeitpunkt der Ausbildung</li>
                        <li>Möglichkeit die ambulanten Stunden wohnortnah zu erbringen</li>
                        <li>übersichtliche und kleine Ausbildungsgruppen</li>
                        <li>Vielzahl an klinischen Kooperationspartnern</li>
                        <li>Berücksichtigung zahlreicher Zusatzqualifikationen im Ausbildungscurriculum</li>
                        <li>ein wertschätzendes und PiA-freundliches Umfeld</li>
                        <li>frei verfügbares Weiterbildungsbudget für Therapietools</li>
                        <li>aktuelle Fachbücher und moderne Testothek</li>
                        <li>Möglichkeit zur wissenschaftlichen Weiterqualifizierung</li>
                        <li>Unterstützung beim Erwerb eines Kassensitzes nach der Ausbildung</li>
                    </ul>
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Systemisch-integrative Psychotherapieausbildung Stuttgart für Erwachsene",
            text: (
                <>
                    Systemica bietet Psycholog:innen die Möglichkeit die postgraduale Ausbildung zur Psychotherapeut:in
                    zu absolvieren und die Fachkunde in Systemischer Therapie zu erwerben. Da wir sie breit
                    qualifizieren möchten, berücksichtigt unsere systemisch-integrative Ausbildung alle
                    psychotherapeutischen Verfahren.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Systemisch-integrative Psychotherapieausbildung Stuttgart für Kinder und Jugendliche",
            text: (
                <>
                    Systemica bietet Psycholog:innen und Pädagog:innen mit abgeschlossenem Studium die Ausbildung in
                    Kinder- und Jugendlichentherapie in Systemischer Therapie an. Unsere Therapieausbildung ist
                    systemisch-integrativ und berücksichtigt eklektisch alle psychotherapeutischen Schulen, Verfahren
                    und Grundorientierungen.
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
