import Link from "next/link";

import blackKidCoverImg from "@/public/images/people/black-kid-cover.png";
import systemischeTherapieImg from "@/public/images/blogs/systemische-therapie.jpg";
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
    date: new Date("2023-07-09"),
    title: "Systemische Therapie",
    subTitle: "Systemische Therapie",
    previewText: "Systemische Therapie, alternativ auch Systemtherapie oder Systemische Psychotherapie...",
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
    mainImageCaption: "Systemische Therapie.",
    mainSection: {
        image: systemischeTherapieImg,
        title: "Systemische Therapie und Psychologie, Systemtherapie oder Systemische Psychotherapie",
        text: (
            <>
                Systemische Therapie, alternativ auch Systemtherapie oder Systemische Psychotherapie ist ein konsequent
                ressourcenorientiert- und lösungsorientiertes wissenschaftlich anerkanntes psychotherapeutisches
                Verfahren, das andere Sichtweisen auf Probleme und Wirklichkeitskonstruktionen ermöglicht und das Ziel
                hat Erlebens- und Handlungsspielräume von Klient:innen zu erweitern, zu dynamisieren und zu
                flexibilisieren. Besonderes Augenmerk liegt dabei auf der Interaktion und Kommunikation von
                Systemteilnehmer:innen. Seit 2020 können systemisch arbeitende Therapeut:innen mit gesetzlich
                krankenversicherten erwachsenen Patient:innen arbeiten und diese über die Krankenkasse abrechnen.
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
            title: "Was passiert in einer Systemischen Therapie?",
            text: (
                <>
                    Zu Beginn einer systemischen Therapie wird die Therapeut:in mit der Patient:in eine sogenannte
                    Ressourcen- und eine Systemanalyse durchführen. Dabei werden zwischenmenschliche und innere
                    Interaktions- und Kommunikationsmuster sowie Beziehungsstrukturen betrachtet. Im Vordergrund steht,
                    wie die betroffene Patient:in über sich selbst spricht und denkt und in welchem sozialen
                    Beziehungsgefüge sie eingebunden ist. Da die Systemtherapie psychische Probleme und
                    Herausforderungen niemals isoliert betrachtet werden typischerweise familiäre Bezüge über ein
                    Genogramm visualisiert. Auftragsklärung wird in der systemischen Psychotherapie ebenfalls sehr groß
                    geschrieben, sodass systemische Psychotherapeut:innen sehr viel Wert auf eine gemeinsam entwickelte
                    Problemdefinition und das zu bearbeitende Anliegen legen. Im Rahmen der therapeutischen Sitzungen
                    werden dann verschiedene <Link href={"/systemische-methoden"}>systemische Methoden</Link> angewandt,
                    die eine deutliche Besserung des problematischen psychischen Erlebens und Verhaltens ermöglichen.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Systemische Erklärungsmodelle psychischer Symptome",
            text: (
                <>
                    Psychische Störungen werden systemisch vor allem als Störungen des sozialen Systems, also von
                    problembehafteter zirkulärer Interaktion und Kommunikation betrachtet. Das heißt, dass sich
                    typischerweise um problematisches Erleben und Symptomatik herum ein sogenanntes
                    problemdeterminiertes System bildet, in dem der Fokus und alle Aufmerksamkeit nur noch auf einem
                    Problem liegt und nichts anderes auch nichts positives oder andere Ressourcen wahrgenommen werden
                    können. Das System sucht zudem für Erklärungen, die die Schuld häufig einer einzelnen Person, der
                    sogenannten Indexpatient:in geben. Therapeutische Ansätze zielen dabei darauf ab schwierige Muster
                    zu unterbrechen und zu beenden und die Funktionalität psychischer Symptome hervorzuheben. So wird in
                    systemischen Therapien die depressive Problematik einer Patient:in beispielsweise auch als Schutz,
                    der vor weiterer Überlastung schützt reframed und damit die positiven Aspekte schwierigen Erlebens
                    und Verhaltens hervorgehoben.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Menschenbild systemischer Therapeut:innen",
            text: (
                <>
                    Systemisch arbeitende Therapeut:innen begreifen Menschen als ein komplexes biopsychosoziales System,
                    das die eigene Wirklichkeit konstruiert und bestrebt ist für sich gute Lösungen zu finden. Das
                    Interaktions- und Kommunikationsverhalten muss immer im Kontext des sozialen Beziehungsgefüges
                    interpretiert werden. So kann beispielsweise ein Paarproblematik oder auch eine psychische
                    Symptomatik, wie eine depressive Verstimmung, nicht isoliert vom sozialen Netz betrachtet werden.
                    Systemiker:innen interessieren sich daher dafür, wie innerhalb von Familien oder Partnerschaften
                    miteiander kommuniziert wird oder welche immer wiederkehrende Muster und Streitthemen es gibt. Ziel
                    der Systemischen Therapie ist es dabei eine wechselseitig zufriedenstellende Lösung zu erzielen.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Unterschied der Systemischen Therapie zu anderen psychotherapeutischen Verfahren",
            text: (
                <>
                    Im Gegensatz zu anderen Verfahren begreift die Systemische Therapie psychische Symptome als
                    Lösungsversuche einer für den Menschen schwierigen Problematik. Die gängigen Krankheitskonzepte
                    werden dahingehend kritisiert, dass Sie rein symptomatisch orientierte Kriterienlisten sind, die
                    defizitäre Beschreibungen angeblich normalen Verhaltens beeinhalten und soziale und relationale
                    Bezüge nicht abbilden. Traditionell lehnen Systemiker:innen im Gegensatz zu anderen therapeutischen
                    Grundorientierungen und psychotherapeutischen Schulen den stigmatisierenden Krankheits- und
                    Störungsbegriff daher ab. Patient:innen werden daher in der Systemtherapie häufig auch als
                    Klient:innen referenziert und bezeichnet.
                </>
            ),
        },
        {
            type: "paragraph",
            title: "Systemische Therapie erlernen oder selbst in Anspruch nehmen",
            text: (
                <>
                    Bei Systemica können Sie in systemisch fundierter
                    <Link href={"/psychologische-psychotherapie"}>Psychologischer Psychotherapie</Link> für Erwachsene
                    und systemisch fundierter{" "}
                    <Link href={"/kinder-und-jugendlichenpsychotherapie"}>Kinder- und Jugendlichenpsychotherapie</Link>{" "}
                    aus- und weiterbilden lassen. Patient:innen bieten wir Behandlungen in Systemischer Therapie bezahlt
                    durch ihre Krankenkasse in unserer{" "}
                    <Link href={"/systemische-therapie-ulm"}>Institutsambulanz in Ulm</Link>,{" "}
                    <Link href={"/systemische-therapie-stuttgart"}>Stuttgart</Link> oder{" "}
                    <Link href={"/systemische-therapie-karlsruhe"}>Karlsruhe</Link> an.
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
