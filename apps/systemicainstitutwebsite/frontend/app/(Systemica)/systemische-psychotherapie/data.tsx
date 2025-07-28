import { HomeSectionType } from "@interfaces/index";

import systemicaTrioImg from "@/public/images/people/systemica-trio.png";
import robotAidImg from "@/public/images/photos/robot-aid.png";
import duoRobotDiceImg from "@/public/images/photos/duo-robot-dice-discussion.png";
import trioPuppetsImg from "@/public/images/photos/trio-puppets.png";
import mirrorLadyImg from "@/public/images/photos/mirror-lady.png";
import metalBallCircleImg from "@/public/images/photos/metal-ball-circle.png";
import metalBallEnergyImg from "@/public/images/photos/metal-ball-energy.png";

export const alternatingGridSection = [
    {
        title: "Systemische Psychotherapie",
        text: "Weil Patient:innen ihre eigenen Expert:innen sind.",
        image: mirrorLadyImg,
    },
    {
        title: "Systemische Psychotherapie Störungsverständnis",
        text: "Der Systemischen Psychotherapie liegt die Kernannahme zugrunde, dass psychische Erkrankungen systembedingt als Folge problembehafteter zirkulärer Interaktion und Kommunikation im sozialen Beziehungsgefüge entstehen. Im Gegensatz zum traditionellen Verständnis von Krankheit und Diagnose als Defizit, sehen systemisch arbeitende Psychotherapeut:innen Symptome in einem bereiteren Kontext Lösungs- und Bewältigungsversuch. So kann depressives Erleben und Verhalten beispielsweise als Schutz vor weiterer Herausforderung dienen und systemstabilisierend wirken, damit aber auch hochfunktional sein.",
        image: metalBallCircleImg,
    },
    {
        title: "Systemische Psychotherapie Definition und Ziele",
        text: "Systemisch arbeitende Therapeut:innen sehen sich selbst nicht als unabhängige Beobachter:in des Klient:innensystems, sondern als prozessuale Begleiter:innen, die bereits über Fragen intervenieren und alternative Konstruktionen anbieten. Sie handeln gegenüber Systemmitglieder:innen oder gewählten Problem- und Lösungskonstruktionen neutral und autonom. Rigide und stigmatisierende Krankheitsbegriffe werden abgelehnt, verflüssigt und kontextualisiert. Klient:innen wird Selbstexpertenwissen und das Streben für sich selbst eine gute Lösung zu finden, zugesprochen. Durch den Einbezug relevanter Bezugspersonen können Systeme zur positiven Veränderung angeregt werden.",
        image: metalBallEnergyImg,
    },
];

export const homeShadedSection: HomeSectionType[] = [
    {
        title: "Approbationsausbildung",
        text: "Systemisch-integrative Ausbildung in Psychologischer Psychotherapie oder Kinder- und Jugendlichentherapie.",
        links: [
            {
                text: "Approbationsausbildung",
                href: "/approbationsausbildung",
            },
            {
                text: "Bewerbung",
                href: "/bewerbung",
            },
        ],
        image: systemicaTrioImg,
        bgColor: "bg-[#F8F9Fa]",
    },
    {
        title: "Fachpsychotherapeutische Weiterbildung",
        text: "Systemisch-integrative Weiterbildungen und Curricula.",
        links: [
            {
                text: "Fachpsychotherapeutische Weiterbildung",
                href: "/fachpsychotherapeutische-weiterbildung",
            },
            {
                text: "Bewerbung",
                href: "/bewerbung-fachpsychotherapeutin",
            },
        ],
        image: robotAidImg,
        bgColor: "bg-[#F8F9Fa]",
    },
    {
        title: "Psychotherapieausbildung Psychologische Psychotherapie",
        text: "Systemisch-integrative Ausbildung in Psychologischer Psychotherapie, um mit Erwachsenen, Kindern und Jugendlichen zu arbeiten.",
        links: [
            {
                text: "Psychologische Psychotherapie",
                href: "/psychologische-psychotherapie",
            },
            {
                text: "Bewerbung",
                href: "/bewerbung",
            },
        ],
        image: duoRobotDiceImg,
        bgColor: "bg-[#F8F9Fa]",
    },
    {
        title: "Psychotherapieausbildung Kinder- und Jugendlichentherapie",
        text: "Systemisch-integrative Ausbildung in Kinder- und Jugendlichentherapie, um mit Kindern, Jugendlichen und Familien zu arbeiten.",
        links: [
            {
                text: "Kinder- und Jugendlichenpsychotherapie",
                href: "/kinder-und-jugendlichenpsychotherapie",
            },
            {
                text: "Bewerbung",
                href: "/bewerbung",
            },
        ],
        image: trioPuppetsImg,
        bgColor: "bg-[#F8F9Fa]",
    },
];
