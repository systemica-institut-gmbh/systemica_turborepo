import React from "react";

import Content from "@/components/shared/content";

import TeamMemberProfile from "../../../components/shared/MemberProfile";

// Array of Team Member Data (you can add more team members here)
const teamProfiles = [
    {
        name: "Dominik Rotter, M. Sc.",
        title: "Psychologischer Psychotherapeut",
        location: "Münsterplatz 40, 89073 Ulm",
        phone: "+49 1522 244 9765",
        email: "dr@psydot.de",
        description:
            "Psychotherapie bedeutet für mich, anderen dabei zu helfen, heilsame Erfahrungen zu machen und individuelle Freiheiten und eigene Ressourcen zu gewinnen und (wieder-) zu entdecken.",
        languages: ["Deutsch 🇩🇪🇦🇹🇨🇭", "Englisch 🇬🇧"],
        qualifications: [
            "Approbation als Psychologischer Psychotherapeut",
            "Master of Science in Psychologie",
            "Fachkunde in Verhaltenstherapie",
            "Zusatzqualifikationen in Hypnose, PMR und AT sowie Gruppenpsychotherapie",
            "Hypnotherapie",
            "Schematherapie",
            "Weiterbildungen in Paartherapie, Ego-State-Arbeit, Systemaufstellungen, Arbeit mit dem inneren Kind",
        ],
        specializations: [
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
            "seit 05/2022 anhaltende Lehrtätigkeit am Systemica Institut",
            "2022 – 2023 Ausbildung in Schematherapie am IST Ulm",
            "2024–2025 Ausbildung in Hypnose & Hypnotherapie am MEG Tübingen und MEG München",
        ],
        memberships: [
            "Landespsychotherapeutenkammer Baden-Württemberg (LPK BW)",
            "Eintrag in das Arztregister der Kassenärztlichen Vereinigung Baden-Württemberg (KVBW)",
            "Deutsche Psychotherapeutenvereinigung (DPtV)",
            "Arbeitsgemeinschaft für Verhaltensmodifikation (AVM)",
        ],
        imageUrl: "/images/team/dominik-rotter.jpg",
    },
    // Add more team members here if needed
];

/**const contactInfo = {
  header: "Kontaktmöglichkeiten und Terminvereinbarung",
  text: [
    "Um mit uns in Kontakt zu treten, können Sie unser Kontaktformular benutzen, uns eine E-Mail schreiben oder auch uns anrufen. Für eine zügige Terminvergabe können Sie das untenstehende Kontaktformular nutzen und ausfüllen.",
    "Oder Sie schreiben uns alternativ eine E-Mail an kontakt@psydot.de.",
    "Oder Sie rufen uns unter der 0731 / XXXXX an. Sollten Sie uns nicht erreichen, hinterlassen Sie uns bitte eine Sprachnachricht.",
  ],
  phoneHours: "Telefonische Sprechzeiten: Mo – Mi, 13 – 14 Uhr",
  contactFormFields: [
    "Anrede*",
    "Titel*",
    "Vorname*",
    "Nachname*",
    "Telefon*",
    "Mail*",
    "Leistung (Psychotherapie, Beratung, Coaching, ADHS Diagnostik, Sonstiges)*",
    "Standort*",
    "Ihre Nachricht an uns*",
  ]
}

const emergencyInfo = {
  header: "Akute Notfälle und Krisen",
  text: [
    "In akuten psychischen Notfällen oder Krisen können Sie sich auch an die Krisendienste oder die Telefonseelsorge unter der 0800 111 0 111 oder der -222 wenden. Zusätzlich erhalten Sie über die 112 unmittelbar Hilfe.",
  ]
}

const locations = [
  {
    name: "Psydot® in Ulm",
    address: "Münsterplatz 40, 89073 Ulm",
    mapLink: "[gmaps-Marke]",
  },
  {
    name: "Psydot® in Stuttgart",
    address: "Martin-Luther-Straße 22, 70372 Stuttgart",
    mapLink: "[gmaps-Marke]",
  },
  {
    name: "Psydot® in Karlsruhe",
    address: "Ettlinger Straße 59, 76137 Karlsruhe",
    mapLink: "[gmaps-Marke]",
  },
];

const openingHours = [
  "Montag bis Freitag: 07:00 – 20:00 Uhr",
  "Samstag & Sonntag: nach Absprache",
];
*/
const sections = [
    {
        title: "Unser Team bei Psydot®",
        content: [
            {
                type: "text",
                text: "Unser Behandlungsteam besteht aus approbierten Psychologischen Psychotherapeut:innen, die nach einem abgeschlossenen Psychologiestudium eine mehrjährige Psychotherapieausbildung absolviert haben. Alle unsere Psychotherapeut:innen verfügen über mehrjährige therapeutische Berufserfahrung im ambulanten und stationären Bereich. Sie können unsere Leistungen grundsätzlich ohne in Anspruch nehmen.",
            },
            {
                type: "text",
                text: "Unser berufliches Leitbild ist es, unseren Klient:innen und Patient:innen authentisch und auf Augenhöhe zu begegnen. Eine vertrauensvolle therapeutische Beziehung ist unerlässlich für eine erfolgreiche Therapie oder Beratung. Es ist uns außerdem wichtig auf Basis wissenschaftlicher und evidenzbasierter Erkenntnisse zu arbeiten - ohne dabei individuelle und kreative Ansätze  aus dem Blick zu verlieren. Daher ist es für mich selbstverständlich, dass wir uns fortlaufend weiterbilden, um Ihnen eine Psychotherapie oder Beratung lege artis sicherzustellen.",
            },
        ],
    },
    {
        title: "Kontaktmöglichkeiten und Terminvereinbarung",
        content: [
            {
                type: "text",
                text: "Um mit uns in Kontakt zu treten, können Sie unser Kontaktformular benutzen, uns eine E-Mail schreiben oder auch uns anrufen.",
            },
        ],
    },
    {
        title: "",
        content: [
            {
                type: "text",
                text: "Für die Kontaktaufnahme benötigen wir folgende Angaben von Ihnen. Wir melden uns zeitnah bei Ihnen zurück.",
            },
        ],
    },
    {
        title: "Akute Notfälle und Krisen",
        content: [
            {
                type: "text",
                text: "In akuten psychischen Notfällen oder Krisen können  Sie sich auch an die Krisendienste oder die Telefonseelsorge unter der 0800 111 0 111 oder der -222 wenden. Zusätzlich erhalten Sie über die 112 unmittelbar Hilfe.",
            },
        ],
    },
];

export default function UnserTeamPage() {
    return (
        <div className={"container mx-auto my-10 grid gap-10 px-6 sm:px-10 lg:px-16"}>
            {/* Team Introduction Section */}
            <div className={"mx-auto grid gap-10 overflow-x-hidden px-2 sm:px-4 md:px-6 lg:px-10"}>
                {sections.slice(0, 1).map((section, idx) => (
                    <Content key={idx} title={section.title} content={section.content} />
                ))}
            </div>

            {/* Team Profiles */}
            {teamProfiles.map((profile, idx) => (
                <TeamMemberProfile
                    key={idx}
                    name={profile.name}
                    title={profile.title}
                    location={profile.location}
                    phone={profile.phone}
                    email={profile.email}
                    languages={profile.languages}
                    imageUrl={profile.imageUrl}
                />
            ))}

            <div className={"mx-auto grid gap-10 overflow-x-hidden px-2 sm:px-4 md:px-6 lg:px-10"}>
                {sections.slice(1).map((section, idx) => (
                    <Content key={idx} title={section.title} content={section.content} />
                ))}
            </div>

            {/* three column section */}
            <div className={"mx-auto my-10 grid grid-cols-1 gap-10 md:grid-cols-3 lg:px-10"}>
                {/* First Column */}
                <div
                    className={
                        "border-background flex flex-col justify-start rounded-2xl border bg-white p-8 shadow-lg"
                    }
                >
                    <p className={"mb-2 text-xs font-medium text-black"}>
                        Für eine zügige Terminvergabe können Sie das untenstehende Kontaktformular nutzen und ausfüllen.
                    </p>
                </div>
                {/* Second Column */}
                <div
                    className={
                        "border-background flex flex-col justify-start rounded-2xl border bg-white p-8 shadow-lg"
                    }
                >
                    <p className={"mb-2 text-xs font-medium text-black"}>
                        Oder Sie schreiben uns alternativ eine E-Mail an{" "}
                        <a href={"mailto:kontakt@psydot.de"} className={"break-all underline"}>
                            kontakt@psydot.de
                        </a>
                        .
                    </p>
                </div>
                {/* Third Column */}
                <div
                    className={
                        "border-background flex flex-col justify-start rounded-2xl border bg-white p-8 shadow-lg"
                    }
                >
                    <p className={"mb-2 text-xs font-medium text-black"}>
                        Oder Sie rufen uns unter der <span className={"font-medium"}>0731 / XXXXX</span> an. Sollten Sie
                        uns nicht erreichen, hinterlassen Sie uns bitte eine Sprachnachricht.
                    </p>
                    <div className={"mt-4 text-xs text-black"}>
                        <span className={"block font-medium"}>Telefonische Sprechzeiten:</span>
                        <span className={"block"}>Mo – Mi, 13 – 14 Uhr</span>
                        <span className={"block font-medium"}>0731 / XXXX</span>
                    </div>
                </div>
            </div>

            <div className={"mx-auto grid gap-10 overflow-x-hidden px-2 sm:px-4 md:px-6 lg:px-10"}>
                {sections.slice(2, 3).map((section, idx) => (
                    <Content key={idx} title={section.title} content={section.content} />
                ))}
            </div>

            <div className={"px-2 sm:px-4 md:px-6 lg:px-10"}>
                <div>Anrede*, Titel*</div>
                <div>Vorname*, Nachname*</div>
                <div>Telefon*</div>
                <div>Mail*</div>
                <div>Leistung (Psychotherapie, Beratung, Coaching, ADHS Diagnostik, Sonstiges)*</div>
                <div>Standort*</div>
                <div>Ihre Nachricht an uns*</div>
            </div>

            <div className={"mx-auto grid gap-10 overflow-x-hidden px-2 sm:px-4 md:px-6 lg:px-10"}>
                {sections.slice(3, 4).map((section, idx) => (
                    <Content key={idx} title={section.title} content={section.content} />
                ))}
            </div>
        </div>
    );
}
