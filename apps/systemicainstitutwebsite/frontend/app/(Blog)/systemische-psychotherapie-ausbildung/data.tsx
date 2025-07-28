import Link from "next/link";

import blackKidCoverImg from "@/public/images/people/black-kid-cover.png";
import systemischePsychotherapieAusbildungImg from "@/public/images/blogs/systemische-psychotherapie-ausbildung.jpg";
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
    date: new Date("2024-12-07"),
    title: "Systemische Psychotherapie Ausbildung",
    subTitle: "Systemische Psychotherapie Ausbildung",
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
    mainImageCaption: "Systemische Psychotherapie Ausbildung.",
    mainSection: {
        image: systemischePsychotherapieAusbildungImg,
        title: "Systemische Psychotherapie Ausbildung für Erwachsene, Kinder und Jugendliche in Ulm, Stuttgart oder Karlsruhe",
        text: (
            <>
                Mit der Anerkennung der <Link href={"/systemische-therapie"}>Systemischen Therapie</Link> als weiteres
                Richtlinienverfahren durch den Gemeinsamen Bundesausschuss wurden Ende 2019 die ersten systemisch
                fundierten Psychotherapieausbildungen möglich. Die systemische Psychotherapie Ausbildung orientiert sich
                dabei regulär am Psychotherapeutengesetz (PsychThG) das Inhaltsbestandteile von 4.200h in der{" "}
                <Link href={"/ausbildung-zum-psychotherapeuten"}>Ausbildung zur Psychotherapeut:in</Link> vorsieht. So
                ist neben einer klinisch-praktischen Zeit in psychiatrischen oder psychosomatischen Kliniken oder
                psychotherapeutischen Praxen, sogenannte Praktische Tätigkeit, auch eine ambulante Zeit, in der eigene
                Fallbehandlungen unter Supervision durchgeführt werden, sogenannte Praktische Ausbildung, verpflichtend.
                Zusätzlich erfolgt die Theoretische Ausbildung sowie die Selbsterfahrung im gewählten vertieften
                psychotherapeutischen Verfahren der systemischen Psychotherapie. Zusätzlich ist während der systemischen
                Psychotherapie Ausbildung ein Wahlpflichtbereich vorgesehen, die sogenannte Freie Spitze, in deren
                Rahmen beispielsweise Fallkolloquien, eigene Literaturarbeit, Intervisionen oder auch Vorbereitungen und
                Dokumentationen von psychotherapeutischen Sitzungen anerkannt werden können.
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
            title: "Vorteile einer systemischen Psychotherapie Ausbildung bei Systemica in Ulm, Stuttgart oder Karlsruhe",
            text: (
                <>
                    Systemica ist ein innovatives nach § 6 PsychThG staatlich anerkanntes Aus-, Fort- und
                    Weiterbildungsinstitut für die systemische Psychotherapie Ausbildung an den Standorten Ulm,
                    Stuttgart und Karlsruhe. Wir leben einen systemisch-integrativem Fokus und stellen dazu
                    schulenübergreifend Ansätze anderer therapeutischer Grundorientierungen utilisierend in den
                    systemischen Kontext. Wir legen auf die fachliche und persönliche Entwicklung unserer
                    Teilnehmer:innen größten Wert. Dazu sind unsere Seminare praxisnah, erfahrungsorientiert und mit
                    starkem theoretischem und evidenzbasiertem Hintergrund aufgebaut. Neben einer starken
                    Lösungsorientierung werden alle systemischen Strömungen und Richtungen berücksichtigt und auf die
                    Förderung einer systemischen Haltung besonderer Wert gelegt. Für eine systemische Psychotherapie
                    Ausbildung bei Systemica sprechen die folgenden Punkte:
                    <ul className="my-5 list-disc pl-10">
                        <li>Überdurchschnittliche Vergütung der Praktischen Ausbildung</li>
                        <li>Transparentes und vollständiges Kostenpaket</li>
                        <li>Möglichkeit zur Ableistung der Praktischen Ausbildung in wohnortnahen Lehrpraxen</li>
                        <li>Kleine und fest organisierte Ausbildungsgruppen in Theorie und Selbsterfahrung</li>
                        <li>Großes Angebot an Kooperationspartnern für die Praktische Tätigkeit</li>
                        <li>
                            Zahlreiche Zusatzqualifikationen und Möglichkeiten zur weiterführenden Professionalisierung
                        </li>
                        <li>Optimale Rahmenbedingungen und ein PiA-freundliches Umfeld</li>
                        <li>Jährliches Weiterbildungsbudget für den Erwerb von Therapiematerial und Therapiebüchern</li>
                        <li>Aktuelle und umfangreiche psychotherapeutische Fachbibliothek</li>
                        <li>
                            Möglichkeit zu eigener Forschungstätigkeit oder Mitarbeit in bestehenden Forschungsprojekten
                        </li>
                        <li>
                            Unterstützung durch Systemica bei Niederlassungswunsch nach erfolgter systemischer
                            Psychotherapie Ausbildung
                        </li>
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
    previewText: "Mit der Anerkennung der Systemischen Therapie als weiteres Richtlinienverfahren durch den...",
};
