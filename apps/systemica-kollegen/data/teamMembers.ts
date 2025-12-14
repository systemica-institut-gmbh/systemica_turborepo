export interface TeamMember {
    slug: string;
    name: string;
    credentials: string;
    title: string;
    image?: string;
    location: string;
    phone?: string;
    email?: string;
    languages?: string[];
    description: string;
    qualifications?: string[];
    focusAreas?: string[];
    education?: string[];
    memberships?: string[];
}

export const teamMembers: TeamMember[] = [
    {
        slug: "dominik-rotter",
        name: "Dominik Rotter",
        credentials: "M. Sc.",
        title: "Psychologischer Psychotherapeut",
        location: "Ulm",
        phone: "0731 718 862 50",
        email: "d.rotter@systemica-kollegen.de",
        languages: ["Deutsch", "Englisch"],
        description: "Psychotherapie bedeutet für mich Anderen dabei zu helfen, heilsame Erfahrungen zu machen und individuelle Freiheiten und eigene Ressourcen zu gewinnen und (wieder-) zu entdecken.",
        qualifications: [
            "Approbation als Psychologischer Psychotherapeut",
            "Stellvertretender Vorsitzender der Kreispsychotherapeutenschaft Ulm",
            "Master of Science in Psychologie",
            "Fachkunde in Verhaltenstherapie",
            "Leitung Ulm",
            "Zusatzqualifikationen in Hypnose, PMR und AT sowie Gruppenpsychotherapie",
            "Hypnotherapie",
            "Systemische Therapie",
            "Schematherapie",
            "Weiterbildungen in Paartherapie, Ego-State-Arbeit, Systemaufstellungen, Arbeit mit dem inneren Kind",
        ],
        focusAreas: [
            "Angststörungen, Phobien und Panik",
            "Persönlichkeits- und Interaktionsstörungen",
            "Hypnotherapeutische und schematherapeutische Begleitung sowie Anteilsarbeit",
        ],
        education: [
            "09/2012 – 07/2014 Allgemeine Hochschulreife",
            "10/2014 – 02/2018 Kombiniertes Bachelor- und Masterstudium der Psychologie, Universität Ulm",
            "02/2018 – 04/2022 Ausbildung zum Psychologischen Psychotherapeuten",
            "11/2019 Externe Doktorarbeit an der Universität Duisburg-Essen",
            "05/2022 Approbation als Psychologischer Psychotherapeut",
            "seit 05/2022 anhaltende Lehrtätigkeit am Systemica Institut im Rahmen der Ausbildung von Psychologischen Psychotherapeut:innen",
            "2022 – 2023 Ausbildung in Schematherapie am IST Ulm",
            "2023 - 2025 Weiterbildung in systemischer Beratung und Therapie am HSI in Heidelberg (DGSF)",
            "2024 – 2025 Ausbildung in Hypnose & Hypnotherapie am MEG Tübingen und MEG München",
        ],
        memberships: [
            "Landespsychotherapeutenkammer Baden-Württemberg (LPK BW)",
            "Eintrag in das Arztregister der Kassenärztlichen Vereinigung Baden-Württemberg (KVBW)",
            "Deutsche Psychotherapeutenvereinigung (DPtV)",
            "Arbeitsgemeinschaft für Verhaltensmodifikation (AVM)",
            "Zentrale Prüfstelle für Prävention (ZPP)",
        ],
    },
    {
        slug: "tonino-jahn",
        name: "Tonino Jahn",
        credentials: "M. Sc.",
        title: "Psychologischer Psychotherapeut",
        location: "Stuttgart",
        phone: "0731 718 862 50",
        email: "t.jahn@systemica-kollegen.de",
        languages: ["Deutsch", "Englisch"],
        description: "Psychotherapie bedeutet für mich, Menschen wertschätzend zu begegnen, diese zu begleiten, um Herausforderungen aus einer anderen Perspektive zu sehen und dabei zu unterstützen neue Lösungswege zu finden. Gleichzeitig Halt und Stabilität zu geben, bei Bedarf aus alten Routinen auszubrechen und die Möglichkeit zu eröffnen, heilsame Erfahrungen zu machen. Vorrangig mit dem Ziel (wieder-)entdeckte Ressourcen eigenständig nutzbar zu machen, um gestärkt in die Gegenwart und Zukunft gehen zu können.",
        qualifications: [
            "Approbation als Psychologischer Psychotherapeut",
            "Fachkunde in Systemischer Therapie",
            "Zusatzqualifikationen in Hypnose, PMR und AT sowie systemischer Gruppenpsychotherapie",
            "Weiterbildungen in Hypnosystemischen Konzepten (Grund- und Aufbaukurs), Metakognitives Training, Traumatherapie und onlinegestützter Beratung",
            "Master of Science in Psychologie",
            "Bachelor of Science in Psychologie",
        ],
        focusAreas: [
            "angstbezogenes und phobisches Erleben und Verhalten mit Panikreaktionen",
            "zwanghaftes Erleben und Verhalten",
            "depressives Erleben und Verhalten mit Überforderungs- und Anpassungsreaktionen",
            "suchtbezogenes Erleben und Verhalten",
            "Störungen der Aufmerksamkeit und Impulskontrolle, wie AD(H)S",
        ],
        education: [
            "10/2011 – 10/2017 Studium der Psychologie (Bachelor of Science & Master of Science)",
            "09/2018 – 08/2020 Weiterbildung zum Systemischen Berater (DGSF)",
            "09/2019 Kursleiter für Progressive Muskelrelaxation (ZPP)",
            "09/2020 Kursleiter für Autogenes Training (ZPP)",
            "09/2020 – 08/2021 Weiterbildung zum Systemischen Therapeuten / Familientherapeuten (DGSF)",
            "10/2021 – 01/2025 Ausbildung zum Psychologischen Psychotherapeuten",
            "seit 10/2023 Lehrtätigkeit am Systemica Institut im Rahmen der Ausbildung von Psychologischen Psychotherapeut:innen",
            "04/2025 Approbation als Psychologischer Psychotherapeut",
        ],
        memberships: [
            "Landespsychotherapeutenkammer Baden-Württemberg (LPK BW)",
            "Eintrag in das Arztregister der Kassenärztlichen Vereinigung Baden-Württemberg (KVBW)",
            "Deutsche Psychotherapeutenvereinigung (DPtV)",
            "Deutsche Gesellschaft für Systemische Therapie, Beratung und Familientherapie (DGSF)",
            "Systemisches Zentrum der wispo AG",
            "Zentrale Prüfstelle für Prävention (ZPP)",
        ],
    },
    {
        slug: "fabian-neuchel",
        name: "Fabian Neuchel",
        credentials: "M. A.",
        title: "Systemischer Experte",
        location: "Karlsruhe",
        phone: "0731 718 862 50",
        email: "f.neuchel@systemica-kollegen.de",
        languages: ["Deutsch", "Englisch"],
        description: "Psychotherapie bedeutet für mich Menschen zu begleiten, alternative Möglichkeitsräume und Lösungsansätze zu explorieren, in welchem Sie neue und heilsame Fühl-, Denk-, und Verhaltensmuster erfahren dürfen. Als Hilfe zur Selbsthilfe, die so kurz wie möglich und so lange wie nötig, ganz im Sinne ihres Anliegens und Auftrages, andauern wird.",
        qualifications: [
            "Master of Arts in Psychologie",
            "designierte Fachkunde in Systemischer Therapie (2026)",
            "Leitung Karlsruhe",
            "Zusatzqualifikationen in Hypnose, PMR und AT sowie Gruppenpsychotherapie",
            "Hypnotherapie",
            "Paar- und Sexualtherapie, ACT und EMDR ",
        ],
        focusAreas: [
            "Systemisch-integrative lösungsfokussierte Therapie, Beratung und Supervision",
            "Hypnotherapeutische und hypnosystemische Begleitung sowie Anteilsarbeit ",
            "Tiergestützte Begleitung, Coaching und Therapie",
        ],
        education: [
            "09/2011 – 06/2014 Allgemeine Hochschulreife",
            "10/2014 – 02/2017 Bachelorstudium der Psychologie",
            "10/2017 – 03/2020 Masterstudium der Psychologie",
            "2021 – 2024 Weiterbildung zum systemischen Berater, Coach und Supervisor (DGSF) am ISTN Karlsruhe",
            "04/2022 – 04/2023 Weiterbildung zum systemischen Paar- und Sexualtherapeuten am ISFT Magdeburg",
            "2023 – 2025 Ausbildung in Hypnose & Hypnotherapie (MEG)",
            "2024 – 2025 Weiterbildung zum systemischen Therapeuten/ Familientherapeuten (DGSF), ISKKO, Landau",
            "02/2021 – 04/2026 Ausbildung zum Psychologischen Psychotherapeuten",
            "seit 2024 anhaltende Lehrtätigkeit am Systemica Institut im Rahmen der Ausbildung von Psychologischen Psychotherapeut:innen",
        ],
        memberships: [
            "Deutsche Gesellschaft für Systemische Therapie, Beratung und Familientherapie (DGSF) e. V.",
            "Deutsche Psychotherapeutenvereinigung (DPtV)",
        ],
    },
];
