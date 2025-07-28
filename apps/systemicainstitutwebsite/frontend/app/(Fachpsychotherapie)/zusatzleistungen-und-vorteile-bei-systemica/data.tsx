import Image from "next/image";
import Link from "next/link";

import NavLink from "@components/custom/NavLink";
import { HomeSectionType } from "@interfaces/index";

import systemicaTrio2BorderedImg from "@/public/images/people/systemica-trio-2-bordered.png";
import kanbanImg from "@/public/images/photos/kanban.png";
import psychofyImg from "@/public/images/photos/psychofy.png";
import scaleHeadWoodImg from "@/public/images/photos/scale-head-wood.png";
import digitalAppImg from "@/public/images/photos/digital-app.png";
import systemicaSackImg from "@/public/images/photos/systemica-sack.png";

export const heroSection: HomeSectionType = {
    title: "Zusatzleistungen und Vorteile bei Systemica",
    text: "Systemica bietet zahlreiche psychotherapeutisch relevante Zusatzqualifikationen, Bonis und Extras.",
    image: systemicaTrio2BorderedImg,
    bgColor: "bg-[#F8F9FA]",
};

export const alternateGridSection = [
    {
        text: [
            <>
                Unsere <span className="dark">Blockwoche</span> vereinfacht jungen Psychotherapeut:innen den{" "}
                <span className="dark">Start in die ambulante oder stationäre Weiterbildung</span>. Wir üben
                Beziehungsaufbau und Gesprächskompetenzen und geben erste Ideen wie schwierigem psychischem Erleben und
                Verhalten therapeutisch begegnet werden kann.
            </>,
            <>
                <NavLink href="/veranstaltungen" text="Als externe Psychotherapeut:in buchen" inline target="_self" />
            </>,
        ],
        media: <Image src={kanbanImg} alt="Kanban" />,
    },
    {
        text: [
            <>
                Zusammen mit{" "}
                <Link href={"https://psychofy.de"} target="_blank">
                    psychofy®
                </Link>{" "}
                bietet wir unseren Psychotherapeut:innen ein allgemein-integratives Rahmenprogramm (AIR).
            </>,
            <>
                Das AIR fokussiert eklektisch ausgewählte, neuere und bewährte psychotherapeutische und
                interdisziplinäre Themen und dient Ihrer <span className="dark">integrativen Weiterqualifizierung</span>
                .
            </>,
            <>
                <NavLink href="#" text="Wird demnächst veröffentlicht" inline target="_blank" />
            </>,
        ],
        media: <Image src={psychofyImg} alt="psychofy" />,
    },
    {
        text: [
            <>
                Systemica steht für einen <span className="dark">schulenübergreifenden integrativen Fokus</span>.
            </>,
            <>
                Wir berücksichtigen andere therapeutische Verfahren und stellen diese utilisierend in den systemischen
                Kontext. Selbstverständlich werden alle systemischen Strömungen und Richtungen in Praxis und Lehre
                berücksichtigt. Neue Forschungsansätze systemischen Denkens und Handelns integrieren wir laufend.
            </>,
        ],
        className: "lg:-mt-32 xl:-mt-64",
        media: <Image src={scaleHeadWoodImg} alt="scale wood head" />,
        mediaWidth: "md:max-w-[60%] lg:max-w-[70%] md:-ml-24",
    },
    {
        text: [
            <>
                Wir lieben <span className="dark">digitale Prozesse</span>. Sie sind umweltfreundlich und sparen viel
                Zeit. Deswegen haben wir <span className="dark">SysApp</span> entwickelt.
            </>,
            <>
                Unsere onlinebasierte Plattform bietet Ihnen die Möglichkeit alle von Ihnen absolvierten
                Weiterbildungsleistungen digital zu dokumentieren dokumentieren und Zielfortschritte zu visualisieren.
                Mit Sysapp wird jede Doku zum Kinderspiel.
            </>,
        ],
        className: "xl:-mt-16",
        media: <Image src={digitalAppImg} alt="digital app mockup" />,
    },
    {
        text: [
            <>Auch Psychotherapeut:innen brauchen technisches Arbeitsgerät.</>,
            <>
                Mit Ihrem Einstieg erhalten Sie einen Laptop und Zugriff auf unsere umfangreiche und{" "}
                <span className="dark">aktuelle psychotherapeutische Fachbibliothek</span>.
            </>,
        ],
        className: "md:mt-16",
        textClasses: "md:-mt-24",
        media: <Image src={psychofyImg} alt="psychofy" />,
    },
    {
        text: [
            <>
                Wir bieten Ihnen eine <span className="dark">breite Qualifizierung</span> mit zahlreichen kassenärztlich
                relevanten Zusatzqualifikationen. Übende und suggestive Verfahren, Hypnose, Gruppenpsychotherapie und
                EMDR gehören dabei zum Grundprogramm. Zusätzliche Schwerpunkte können Sie durch ergänzende Curricula
                selbst setzen.
            </>,
            <>
                Im Team Systemica genießen Sie betriebliche Vorzüge. Wir setzen nicht nur auf{" "}
                <span className="dark">rückenschonende und -freundliche Arbeitsmittel und Möbel</span>. Wir investieren
                auch in Ihre Gesundheit. So eröffnen wir Ihnen neben der Möglichkeit zur{" "}
                <span className="dark">betrieblichen Altersvorsorge</span> die Möglichkeit einer zusätzlichen{" "}
                <span className="dark">betrieblichen Kranken- und Berufsunfähigkeitsversicherung</span>.
            </>,
        ],
        textClasses: "md:mt-10 md:gap-16",
        media: <Image src={systemicaSackImg} alt="Systemica sack" className="md:-mt-[20rem]" />,
        mediaWidth: "md:max-w-[50%] lg:max-w-[55%] md:-mr-[40rem]",
    },
];
