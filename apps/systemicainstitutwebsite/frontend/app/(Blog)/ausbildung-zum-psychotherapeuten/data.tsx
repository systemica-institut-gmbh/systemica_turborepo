import Link from "next/link";

import blackKidCoverImg from "@/public/images/people/black-kid-cover.png";
import ausbildungZumPsychotherapeutenImg from "@/public/images/blogs/ausbildung-zum-psychotherapeuten.jpg";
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
    date: new Date("2024-05-19"),
    title: "Ausbildung zum Psychotherapeuten",
    subTitle: "Ausbildung zum Psychotherapeuten",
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
    previewText: "Wer in Deutschland die Ausbildung zum Psychotherapeuten absolvieren möchten...",
    mainImageCaption: "Ausbildung zum Psychotherapeuten.",
    mainSection: {
        image: ausbildungZumPsychotherapeutenImg,
        title: "Ausbildung zum Psychotherapeuten",
        text: (
            <>
                Wer in Deutschland die Ausbildung zum Psychotherapeuten absolvieren möchten, muss ein psychologisches
                oder einschlägig pädagogisches Studium absolviert haben. Je nach dem mit welchem Patientenklientel
                Psychotherapeut:innen arbeiten möchten, können Sie die Ausbildung zur Psychologischen Psychotherapeut:in
                oder zur Kinder- und Jugendlichenpsychotherapeut:in absolvieren. Während erstere Ausbildung für die
                Arbeit mit Erwachsenen, Kindern und Jugendlichen qualifiziert, ist zweitere ausschließlich für den
                Kinder- und Jugendbereich. Wichtig zu wissen ist außerdem, dass die Ausbildung durch die Reform des
                Psychotherapeutengesetzes im September 2020 nur noch bis 2032 möglich ist und dann durch die neue
                fachpsychotherapeutische Weiterbildung ersetzt wird.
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
            title: "Ausbildung zum Psychotherapeuten für Erwachsene",
            text: (
                <>
                    Die Ausbildung zum Psychotherapeuten für Erwachsene lehrt praktische Kenntnisse und Erfahrungen für
                    die Behandlung psychisch erkrankter Patient:innen. Aufgrund der berufsrechtlichen Vorgabe werden
                    zusätzliche Kenntnisse im Bereich der Kinder- und Jugendlichentherapie vermittelt. Die Voraussetzung
                    für die Aufnahme der Ausbildung ist der erfolgreiche Abschluss eines Psychologiestudiums, in dem die
                    klinische Psychologie geprüft wurde. Psychotherapeuten für Erwachsene arbeiten vornehmlich in
                    Psychiatrien, psychosomatischen Kliniken oder eigenen Praxen. Die Ausbildung ist immer
                    verfahrensbezogen und kann in mindestens einem der vier sogenannten Richtlinienverfahren, nämlich
                    der
                    <Link href={"/verhaltenstherapie"}>Verhaltenstherapie</Link>, der{" "}
                    <Link href={"/systemische-therapie"}>Systemischen Therapie</Link>, der{" "}
                    <Link href={"/analytische-psychotherapie"}>analytischen Psychotherapie</Link> oder der{" "}
                    <Link href={"/tiefenpsychologisch-fundierte-psychotherapie"}>
                        Tiefenpsychologisch fundierten Therapie
                    </Link>{" "}
                    erbracht werden. Die <Link href={"/psychotherapieausbildung/"}>Psychotherapieausbildung</Link>{" "}
                    berücksichtigt dabei sowohl Theorie, ambulante und stationäre praktische Tätigkeiten und
                    Selbsterfahrung.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Ausbildung zum Psychotherapeuten für Kinder und Jugendliche",
            text: (
                <>
                    Die Ausbildung zum Psychotherapeuten für Kinder und Jugendliche vermittelt psychotherapeutische
                    Kenntnisse für die Behandlung von Patient:innen mit psychischem Krankheitswert, die das 21.
                    Lebensjahr noch nicht überschritten haben. Voraussetzung für die Aufnahme einer Ausbildung zur
                    Kinder- und Jugendlichenpsychotherapeut:in ist ein erfolgreich abgeschlossenes Studium der
                    Psychologie oder Pädagogik. Berufsfelder für Psychotherapeut:innen für Kinder und Jugendliche sind
                    neben kinder- und jugendpsychiatrischen und -psychotherapeutischen Einrichtungen auch therapienahe
                    Beratungsbereiche wie die Familienberatung oder die Jugendhilfe. Die Ausbildung in Kinder- und
                    Jugendlichentherapie ist immer verfahrensbezogen und wird in einem der folgenden Verfahren, nämlich
                    der <Link href={"/verhaltenstherapie"}>Verhaltenstherapie</Link>, der{" "}
                    <Link href={"/analytische-psychotherapie"}>analytischen Psychotherapie</Link> oder der{" "}
                    <Link href={"/tiefenpsychologisch-fundierte-psychotherapie"}>
                        Tiefenpsychologisch fundierten Therapie
                    </Link>{" "}
                    erbracht. Die <Link href={"/systemische-therapie"}>Systemischen Therapie</Link>, der ist aufgrund
                    der fehlenden sozialrechtlichen Anerkennung noch nicht für die Abrechnung im Kinder- und
                    Jugendbereich zugelassen. Die{" "}
                    <Link href={"/psychotherapieausbildung/"}>Psychotherapieausbildung</Link> berücksichtigt neben der
                    praktischen Ausbildung im stationären und ambulanten Kontext auch die theoretische Ausbildung sowie
                    selbstreflexive Aspekte und Selbsterfahrung.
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
