import Link from "next/link";

import blackKidCoverImg from "@/public/images/people/black-kid-cover.png";
import psychotherapieStudiumImg from "@/public/images/blogs/psychotherapie-studium.jpg";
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
    date: new Date("2023-02-19"),
    title: "Psychotherapie Studium",
    subTitle: "Psychotherapie Studium",
    previewText: "Das Psychotherapie Studium wurde mit der Reform des Psychotherapeutengesetzes...",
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
    mainImageCaption: "Psychotherapie Studium.",
    mainSection: {
        image: psychotherapieStudiumImg,
        title: "Psychotherapie Studium",
        text: (
            <>
                Das Psychotherapie Studium wurde mit der Reform des Psychotherapeutengesetzes (PsychThG) gegen Ende des
                Jahres 2020 möglich. Damit wurden zentrale Forderungen des Berufsstandes hinsichtlich eines
                einheitlichen Zugangsweges für den Beruf der Psychotherapeut:in aufgenommen. Zusätzlich erfolgt am Ende
                des Psychotherapiestudiums eine Approbationsprüfung, die mit der eigenständigen Befugnis zur Anwendung
                psychotherapeutischer Verfahren, Methoden und Techniken einhergeht. Der Umstand der fehlenden
                Approbation wurde dabei immer von Klinikträgern moniert, sodass dahingehend keine angemessene Bezahlung
                der bisherigen Psychotherapeut:innen in Ausbildung erfolgte. Durch die nun mehr erfolgte Angleichung an
                das Studium der Humanmedizin erfolgt die Approbation und damit die Heilkundebefugnis jedoch direkt an
                das Studium, wohingegen die Fachkunde als Voraussetzung für die eigenverantwortliche Behandlung im
                kassenärztlichen System an die{" "}
                <Link href={"/fachpsychotherapie-weiterbildung"}>Weiterbildung als Fachpsychotherapeut:in</Link>{" "}
                geknüpft ist.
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
            title: "Studium Psychotherapie",
            text: (
                <>
                    Durch das Studium Psychotherapie erwerben Absolvent:innen die Berufsbezeichnung Psychotherapeut:in
                    und unter anderem die folgenden Fähigkeiten und Berufsmerkmale:
                    <ul className="my-5 list-disc pl-10">
                        <li>
                            eigenverantwortliche Behandlung von körperlichen und psychischen Störungen mit
                            Krankheitswert, bei denen Psychotherapie angezeigt ist
                        </li>
                        <li>
                            Forschung an und Weiterentwicklung von psychotherapeutischen Methoden, Techniken und
                            Verfahren
                        </li>
                        <li>
                            Gutachtenerstellung, einschließlich Beurteilungen zur Arbeits-, Berufs- oder
                            Erwerbsfähigkeit
                        </li>
                        <li>Leitungs- und Organisationskompetenzen psychotherapeutischer Versorgungssysteme</li>
                        <li>Evaluation und Dokumentation der Versorgungsqualität psychotherapeutischer Maßnahmen</li>
                        <li>Selbstreflexion eigener und fremder Therapieprozesse und deren Weiterentwicklung</li>
                        <li>
                            Information und Aufklärung von Patient:innen und deren Systemen zur alternativen
                            Behandlungsformen und Weiterbehandlungsmöglichkeiten
                        </li>
                        <li>
                            Reflexion berufs- und medizinethischer Standards und deren Berücksichtigung im
                            Psychotherapie Studium und der anschließen beruflichen Tätigkeit
                        </li>
                    </ul>
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Inhalte und Ablauf des Psychotherapiestudiums",
            text: (
                <>
                    Das Psychotherapiestudium startet mit der Aufnahme eines polyvalenten Bachelors in Psychologie, der
                    gemäß der Approbationsordnung für Psychotherapeutinnen und Psychotherapeuten (PsychThApprO) die
                    folgenden Pflichtbestandteile voraussetzt:
                    <ul className="my-5 list-disc pl-10">
                        <li>Grundlagen der Psychologie</li>
                        <li>Grundlagen der Pädagogik</li>
                        <li>Grundalgen der Medizin</li>
                        <li>Grundlagen der Pharmakologie</li>
                        <li>Klinisch-psychologische Störungslehre</li>
                        <li>Psychologische Diagnostik</li>
                        <li>Psychotherapeutische Verfahren</li>
                        <li>Prävention und Rehabilitation</li>
                        <li>Wissenschaftliches Arbeiten</li>
                        <li>Berufsethik und Berufsrecht</li>
                    </ul>
                    Nach erfolgtem Psychotherapie Studium im Bachelor erfolgt der Master in klinischer Psychologie und
                    Psychotherapie, der die folgenden Pflichtbestandteile voraussetzt:
                    <ul className="my-5 list-disc pl-10">
                        <li>Wissenschaftlich-experimentelles Arbeiten</li>
                        <li>Spezielle und vertiefe Störungs- und Verfahrenslehre der Psychotherapie</li>
                        <li>Anwendung von Psychotherapie</li>
                        <li>Dokumentation, Evaluation und Organisation psychotherapeutischer Behandlungen</li>
                        <li>Vertiefte psychologisch psychotherapeutische Diagnostik und Begutachtung</li>
                        <li>
                            Berufsqualifizierende praktische Tätigkeiten in Praxen und Kliniken oder anderen
                            psychotherapeutischen Versorgungseinrichtungen
                        </li>
                        <li>Selbstreflexion und Selbsterfahrung</li>
                    </ul>
                    Der Ablauf im Studium Psychotherapie sieht daher neben einem Bachelor- auch einen Masterabschluss
                    vor und endet mit einer Approbationsprüfung. Das Psychotherapiestudium selbst qualifiziert zur
                    eigenen psychotherapeutischen Tätigkeit mit privatversicherten Patient:innen oder
                    Selbstzahler:innen.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Psychotherapie Studium Voraussetzungen",
            text: (
                <>
                    Um das Psychotherapiestudium aufzunehmen, wird gegenwärtig die Allgemeine Hochschulreife
                    (sogenanntes Abitur) an Universitäten vorausgesetzt. Es gibt jedoch auch die Möglichkeit, dass die
                    jeweiligen föderal strukturierten Landesprüfungsämter auch gleichgestellte Hochschulen zulassen, die
                    womöglich auch die Aufnahme eines Psychotherapiestudiums mit Fachabitur ermöglichen würden. Vom
                    psychotherapeutischen Berufsstand wird das kritisch gesehen, da ein fehlendes Abitur häufig von
                    ärztlichen Kolleg:innen als Grund für eine geringere Qualifizierung und damit auch für eine
                    geringere Vergütung von psychotherapeutischen Leistungen gesehen wird. Zusammengefasst zählt damit
                    das Abitur gegenwärtig zu Psychotherapie Studium Voraussetzungen. Dem Umstand wird jedoch Rechnung
                    getragen, indem der Bachelorabschluss als Voraussetzung für das Studium Psychotherapie auch
                    polyvalent, das heißt ohne einschlägigen psychotherapeutischen Hintergrund erfolgen kann, womit
                    spätere Wechsel an eine universitäre oder gleichstelle hochschulische Einrichtung möglich sind. Ob
                    ausländische Ausschlüsse aus der benachbarten EU auch anerkannt werden, kann bisher nicht abgesehen
                    werden, ist aber durch zu beantragende Äquivalenzprüfungen bei den Landesprüfungsämtern denkbar.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Psychotherapie Studium Nc",
            text: (
                <>
                    Für den Psychotherapie Studium Nc gibt es gegenwärtig noch wenig Erfahrungswerte. Es kann jedoch mit
                    großer Sicherheit davon ausgegangen, dass ähnlich gute Noten, wie bisher für das Psychologiestudium
                    ebenfalls notwendig, gefordert sind. Die Durchschnittsnote im Abitur sollte daher wohl zwischen 1.3
                    und 1.6 ausfallen. Durch die zentrale Vergabe des Studienplatzes kann es jedoch auch Unterschiede
                    zwischen verschiedenen Universitäten geben, die das Studium Psychotherapie anbieten. Neben der
                    bekannten Möglichkeit Wartesemester zu sammeln, bieten manche Universitäten aber auch andere
                    Aufbesserungsmöglichkeiten, wie beispielsweise durch den Besuch einschlägiger Fächer im Rahmen des
                    Abiturkurses oder auch durch berufliche Vorbildungen oder ehrenamtliches Engagement, um damit einen
                    der wenigen begehrten Studienplätze im Psychotherapiestudium zu erhalten.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Psychotherapie Studium Weiterbildung",
            text: (
                <>
                    Die Psychotherapie Studium Weiterbildung im Anschluss an die Approbationsprüfung kann an privaten
                    oder auch universitären von der jeweiligen Landespsychotherapeutenkammer zugelassenen
                    Weiterbildungsstätten erfolgen und dauert insgesamt fünf Jahre. Davon sind mindestens zwei Jahre im
                    stationären und mindestens zwei Jahre im ambulanten Kontext zu erbringen. Der Aufbau der{" "}
                    <Link href={"/fachpsychotherapie-weiterbildung"}>fachpsychotherapeutischen Weiterbildung</Link>{" "}
                    orientiert sich dabei an der bisherigen{" "}
                    <Link href={"/psychotherapieausbildung"}>Psychotherapieausbildung</Link>. In der Regel erlernen die
                    Psychotherapeut:innen in Weiterbildung mindestens ein Richtlinienverfahren, dass Sie nach erfolgter
                    Weiterbildung in eigener Praxis mit kassenärztlich versicherten Patient:innen eigenständig anwenden
                    können.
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
