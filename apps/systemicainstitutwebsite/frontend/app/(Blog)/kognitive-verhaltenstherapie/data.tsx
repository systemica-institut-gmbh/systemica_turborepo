import Link from "next/link";

import blackKidCoverImg from "@/public/images/people/black-kid-cover.png";
import kognitiveVerhaltenstherapieImg from "@/public/images/blogs/kognitive-verhaltenstherapie.jpg";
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
    date: new Date("2023-05-01"),
    title: "Kognitive Verhaltenstherapie",
    subTitle: "Kognitive Verhaltenstherapie",
    previewText: "Kognitive Verhaltenstherapie (KVT) ist eine Erweiterung der verhaltensorientierten Sichtweise...",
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
    mainImageCaption: "Kognitive Verhaltenstherapie.",
    mainSection: {
        image: kognitiveVerhaltenstherapieImg,
        title: "Kognitive Verhaltenstherapie Definition",
        text: (
            <>
                Kognitive Verhaltenstherapie (KVT) ist eine Erweiterung der verhaltensorientierten Sichtweise, die sich
                aus der Kognitiven Wende in den 1960er Jahren entwickelt hat. Im Zentrum der KVT stehen dabei sogenannte
                Kognitionen, also Gedanken, Einstellungen, Grundannahmen und Bewertungen, die als zentral für das
                Entstehen von Gefühlen, Verhalten und Körperreaktionen angesehen werden. Therapeutische Aufgabe ist es
                dabei Kognitionen bewusst und transparent zu machen und diese hinsichtlich Ihrer Angemessenheit zu
                überprüfen. Dazu werden die patienteneigenen Ideen beispielsweise an der Realität getestet oder die
                Funktionalität erfragt. Das Ziel ist dabei dysfunktionale und maladaptive Denkmuster zu verändern und zu
                korrigieren. Die KVT folgt dabei dem Grundsatz, dass es nicht die Dinge sind, die uns ängstigen, sondern
                die Vorstellung von den Dingen. Zu den berühmtesten Vertretern der KVT gehören neben Aaron Beck, Albert
                Ellis und Donald Meichenbaum. Heutzutage wird jedoch selten zwischen{" "}
                <Link href={"/verhaltenstherapie"}>Verhaltenstherapie</Link> und Kognitiver Verhaltenstherapie
                unterschieden, da moderne Verhaltenstherapeut:innen sowohl behavioral als auch kognitiv arbeiten.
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
            title: "Kognitive Verhaltenstherapie selbst anwenden",
            text: (
                <>
                    Sie möchten Kognitive Verhaltenstherapie selbst anwenden? Hierzu leiten Sie typischerweise
                    ausgebildete und geschulte Verhaltenstherapeut:innen an. Der Großteil der Therapiearbeit findet
                    nämlich außerhalb der psychotherapeutischen Sitzungen statt, wenn man sich verdeutlicht, dass
                    Therapiesitzungen in der Regel nur einmal wöchentlich stattfinden. Therapeut:innen leiten Sie daher
                    beispielsweise in der Spaltentechnik an. Die Spaltentechnik dient der Veränderung sogenannter
                    dysfunktionaler automatischer Gedanken, die spontan einschießen und auf tief verankerte
                    Grundannahmen zurückgehen. So könnten sich beispielsweise Menschen denken, dass Sie wertlos sind.
                    Wird dann in einer Situation etwas getriggert, bspw. durch eine Rückweisung oder Beleidigung,
                    schießt ein automatischer Gedanke ein, bspw. „Ich kann das nicht.“. Auf deren Basis entstehen
                    nachfolgende negative emotionale Reaktionen oder auch Körpergefühle. Die Spaltentechnik soll diesen
                    Vorgang transparent machen, indem Patient:innen die auslösende Situation, die damit verbundene
                    Qualität und Stärke der emotionalen Reaktion, den dazugehörigen automatischen Gedanken, eine
                    Umbewertung durch einen realistischeren Gedanken und die daraus resultierende emotionale Reaktion
                    notieren.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Kognitive Verhaltenstherapie Übungen",
            text: (
                <>
                    Kognitive Verhaltenstherapie Übungen dienen der bewussten Wahrnehmung und Veränderung kognitiver
                    Prozesse. Zum Einstieg und zur Verdeutlichung der Wirkung von gedanklichen Vorstellungen, bieten
                    Therapeut:innen häufig die sogenannte Zitronenübung an. Dabei werden Patient:innen gebeten sich eine
                    Zitrone vorzustellen und wie Sie diese in den Mund nehmen und verzehren. Viele Patient:innen
                    berichten dabei bereits davon, dass mit der Vorstellung auch der Speichelfluss zunimmt. Andere
                    Kognitive Verhaltenstherapie Übungen umfassen beispielsweise den Gedankenstopp. Dieser eignet sich
                    insbesondere für überaus grübelnde Patient:innen. Betroffene sollen dabei auf ein Stoppsignal,
                    beispielsweise das in die Hände klatschen oder durch lautes Stopp rufen, den Grübelprozess beenden.
                    Die Technik ist dabei in der Regel sehr hilfreich. Bei Zwängen und Zwangsgedanken ist sie jedoch
                    kontraindiziert. Andere kognitive Verfahren betreffen neben dem Abbau von unerwünschtem Verhalten
                    auch den Aufbau von neuem und gewünschtem Verhalten. So wird beispielsweise beim Wunsch nach weniger
                    Zigarettenkonsum und vorhandenen und unangenehm erlebten Entzugssymptomen, etwas angenehmes, wie
                    beispielsweise ein romantischer Kuss vorgestellt. Dadurch sollen die eigentlich negativen
                    Konsequenzen durch positive Erfahrungen modifiziert werden.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Kognitive Verhaltenstherapie lernen",
            text: (
                <>
                    Sie möchten Kognitive Verhaltenstherapie lernen und selbst mit Patient:innen? Die Verhaltenstherapie
                    ist ein sogenanntes psychotherapeutisches Richtlinienverfahren und damit für die Aus- und
                    Weiterbildung für Psychotherapeut:innen zugelassen. Darüber hinaus weisen viele heilpraktische
                    Schulen eine verhaltenstherapeutische Orientierung auf. Um später auch mit gesetzlich
                    krankenversicherten Patient:innen zu arbeiten, ist jedoch ein psychologisches oder medizinisches
                    Studium mit postgraduierter Aus- oder Weiterbildung notwendig. Zugelassene Anbieter finden Sie dabei
                    über die föderal strukturierten Landesprüfungsämter oder auch die Landespsychotherapeuten- und
                    Landesärztekammern. Falls Sie kognitive Verhaltenstherapie lernen und gleichzeitig ein anderes
                    Verfahren zusätzlich erwerben möchten, bieten sich auch sogenannte verklammerte Ausbildungen an. Das{" "}
                    <Link href={"/"}>Systemica Institut</Link> bietet beispielsweise die verklammerte Ausbildung zur
                    Psychotherapeut:in mit systemisch-behavioralen Fokus an.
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
