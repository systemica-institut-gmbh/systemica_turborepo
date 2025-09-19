// Location-specific content configuration
export interface LocationContent {
    offers: {
        title: string;
        content: string;
        addresses?: string[];
    };
    treatmentFocus: {
        title: string;
        description: string;
        items: string[];
    };
}

export const locationContent: Record<string, LocationContent> = {
    ulm: {
        offers: {
            title: "Angebote am Standort Ulm",
            content:
                "An unserem Standort in Ulm in unseren Räumlichkeiten am Münsterplatz 40 und in der Einsteinstraße 35 bieten wir Ihnen sowohl Einzel- als auch Gruppenpsychotherapie, Beratung und Coaching an. Zusätzliche Angebote umfassen Paar- und Familienberatung sowie -therapie oder diagnostische Leistungen (bspw. bei ADHS oder Autismus) sowie Gutachtenerstellung (bspw. Magen-OP bei Adipositas oder Namensveränderung aufgrund klinischen Leidensdrucks). Selbstredend bieten wir auch kollegiale Fachberatung und Supervision sowie auf Sie zugeschnittene individuelle Seminare oder Workshops an.",
            addresses: ["Münsterplatz 40", "Einsteinstraße 35"],
        },
        treatmentFocus: {
            title: "Behandlungsschwerpunkte",
            description:
                "Bei Rotter & Kolleg:innen decken wir alle psychischen Störungen mit Krankheitswert ab und bieten eine zielgerichtete und effektive Unterstützung bei folgenden Beschwerden:",
            items: [
                "Depressives Erleben und Verhalten",
                "Prolongierte Trauer und Verbitterung",
                "Manisches und bipolares Erleben und Verhalten",
                "Umgang mit Erschöpfung, Stress und Burnout",
                "Angst-, Panik- und Zwangserleben",
                "Anorektisches und bulimisches Erleben und Verhalten",
                "Traumabewältigung und PTBS",
                "Sexuelle Funktionsstörungen",
                "Schlafstörungen und -probleme",
                "Psychosomatische Beschwerden und Schmerzen",
                "Interaktions- und Persönlichkeitsstörungen",
                "Suchtbezogenes Erleben und Verhalten",
            ],
        },
    },
    karlsruhe: {
        offers: {
            title: "Angebote am Standort Karlsruhe",
            content:
                "An unserem Standort in Karlsruhe in unseren Räumlichkeiten in der Ettlinger Straße 59 bieten wir Ihnen sowohl Einzel- als auch Gruppenpsychotherapie, Beratung und Coaching an. Zusätzliche Angebote umfassen Paar- und Familienberatung sowie -therapie oder diagnostische Leistungen (bspw. bei ADHS oder Autismus) sowie Gutachtenerstellung (bspw. Magen-OP bei Adipositas oder Namensveränderung aufgrund klinischen Leidensdrucks). Selbstredend bieten wir auch kollegiale Fachberatung und Supervision sowie auf Sie zugeschnittene individuelle Seminare oder Workshops an.",
            addresses: ["Ettlinger Straße 59"],
        },
        treatmentFocus: {
            title: "Behandlungsschwerpunkte",
            description:
                "Bei Rotter & Kolleg:innen decken wir alle psychischen Störungen mit Krankheitswert ab und bieten eine zielgerichtete und effektive Unterstützung bei folgenden Beschwerden:",
            items: [
                "Depressives Erleben und Verhalten",
                "Prolongierte Trauer und Verbitterung",
                "Manisches und bipolares Erleben und Verhalten",
                "Umgang mit Erschöpfung, Stress und Burnout",
                "Angst-, Panik- und Zwangserleben",
                "Anorektisches und bulimisches Erleben und Verhalten",
                "Traumabewältigung und PTBS",
                "Sexuelle Funktionsstörungen",
                "Schlafstörungen und -probleme",
                "Psychosomatische Beschwerden und Schmerzen",
                "Interaktions- und Persönlichkeitsstörungen",
                "Suchtbezogenes Erleben und Verhalten",
            ],
        },
    },
    stuttgart: {
        offers: {
            title: "Angebote am Standort Stuttgart",
            content:
                "An unserem Standort in Stuttgart in unseren Räumlichkeiten in der Martin-Luther-Straße 22 bieten wir Ihnen sowohl Einzel- als auch Gruppenpsychotherapie, Beratung und Coaching an. Zusätzliche Angebote umfassen Paar- und Familienberatung sowie -therapie oder diagnostische Leistungen (bspw. bei ADHS oder Autismus) sowie Gutachtenerstellung (bspw. Magen-OP bei Adipositas oder Namensveränderung aufgrund klinischen Leidensdrucks). Selbstredend bieten wir auch kollegiale Fachberatung und Supervision sowie auf Sie zugeschnittene individuelle Seminare oder Workshops an.",
            addresses: ["Martin-Luther-Straße 22"],
        },
        treatmentFocus: {
            title: "Behandlungsschwerpunkte",
            description:
                "Bei Rotter & Kolleg:innen decken wir alle psychischen Störungen mit Krankheitswert ab und bieten eine zielgerichtete und effektive Unterstützung bei folgenden Beschwerden:",
            items: [
                "Depressives Erleben und Verhalten",
                "Prolongierte Trauer und Verbitterung",
                "Manisches und bipolares Erleben und Verhalten",
                "Umgang mit Erschöpfung, Stress und Burnout",
                "Angst-, Panik- und Zwangserleben",
                "Anorektisches und bulimisches Erleben und Verhalten",
                "Traumabewältigung und PTBS",
                "Sexuelle Funktionsstörungen",
                "Schlafstörungen und -probleme",
                "Psychosomatische Beschwerden und Schmerzen",
                "Interaktions- und Persönlichkeitsstörungen",
                "Suchtbezogenes Erleben und Verhalten",
            ],
        },
    },
};
