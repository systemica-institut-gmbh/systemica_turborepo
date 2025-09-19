import Link from "next/link";

import blackKidCoverImg from "@/public/images/people/black-kid-cover.png";
import psychologischePsychotherapieAusbildungImg from "@/public/images/blogs/psychologische-psychotherapie-ausbildung.jpg";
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
    date: new Date("2023-09-18"),
    title: "Psychologische Psychotherapie Ausbildung",
    subTitle: "Psychologische Psychotherapie Ausbildung",
    previewText: "Das Psychotherapeutengesetz (PsychThG) regelt die sogenannte postgraduale Psychologische...",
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
    mainImageCaption: "Psychologische Psychotherapie Ausbildung.",
    mainSection: {
        image: psychologischePsychotherapieAusbildungImg,
        title: "Aufbau der Psychologische Psychotherapie Ausbildung",
        text: (
            <>
                Das Psychotherapeutengesetz (PsychThG) regelt die sogenannte postgraduale Psychologische Psychotherapie
                Ausbildung, die Absolvent:innen eines Psychologie- oder Pädagogikstudiums offensteht. Die{" "}
                <Link href={"/psychotherapieausbildung"}>
                    Ausbildung zur Psychotherapeut:in [Psychotherapieausbildung]
                </Link>{" "}
                ist dabei staatlich geregelt und umfasst mindestens 4.200h Stunden, die sich auf praktische und
                theoretische Anteile im stationären und ambulanten Kontext aufteilen. Nach erfolgter Ausbildung dürfen
                die Absolvent:innen die gesetzlich geschützte Berufsbezeichnung Psychotherapeut:in verwenden und können
                sich kassenärztlich niederlassen. Die früher auch als nicht-ärztlichen Psychotherapeut:innen
                bezeichneten Therapeut:innen sind damit facharztäquivalent. Während Pädagog:innen nur die Ausbildung zur
                Kinder- und Jugendlichenpsychotherapeut:in (KJP) offensteht, können sich Psychologieabsolvent:innen
                sowohl für die Arbeit mit Kindern und Jugendlichen entscheiden, als auch die Psychologische
                Psychotherapie Ausbildung für Erwachsene, also die Qualifikation als Psychologische Psychotherapeut:in
                (PP) erwerben.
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
            title: "Die Psychologische Psychotherapie Ausbildung für Kinder und Jugendliche",
            text: (
                <>
                    Die Psychologische Psychotherapie Ausbildung für Kinder und Jugendliche bereitet auf die Behandlung
                    psychischer Erkrankungen bei Patient:innen bis einschließlich des 21. Lebensjahres vor. Im
                    Vordergrund der therapeutischen Ausbildung werden daher Verhaltens- und emotionale Störungskonzepte
                    mit Beginn in Kindheit und Jugend gelehrt, sowie auf Entwicklungsstörungen der
                    Intelligenzminderungen eingegangen. Im Rahmen der praktischen Einsätze arbeiten Kinder- und
                    Jugendlichentherapeut:innen in Ausbildung in kinder- und jugendpsychiatrischen Einrichtungen. Häufig
                    trifft man Psychotherapeut:innen für Kinder und Jugendliche jedoch auch in psychotherapienahen
                    Berufen, wie beispielsweise der Ehe-, Familien- und Lebensberatung, in Kinderheimen,
                    heilpädagogischen Einrichtungen oder in der Jugendhilfe. Die Ausbildung zur Kinder- und
                    Jugendlichentherapeut:in ist dabei gegenwärtig nur in den Verfahren{" "}
                    <Link href={"/tiefenpsychologisch"}>Tiefenpsychologische Therapie</Link>,{" "}
                    <Link href={"/analytische-psychotherapie"}>analytische Psychotherapie</Link> und{" "}
                    <Link href={"/verhaltenstherapie"}>Verhaltenstherapie</Link> möglich, da die{" "}
                    <Link href={"/systemische-therapie"}>Systemische Therapie</Link> für Kinder und Jugendliche zwar
                    wissenschaftlich anerkannt, aber noch nicht sozialrechtlich durch den Gemeinsamen Bundesausschuss
                    (GBA) anerkannt ist.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Die Psychologische Psychotherapie Ausbildung für Erwachsene",
            text: (
                <>
                    Die Psychologische Psychotherapie Ausbildung für Erwachsene bereitet auf die Behandlung psychischer
                    Erkrankungen bei Patient:innen jedweden Alters vor. Somit müssen Erwachsenenpsychotherapeut:innen
                    berufsrechtlich auch praktische Erfahrungen und Kenntnisse in der psychotherapeutischen Behandlung
                    von Kindern und Jugendlichen erwerben. Neben der Vermittlung von theoretischen und praktischen
                    Kenntnissen zu psychotischen, affektiven und ängstlichen Erkrankungen stehen dabei
                    Interaktionsstörungen oder auch somatische Störungen im Vordergrund. Im Rahmen der praktischen
                    Einsätze arbeiten Psychologische Psychotherapeut:innen in Ausbildung (PiA) vor allem in
                    psychosomatischen oder psychiatrischen Kliniken oder somatischen Krankenhäusern mit angeschlossener
                    Psychotherapiestation. Nach abgeschlossener Ausbildung möchten sich die meisten
                    Psychotherapeut:innen für Erwachsene kassenärztlich in eigener Praxis niederlassen. Die Ausbildung
                    Psychologischen Psychotherapeut:in ist in allen wissenschaftlich und sozialrechtlich anerkannten
                    Richtlinienverfahren, also in der{" "}
                    <Link href={"/tiefenpsychologisch-fundierte-psychotherapie"}>
                        Tiefenpsychologisch fundierten Therapie
                    </Link>
                    , der <Link href={"/analytische-psychotherapie"}>analytische Psychotherapie</Link>, der{" "}
                    <Link href={"/verhaltenstherapie"}>Verhaltenstherapie</Link> und der{" "}
                    <Link href={"/systemische-therapie"}>Systemische Therapie</Link> möglich.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Die Psychologische Psychotherapie Ausbildung bei Systemica",
            text: (
                <>
                    Systemica als Institut für die Psychologische Psychotherapie Ausbildung steht für einen
                    systemisch-integrativen Ansatz, der auch andere therapeutische Schulen und Grundorientierungen
                    berücksichtigt. Um Sie bestmöglich fachlich und persönlich weiterzuentwickeln, ist unser Curriculum
                    praxisorientiert, erfahrungsbasiert und wissenschaftlich aktuell strukturiert. Bei Systemica bieten
                    wir Ihnen die folgenden Aspekte:
                    <ul className="my-5 list-disc pl-10">
                        <li>überdurchschnittliche Vergütung der ambulanten Praxisstunden</li>
                        <li>vollständig transparente und faire Kosten</li>
                        <li>mögliche Ableistung der ambulanten Praxisstunden in Lehrpraxen an Ihrem Wohnort</li>
                        <li>kleine Stammgruppen für Theorie und Selbsterfahrung</li>
                        <li>großes Angebot an kooperierenden Kliniken</li>
                        <li>zahlreiche kassenärztlich relevante Zusatzqualifikationen</li>
                        <li>ein durchweg PiA-freundliches Umfeld und die Unterstützung, die sie brauchen</li>
                        <li>
                            jährliches Weiterbildungsbudget für therapeutische Materialien oder therapierelevante
                            Fachbücher
                        </li>
                        <li>aktuelle und reichhaltige Bibliothek und Testothek</li>
                        <li>Möglichkeit zu Teilnahme an Forschungsprojekten</li>
                    </ul>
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
