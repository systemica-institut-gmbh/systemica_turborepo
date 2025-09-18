import { HomeSectionType } from "@interfaces/index";

import roboCircleImg from "@/public/images/photos/robo-circle.png";
import pestleMotorImg from "@/public/images/photos/pestle-motor.png";
import flowerRockRopeImg from "@/public/images/photos/flower-rock-rope.png";
import scaleHeadWoodImg from "@/public/images/photos/scale-head-wood.png";

export const heroSection: HomeSectionType = {
    title: "Zusatzqualifikationen",
    text: "Wir sind überzeugt, dass Zusatzqualifikationen Ihre Kompetenzen bereichern und erweitern. Daher berücksichtigen wir bereits in unserem Grundcurriculum in Psychologischer Psychotherapie und Kinder- und Jugendlichenpsychotherapie Progressive Muskelrelaxation und Autogenes Training, Hypnose, EMDR und Gruppenpsychotherapie. Weitere Angebote, die wir für unsere Teilnehmer:innen entwickelt haben, sind das Allgemein-integrative Rahmenprogramm (AIR) und das Systemisch-integrative kasuistische Fallkolloquium (SIKK).",
    bgColor: "bg-[#F8F9FA]",
};

export const alternatingGridSection = [
    {
        title: "Allgemein-integratives Rahmenprogramm (AIR)",
        text: "Psychotherapeut:innen in der Praxis sollten über den Tellerrand schauen können und innovative Ansätze der eigenen oder auch anderer Therapieschulen in Ihre psychotherapeutische Praxis integrieren. Dabei werden sich die psychotherapeutischen Grundorientierungen immer ähnlicher und wachsen zusammen. Das AIR fokussiert eklektisch ausgewählte, neue und bewährte psychotherapeutische und interdisziplinäre Themen und dient der integrativen Weiterqualifizierung und dem Kennenlernen anderer therapeutischer Schulen.",
        image: roboCircleImg,
        customClasses: "md:flex-row-reverse",
        bg: "bg-[#f8f9fa]",
    },
    {
        title: "Übende und suggestive Verfahren",
        text: "Progressive Muskelrelaxation nach Jacobsen (PMR) und das Autogene Training (AT) sind von Patient:innen und Klient:innen einfach zu erlernende und palliativ orientierte Techniken zur eigenen Stressbewältigung. Beide Techniken können individuell über eigene Vorlieben angepasst werden, sodass Musik oder andere achtsamkeitsbasierte Methoden, wie Düfte, miteinbezogen werden können. Kenntnisse und Fertigkeiten im Umgang mit Stress sind dabei integraler Bestandteil fast jeden psychotherapeutischen Wirkens und damit ein Grundbestandteil der Qualifizierung zur Psychotherapeut:in. Neben PMR und AT vermitteln wir Kenntnisse und Induktionsformen von Hypnose und Hypnotherapie, einschließlich hypnosystemischer Ansätze.",
        image: pestleMotorImg,
        customClasses: "",
        bg: "bg-[#fff]",
    },
    {
        title: "Eye Movement Desensitization and Reprocessing (EMDR)",
        text: "Eye Movement Desensitization and Reprocessing (EMDR) ist eine wissenschaftlich gut untersuche und anerkannte Methode zur Behandlung traumatischer Belastungsstörungen und anderer psychischer Erkrankungen, wie phobischen oder somatoformen Störungen. EMDR ist dabei integrativ von Psychotherapeut:innen über alle Richtlinienverfahren anwendbar. Um den steigenden Bedarf an Traumatherapien zu decken und dem Gewinn an Praxiskompetenzen in der Behandlung traumabelasteter Patient:innen zu stärken, integrieren wir EMDR bereits im Grundcurriculum.",
        image: flowerRockRopeImg,
        customClasses: "md:flex-row-reverse",
        bg: "bg-[#f8f9fa]",
    },
    {
        title: "Systemisch-integratives kasuistisches Kolloquium (SIKK)",
        text: "Unser institutsweites systemisch-integratives kasuistisches Kolloquium (SIKK) dient der intervisorischen Begleitung Ihrer beginnenden Tätigkeit als Psychotherapeut:in. Anhand verschiedener, eigens eingebrachter oder vorbereiteter, Fallbeispiele (Kasuistiken) verdeutlichen wir die systemisch-integrativ psychotherapeutische Anwendungspraxis, formulieren gemeinsam Hypothesen und diskutieren verschiedene Behandlungsstrategien. Das SIKK ist dabei an das Modell psychodynamisch orientierter kasuistisch-technischer Fallseminare angelehnt.",
        image: scaleHeadWoodImg,
        customClasses: "",
        bg: "bg-[#eff8f8]",
    },
];
