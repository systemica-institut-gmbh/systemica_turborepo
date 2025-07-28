import Link from "next/link";

import blackKidCoverImg from "@/public/images/people/black-kid-cover.png";
import psychotherapeutenImg from "@/public/images/blogs/psychotherapeuten.jpg";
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
    date: new Date("2024-06-28"),
    title: "Psychotherapeuten",
    subTitle: "Psychotherapeuten",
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
    mainImageCaption: "Psychotherapeuten.",
    mainSection: {
        image: psychotherapeutenImg,
        title: "Psychotherapeut werden",
        text: (
            <>
                Wenn Sie in Deutschland Psychotherapeut werden möchten, stehen Ihnen hierfür verschiedene Möglichkeiten
                für die Psychotherapeuten Ausbildung zur Verfügung. Die generelle Bedingung ist jedoch immer ein
                absolviertes Studium. Haben Sie ein pädagogisches oder psychologisches Studium vor dem 1. September 2020
                begonnen, können Sie eine Ausbildung zur Psychologischen Psychotherapeut:in (PP) oder auch zur Kinder-
                und Jugendlichenpsychotherapeut:in (KJP) absolvieren. Während die erstere Ausbildung für die Behandlung
                von Erwachsenen, Kindern und Jugendlichen qualifiziert und nur von Psycholog:innen absolviert werden
                kann, qualifiziert die KJP-Ausbildung für Kinder und Jugendliche und kann auch von Absolvent:innen der
                Pädagogik aufgenommen werden. Sollten Sie erst nach dem 1. September 2020 mit Ihrem Studiengang
                beginnen, können Sie das sogenannte <Link href={"/psychotherapie-studium"}>Psychotherapie Studium</Link>
                , also einen polyvalenten Bachelor in Psychologie mit nachfolgendem Master in klinischer Psychologie und
                Psychotherapie studieren. Danach steht Ihnen die fünfjährige Fachpsychotherapie Weiterbildung offen.
                Neben den genannten Absovlent:innen pädagogischer und psychologischer Studiengänge können auch
                Humanmediziner nach erfolgtem Studiengang eine einschlägige Facharzt Weiterbildung machen um
                Psychotherapeut:in zu werden. Insofern Sie über kein Studium verfügen, können Sie leider kein
                Psychotherapeut werden, da Sie die Psychotherapeuten Ausbildung nicht aufnehmen dürfen. Sie können
                jedoch mit der Bestallung als Heilpraktiker:in für Psychotherapie psychotherapeutisch arbeiten. Dazu
                müssen Sie mindestens 25 Jahre alt sein und über einen Hauptschulabschluss verfügen, sowie eine Prüfung
                beim örtlichen Gesundheitsamt absolvieren.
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
            title: "Psychotherapeuten Ausbildung",
            text: (
                <>
                    Um die postgraduale Psychotherapeuten Ausbildung zu absolvieren, bedarf es wie gesagt eines
                    einschlägigen Studiums der Psychologie oder Pädagogik. Die{" "}
                    <Link href={"/ausbildung-zum-psychotherapeuten"}>Ausbildung zur Psychotherapeut:in</Link> ist dabei
                    häufig bei privaten oder universitären und gemäß Psychotherapeutengesetz zugelassenen
                    Ausbildungsstätten abzuleisten und privat zu finanzieren. Die Psychotherapieausbildung umfasst dabei
                    mindestens 4.200 Unterrichtseinheiten, die sich auf die folgenden Bereiche aufteilen.
                    <br />
                    Inhalte der Psychotherapeuten Ausbildung:
                    <ul className="my-5 list-disc pl-5 md:pl-10">
                        <li>Praktische Tätigkeit I und II im Umfang von 1.800h</li>
                        <li>Theoretische Ausbildung im Umfang von 600h</li>
                        <li>Selbsterfahrung im Umfang von 120h</li>
                        <li>Praktische Ausbildung unter Supervision im Umfang von 600h und 150h</li>
                        <li>Freie Spitze als Wahlpflichtbereich im Umfang von 930h</li>
                    </ul>
                    Zu Beginn Ihrer Ausbildung als Psychotherapeut:in entscheiden Sie sich zudem für ein zu vertiefendes
                    psychotherapeutisches Verfahren, mit dem Sie später auch mit Patient:innen arbeiten möchten. Zur
                    Auswahl stehen die sogenannten Richtlinienverfahren, also die{" "}
                    <Link href={"/systemische-therapie"}>Systemische Therapie</Link>, die{" "}
                    <Link href={"/verhaltenstherapie"}>Verhaltenstherapie</Link>, die{" "}
                    <Link href={"/tiefenpsychologisch-fundierte-psychotherapie"}>
                        Tiefenpsychologisch fundierte Therapie
                    </Link>{" "}
                    und die <Link href={"/analytische-psychotherapie"}>analytische Psychotherapie</Link>. Obwohl die
                    Verfahren im Rahmen einer psychotherapeutischen Behandlung nicht gemischt oder kombiniert werden
                    dürfen, können Sie sich parallel in mehreren Verfahren ausbilden und qualifizieren lassen.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Psychotherapeuten Gehalt",
            text: (
                <>
                    Die Psychotherapeuten Ausbildung ist häufig in aller Munde, da diese während dieser wenig bis kein
                    Gehalt erhalten und diese häufig auch selbst finanzieren müssen. Das ändert sich dann zum Glück mit
                    Ende der Psychotherapeuten Ausbildung, wobei auch nach Niederlassung psychotherapeutische
                    Kollegen:innen im Fachgruppendurchschnitt nach wie vor am Wenigsten verdienen. Letztlich lässt sich
                    damit aber wohl trotzdem feststellen: Psychotherapeut werden Sie nicht wegen des späteren
                    Verdienstes.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Psychotherapeut Voraussetzungen",
            text: (
                <>
                    Um als Psychotherapeut:in effektiv in der Patient:innenarbeit zu sein, bedarf es häufig vieler
                    zwischenmenschlicher Fähigkeiten. So sollten Sie neben überzeugenden und schlüssigen Erklärungen für
                    psychische Phänomene und Symptome auch über ein großes und flexibles Technikrepertoire verfügen.
                    Ebenso sollten Sie wertfreie Offenheit und Empathie im Umgang mit Patient:innen und Klient:innen
                    zeigen. Auch das Tolerieren von temporärer Unwissenheit sowie die Fähigkeit Therapien zu beenden
                    sollten gute Psychotherapeut:innen beherrschen. Es ist ebenso wichtig andere mobilisieren und
                    motivieren zu können und Patient:innen zu spiegeln. Das heißt Ihnen über Gestik und Mimik die
                    Möglichkeit zu geben eine nachhaltige und stabile Therapeut-Patient-Beziehung aufzubauen. Für
                    psychodynamisch arbeitende Therapeut:innen ist auch die Reflexion eigener
                    Gegenübertragungsreaktionen und das Bereitstellen passender Übertragungsfunktionen von großer
                    Bedeutung. Ohne diese Fähigkeiten können Sie vermutlich schwer Psychotherapeut werden, da der
                    Arbeitsinhalt nur von zwischenmenschlicher Interaktion geprägt ist. Um die
                    <Link href={"/psychotherapieausbildung"}>Psychotherapieausbildung</Link> aufzunehmen, werden daher
                    in der Regel auch Vorstellungsgespräche durchgeführt.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Psychotherapeuten in der Nähe",
            text: (
                <>
                    Um Psychotherapeuten in der Nähe zu finden, können Sie sich auf mehrere Suchportale verlassen. So
                    bietet einerseits die Deutsche Psychotherapeuten Vereinigung (DPtV) als auch die
                    Landenspychotherapeutenkammern sowie die Kassenärztlichen Vereinigungen Suchdienste an. Nach
                    erfolgter Kontaktaufnahme erfolgen typischerweise probatorische Sitzungen bei denen Sie die Passung
                    mit Ihrer Psychotherapeut:in überprüfen können. Bei wechselseitig positiv beschiedener Zustimmung
                    kann dann eine Psychotherapie bei Ihrer Krankenkasse beantragt werden, damit die Kosten übernommen
                    werden können. Psychotherapeuten werden Sie über die Länge einer möglichen Therapie aufklären.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Sie möchten Psychotherapeut werden?",
            text: (
                <>
                    Am <Link href={"/"}>Systemica Institut</Link> können Sie sowohl die Psychotherapeuten Ausbildung
                    nach erfolgtem Psychologiestudium als auch nach die{" "}
                    <Link href={"/weiterbildung-psychotherapie"}>Psychotherapie Weiterbildung</Link> nach erfolgtem{" "}
                    <Link href={"/psychotherapie-studium"}>Psychotherapiestudium</Link> absolvieren und Psychotherapeut
                    werden.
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
    previewText: "Wenn Sie in Deutschland Psychotherapeut werden möchten, stehen Ihnen...",
};
