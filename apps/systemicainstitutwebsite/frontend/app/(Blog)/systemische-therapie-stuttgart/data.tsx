import Link from "next/link";

import blackKidCoverImg from "@/public/images/people/black-kid-cover.png";
import systemischeTherapieStuttgartImg from "@/public/images/blogs/systemische-therapie-stuttgart.jpg";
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
    date: new Date("2025-01-27"),
    title: "Systemische Therapie Stuttgart",
    subTitle: "Systemische Therapie Stuttgart",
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
    mainImageCaption: "Systemische Therapie Stuttgart.",
    mainSection: {
        image: systemischeTherapieStuttgartImg,
        title: "Unsere Aus-, Fort- und Weiterbildungsangebote für die Systemische Therapie Stuttgart",
        text: (
            <>
                Sie möchten in Stuttgart Systemische Therapie erlernen? Systemica ist eine gemäß dem
                Psychotherapeutengesetz (PsychThG) zugelassene Ausbildungsstätte, die zusätzlich durch die
                Landespsychotherapeutenkammer Baden-Württemberg als systemische Weiterbildungsstätte anerkannt ist.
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
            title: "Systemische-integrative Therapie für den Erwerb der Approbation in Stuttgart",
            text: (
                <>
                    Systemica bietet Absolvent:innen des Psychologiestudiums die{" "}
                    <Link href={"/psychologische-psychotherapie"}>
                        systemisch-integrative Ausbildung zur Psychologischen Psychotherapeut:in
                    </Link>{" "}
                    an, während Absolvent:innen pädagogischer Studiengänge die{" "}
                    <Link href={"/kinder-und-jugendlichenpsychotherapie"}>
                        systemisch-integrative Ausbildung zur Kinder- und Jugendlichenpsychotherapeut:in
                    </Link>{" "}
                    absolvieren können. Unsere Approbation in Systemischer Therapie Stuttgart ist fachlich fundiert,
                    praxisnah und mit Selbsterfahrungsanteilen.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Systemische-integrative Therapie im Rahmen der zukünftigen fachpsychotherapeutischen Weiterbildung in Stuttgart",
            text: (
                <>
                    Neben der <Link href={"/approbationsausbildung"}>Approbationsausbildung</Link> bietet{" "}
                    <Link href={"/"}>Systemica</Link> die neue Systemica die reformierte{" "}
                    <Link href={"/fachpsychotherapeutische-weiterbildung"}>
                        Weiterbildung zur Fachpsychotherapeut:in
                    </Link>{" "}
                    mit systemisch fundierter Psychotherapie an. Dazu ist die Approbation nach dem erfolgreichen
                    Abschluss der neu gebildeten Masterstudiengänge Psychologie mit Schwerpunkt Klinische Psychologie
                    und Psychotherapie notwendig.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Systemische-integrative Therapie für therapeutisch Tätige in Stuttgart",
            text: (
                <>
                    <Link href={"/"}>Systemica</Link> ist in der Vorbereitung auch Tätigen im therapienahen und
                    psychosozialen Bereich die{" "}
                    <Link href={"/weiterbildung-psychotherapie"}>Weiterbildung in Systemischer Therapie</Link> in
                    Stuttgart anzubieten. In der Weiterbildung erhalten Teilnehmer:innen, die systemisch mit
                    Einzelpersonen, Paaren oder Familien arbeiten möchten, fundierte und praktisch erprobte Konzepte und
                    Praxiswissen.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Unsere Behandlungsangebot für die Systemische Therapie Stuttgart",
            text: (
                <>
                    Das Systemica Institut in Stuttgart bietet Ihnen neben der professionellen Qualifizierung in{" "}
                    <Link href={"http://systemica-ambulanz.de"} target="_blank">
                        systemisch fundierte psychotherapeutische Behandlungen
                    </Link>{" "}
                    die Möglichkeit kassenärztlich und privat getragene systemisch fundierte psychotherapeutische
                    Behandlungen durch Aus- und Weiterbildungsteilnehmer:innen wahrzunehmen. Insofern Sie sich für eine
                    Behandlung für systemische Therapie Stuttgart interessieren, können Sie Termine sowohl{" "}
                    <Link href={"http://systemica-ambulanz.de/patientinnenportal"} target="_blank">
                        digital
                    </Link>{" "}
                    oder auch <Link href={"tel:073171886242"}>telefonisch</Link> vereinbaren.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Systemisch fundierte Psychotherapie anerkannt durch alle Kassen",
            text: (
                <>
                    Patient:innen mit krankheitswertiger psychischer Symptomatik können systemische Einzel- und
                    Gruppentherapien in unserer Ambulanz wahrnehmen. Die Kosten werden in der Regel durch gesetzliche
                    und private Versicherungen übernommen. Im Rahmen der systemischen Therapien können relevante
                    Bezugspersonen in die Therapiesitzungen miteinbezogen werden. Die Behandlung für systemische
                    Therapie Stuttgart werden durch unsere fortgeschrittenen Aus- und Weiterbildungsteilnehmer:innen
                    erbracht.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Systemische Beratung für Selbstzahler:innen",
            text: (
                <>
                    Zur Überwindung von Konflikten oder schwierigen Lebens- und Berufskontexten bieten unsere Aus- und
                    Weiterbildungsteilnehmer:innen Betroffenen Systemische Beratung an. Da das Beratungsangebot nur
                    erfolgen kann, sofern keine krankheitswertige Symptomatik vorliegt, ist das Angebot leider nur für
                    Selbstzahler:innen.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Systemische Paarberatung und -therapie sowie Familientherapie",
            text: (
                <>
                    Paarberatung und -therapie sowie Familientherapie dienen der Überwindung von sozialen Konflikten in
                    Paarbeziehungen oder im familiären Umfeld. Beide Angebote müssen leider privat getragen werden,
                    außer es liegt eine psychische Störung vor. In diesem Fall kann eine Kostenübernahme bei privaten
                    und gesetzlichen Krankenkassen beantragt werden.
                </>
            ),
        },
    ],

    //   H2 Unsere Aus-, Fort- und Weiterbildungsangebote für die Systemische Therapie Stuttgart
    // Sie möchten in Stuttgart Systemische Therapie erlernen? Systemica ist eine gemäß dem Psychotherapeutengesetz (PsychThG) zugelassene Ausbildungsstätte, die zusätzlich durch die Landespsychotherapeutenkammer Baden-Württemberg als systemische Weiterbildungsstätte anerkannt ist.
    // H3 Systemische-integrative Therapie für den Erwerb der Approbation in Stuttgart
    // Systemica bietet Absolvent:innen des Psychologiestudiums die systemisch-integrative Ausbildung zur Psychologischen Psychotherapeut:in an, während Absolvent:innen pädagogischer Studiengänge die systemisch-integrative Ausbildung zur Kinder- und Jugendlichenpsychotherapeut:in absolvieren können. Unsere Approbation in Systemischer Therapie Stuttgart ist fachlich fundiert, praxisnah und mit Selbsterfahrungsanteilen.
    // H3 Systemische-integrative Therapie im Rahmen der zukünftigen fachpsychotherapeutischen Weiterbildung in Stuttgart
    // Neben der Approbationsausbildung bietet Systemica die reformierte Weiterbildung zur Fachpsychotherapeut:in mit systemisch fundierter Psychotherapie an. Dazu ist die Approbation nach dem erfolgreichen Abschluss der neu gebildeten Masterstudiengänge Psychologie mit Schwerpunkt Klinische Psychologie und Psychotherapie notwendig.
    // H3 Systemische-integrative Therapie für therapeutisch Tätige in Stuttgart
    // Systemica ist in der Vorbereitung auch Tätigen im therapienahen und psychosozialen Bereich die Weiterbildung in Systemischer Therapie in Stuttgart anzubieten. In der Weiterbildung erhalten Teilnehmer:innen, die systemisch mit Einzelpersonen, Paaren oder Familien arbeiten möchten, fundierte und praktisch erprobte Konzepte und Praxiswissen.
    // REITER
    // H2 Unsere Behandlungsangebot für die Systemische Therapie Stuttgart
    // Das Systemica Institut in Stuttgart bietet Ihnen neben der professionellen Qualifizierung in systemisch fundierter Therapie und Beratung die Möglichkeit kassenärztlich und privat getragene systemisch fundierte psychotherapeutische Behandlungen durch Aus- und Weiterbildungsteilnehmer:innen wahrzunehmen. Insofern Sie sich für eine Behandlung für systemische Therapie Stuttgart interessieren, können Sie Termine sowohl digital oder auch telefonisch vereinbaren.
    // H3 Systemisch fundierte Psychotherapie anerkannt durch alle Kassen
    // Patient:innen mit krankheitswertiger psychischer Symptomatik können systemische Einzel- und Gruppentherapien in unserer Ambulanz wahrnehmen. Die Kosten werden in der Regel durch gesetzliche und private Versicherungen übernommen. Im Rahmen der systemischen Therapien können relevante Bezugspersonen in die Therapiesitzungen miteinbezogen werden. Die Behandlung für systemische Therapie Stuttgart werden durch unsere fortgeschrittenen Aus- und Weiterbildungsteilnehmer:innen erbracht.
    // H3 Systemische Beratung für Selbstzahler:innen
    // Zur Überwindung von Konflikten oder schwierigen Lebens- und Berufskontexten bieten unsere Aus- und Weiterbildungsteilnehmer:innen Betroffenen Systemische Beratung an. Da das Beratungsangebot nur erfolgen kann, sofern keine krankheitswertige Symptomatik vorliegt, ist das Angebot leider nur für Selbstzahler:innen.
    // H3 Systemische Paarberatung und -therapie sowie Familientherapie
    // Paarberatung und -therapie sowie Familientherapie dienen der Überwindung von sozialen Konflikten in Paarbeziehungen oder im familiären Umfeld. Beide Angebote müssen leider privat getragen werden, außer es liegt eine psychische Störung vor. In diesem Fall kann eine Kostenübernahme bei privaten und gesetzlichen Krankenkassen beantragt werden.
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
    previewText: "Sie möchten in Stuttgart Systemische Therapie erlernen? Systemica ist...",
};
