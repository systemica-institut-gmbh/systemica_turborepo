import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
import Image from "next/image";

import MainSection from "@/components/custom/MainSection";
import { heroSection, alternatingGridSection } from "./data";
import Heading from "@/components/custom/Heading";

import trioChairsImg from "@/public/images/photos/trio-chairs.png";
import roboFamilyImg from "@/public/images/photos/robo-family.png";
import pentaRobotDiceImg from "@/public/images/photos/penta-robot-dice-discussion.png";
import NavLink from "@/components/custom/NavLink";
import HeaderCarousel from "@/components/header/carousel/HeaderCarousel";

const seoData = createSEO({
    title: "Zusatzqualifikationen Psychotherapie - Systemica Institut",
    description:
        "Erweitern Sie Ihre therapeutischen Kompetenzen mit Zusatzqualifikationen in Hypnose, EMDR, Gruppenpsychotherapie und mehr. Bereits im Grundcurriculum integriert am Systemica Institut.",
    canonical: `${seoConfig.siteUrl}/zusatzqualifikationen`,
    openGraph: {
        title: "Zusatzqualifikationen Psychotherapie - Systemica Institut",
        description:
            "Erweitern Sie Ihre therapeutischen Kompetenzen mit Zusatzqualifikationen in Hypnose, EMDR, Gruppenpsychotherapie und mehr am Systemica Institut.",
        type: "website",
        url: `${seoConfig.siteUrl}/zusatzqualifikationen`,
        images: [
            {
                url: `${seoConfig.siteUrl}/images/photos/trio-chairs.png`,
                width: 800,
                height: 600,
                alt: "Zusatzqualifikationen Psychotherapie am Systemica Institut",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Zusatzqualifikationen Psychotherapie - Systemica Institut",
        description:
            "Erweitern Sie Ihre therapeutischen Kompetenzen mit Zusatzqualifikationen in Hypnose, EMDR, Gruppenpsychotherapie und mehr am Systemica Institut.",
    },
    structuredData: [
        {
            "@context": "https://schema.org",
            "@type": "Course",
            "@id": `${seoConfig.siteUrl}/zusatzqualifikationen#course`,
            name: "Zusatzqualifikationen Psychotherapie",
            description:
                "Umfassende Zusatzqualifikationen in systemischer Psychotherapie mit Progressive Muskelrelaxation, Autogenes Training, Hypnose, EMDR und Gruppenpsychotherapie",
            provider: {
                "@type": "EducationalOrganization",
                name: seoConfig.businessInfo.name,
                url: seoConfig.siteUrl,
                telephone: seoConfig.businessInfo.telephone,
                email: seoConfig.businessInfo.email,
                address: {
                    "@type": "PostalAddress",
                    streetAddress: seoConfig.businessInfo.locations[0].streetAddress,
                    addressLocality: seoConfig.businessInfo.locations[0].city,
                    postalCode: seoConfig.businessInfo.locations[0].postalCode,
                    addressCountry: seoConfig.businessInfo.locations[0].country,
                },
            },
            courseMode: "blended",
            educationalLevel: "Professional Development",
            inLanguage: "de-DE",
            availableLanguage: "German",
            teaches: [
                "Gruppenpsychotherapie",
                "Progressive Muskelrelaxation nach Jacobsen (PMR)",
                "Autogenes Training (AT)",
                "Hypnose und Hypnotherapie",
                "Eye Movement Desensitization and Reprocessing (EMDR)",
                "Kinder- und Jugendlichenpsychotherapie für PP",
                "Systemisch-integrative Methoden",
                "Traumatherapie",
                "Stressbewältigung",
                "Achtsamkeitsbasierte Methoden",
            ],
            coursePrerequisites: [
                "Ausbildung in Psychologischer Psychotherapie",
                "Ausbildung in Kinder- und Jugendlichenpsychotherapie",
            ],
            educationalCredentialAwarded: [
                "Zusatzqualifikation Gruppenpsychotherapie",
                "Zusatzqualifikation EMDR",
                "Zusatzqualifikation Hypnose",
                "Zusatzqualifikation übende und suggestive Verfahren",
                "Kassenärztliche Abrechnungsgenehmigung KJP für PP",
            ],
            isAccessibleForFree: false,
            courseWorkload: "Integriert in Grundcurriculum",
            locationCreated: [
                {
                    "@type": "Place",
                    name: "Systemica Institut Ulm",
                    address: {
                        "@type": "PostalAddress",
                        addressLocality: "Ulm",
                        addressCountry: "DE",
                    },
                },
                {
                    "@type": "Place",
                    name: "Systemica Institut Stuttgart",
                    address: {
                        "@type": "PostalAddress",
                        addressLocality: "Stuttgart",
                        addressCountry: "DE",
                    },
                },
                {
                    "@type": "Place",
                    name: "Systemica Institut Karlsruhe",
                    address: {
                        "@type": "PostalAddress",
                        addressLocality: "Karlsruhe",
                        addressCountry: "DE",
                    },
                },
            ],
            hasCourseInstance: [
                {
                    "@type": "CourseInstance",
                    courseMode: ["onsite", "blended"],
                    courseWorkload: "Integriert in Grundcurriculum",
                    location: [
                        {
                            "@type": "Place",
                            name: "Systemica Institut Ulm",
                            address: {
                                "@type": "PostalAddress",
                                streetAddress: seoConfig.businessInfo.locations[0].streetAddress,
                                addressLocality: seoConfig.businessInfo.locations[0].city,
                                postalCode: seoConfig.businessInfo.locations[0].postalCode,
                                addressCountry: seoConfig.businessInfo.locations[0].country,
                            },
                        },
                    ],
                },
            ],
            syllabusSections: [
                {
                    "@type": "Syllabus",
                    name: "Gruppenpsychotherapie",
                    description:
                        "Gruppentherapeutische Interventionen, Aufstellungs- und Skulpturarbeiten, Rollenspiele und Enactments",
                },
                {
                    "@type": "Syllabus",
                    name: "Übende und suggestive Verfahren",
                    description:
                        "Progressive Muskelrelaxation nach Jacobsen (PMR), Autogenes Training (AT), Hypnose und Hypnotherapie",
                },
                {
                    "@type": "Syllabus",
                    name: "EMDR",
                    description:
                        "Eye Movement Desensitization and Reprocessing zur Behandlung traumatischer Belastungsstörungen",
                },
                {
                    "@type": "Syllabus",
                    name: "Allgemein-integratives Rahmenprogramm (AIR)",
                    description:
                        "Eklektisch ausgewählte psychotherapeutische und interdisziplinäre Themen zur integrativen Weiterqualifizierung",
                },
                {
                    "@type": "Syllabus",
                    name: "Systemisch-integratives kasuistisches Kolloquium (SIKK)",
                    description: "Intervisorische Begleitung anhand von Fallbeispielen und Behandlungsstrategien",
                },
                {
                    "@type": "Syllabus",
                    name: "Kinder- und Jugendlichenpsychotherapie für PP",
                    description:
                        "Zusatzqualifikation für Psychologische Psychotherapeuten zur kassenärztlichen Abrechnungsgenehmigung",
                },
            ],
        },
        {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
                {
                    "@type": "ListItem",
                    position: 1,
                    name: "Home",
                    item: seoConfig.siteUrl,
                },
                {
                    "@type": "ListItem",
                    position: 2,
                    name: "Approbation",
                    item: `${seoConfig.siteUrl}/approbation`,
                },
                {
                    "@type": "ListItem",
                    position: 3,
                    name: "Zusatzqualifikationen",
                    item: `${seoConfig.siteUrl}/zusatzqualifikationen`,
                },
            ],
        },
        {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
                {
                    "@type": "Question",
                    name: "Welche Zusatzqualifikationen sind im Grundcurriculum enthalten?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Progressive Muskelrelaxation und Autogenes Training, Hypnose, EMDR und Gruppenpsychotherapie sind bereits im Grundcurriculum in Psychologischer Psychotherapie und Kinder- und Jugendlichenpsychotherapie berücksichtigt.",
                    },
                },
                {
                    "@type": "Question",
                    name: "Was ist das Allgemein-integrative Rahmenprogramm (AIR)?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Das AIR fokussiert eklektisch ausgewählte, neue und bewährte psychotherapeutische und interdisziplinäre Themen und dient der integrativen Weiterqualifizierung und dem Kennenlernen anderer therapeutischer Schulen.",
                    },
                },
                {
                    "@type": "Question",
                    name: "Was bedeutet die Zusatzqualifikation Kinder- und Jugendlichenpsychotherapie für PP?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Die Zusatzqualifikation Kinder- und Jugendlichenpsychotherapie für Psychologische Psychotherapeuten stellt den Erwerb der kassenärztlichen Abrechnungsgenehmigung dar.",
                    },
                },
                {
                    "@type": "Question",
                    name: "Wie wird EMDR in der Ausbildung integriert?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "EMDR ist eine wissenschaftlich anerkannte Methode zur Behandlung traumatischer Belastungsstörungen und wird bereits im Grundcurriculum integriert, um den steigenden Bedarf an Traumatherapien zu decken.",
                    },
                },
                {
                    "@type": "Question",
                    name: "Was ist das SIKK-Kolloquium?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Das systemisch-integrative kasuistische Kolloquium (SIKK) dient der intervisorischen Begleitung anhand verschiedener Fallbeispiele zur Verdeutlichung der systemisch-integrativ psychotherapeutischen Anwendungspraxis.",
                    },
                },
            ],
        },
        {
            "@context": "https://schema.org",
            "@type": "EducationalOrganization",
            "@id": `${seoConfig.siteUrl}#organization`,
            name: seoConfig.businessInfo.name,
            alternateName: "Systemica Institut",
            url: seoConfig.siteUrl,
            telephone: seoConfig.businessInfo.telephone,
            email: seoConfig.businessInfo.email,
            address: {
                "@type": "PostalAddress",
                streetAddress: seoConfig.businessInfo.locations[0].streetAddress,
                addressLocality: seoConfig.businessInfo.locations[0].city,
                postalCode: seoConfig.businessInfo.locations[0].postalCode,
                addressRegion: seoConfig.businessInfo.locations[0].region,
                addressCountry: seoConfig.businessInfo.locations[0].country,
            },
            hasCredential: [
                {
                    "@type": "EducationalOccupationalCredential",
                    credentialCategory: "Zusatzqualifikationen Psychotherapie",
                    educationalLevel: "Professional Development",
                    recognizedBy: [
                        {
                            "@type": "Organization",
                            name: "Kassenärztliche Vereinigung",
                        },
                        {
                            "@type": "Organization",
                            name: "EMDR Deutschland e.V.",
                        },
                    ],
                },
            ],
            foundingDate: seoConfig.businessInfo.foundingDate,
            founder: {
                "@type": "Person",
                name: seoConfig.businessInfo.founder,
            },
            educationalCredentialAwarded: [
                "Zusatzqualifikation Gruppenpsychotherapie",
                "Zusatzqualifikation EMDR",
                "Zusatzqualifikation Hypnose und Hypnotherapie",
                "Zusatzqualifikation übende und suggestive Verfahren",
                "Zusatzqualifikation Progressive Muskelrelaxation",
                "Zusatzqualifikation Autogenes Training",
                "Kassenärztliche Abrechnungsgenehmigung KJP für PP",
            ],
            offers: [
                {
                    "@type": "Course",
                    name: "Gruppenpsychotherapie Zusatzqualifikation",
                    description: "Gruppentherapeutische Interventionen und systemische Methoden",
                },
                {
                    "@type": "Course",
                    name: "EMDR Zusatzqualifikation",
                    description: "Eye Movement Desensitization and Reprocessing für Traumatherapie",
                },
                {
                    "@type": "Course",
                    name: "Hypnose Zusatzqualifikation",
                    description: "Hypnose und Hypnotherapie einschließlich hypnosystemischer Ansätze",
                },
                {
                    "@type": "Course",
                    name: "Übende und suggestive Verfahren",
                    description: "Progressive Muskelrelaxation und Autogenes Training",
                },
            ],
            department: [
                {
                    "@type": "Organization",
                    name: "Zusatzqualifikationen",
                    parentOrganization: seoConfig.businessInfo.name,
                    description: "Spezialisierte Weiterbildungen zur Erweiterung therapeutischer Kompetenzen",
                },
            ],
        },
        {
            "@context": "https://schema.org",
            "@type": "ItemList",
            "@id": `${seoConfig.siteUrl}/zusatzqualifikationen#qualifications`,
            name: "Zusatzqualifikationen Psychotherapie",
            description: "Übersicht der angebotenen Zusatzqualifikationen am Systemica Institut",
            numberOfItems: 6,
            itemListElement: [
                {
                    "@type": "ListItem",
                    position: 1,
                    name: "Gruppenpsychotherapie",
                    description: "Gruppentherapeutische Interventionen und systemische Gruppenmethoden",
                },
                {
                    "@type": "ListItem",
                    position: 2,
                    name: "EMDR",
                    description: "Eye Movement Desensitization and Reprocessing für Traumatherapie",
                },
                {
                    "@type": "ListItem",
                    position: 3,
                    name: "Hypnose und Hypnotherapie",
                    description: "Hypnosystemische Ansätze und Induktionsformen",
                },
                {
                    "@type": "ListItem",
                    position: 4,
                    name: "Übende und suggestive Verfahren",
                    description: "Progressive Muskelrelaxation und Autogenes Training",
                },
                {
                    "@type": "ListItem",
                    position: 5,
                    name: "Kinder- und Jugendlichenpsychotherapie für PP",
                    description: "Kassenärztliche Abrechnungsgenehmigung für Psychologische Psychotherapeuten",
                },
                {
                    "@type": "ListItem",
                    position: 6,
                    name: "AIR und SIKK Programme",
                    description: "Allgemein-integratives Rahmenprogramm und kasuistisches Kolloquium",
                },
            ],
        },
    ],
});

export const metadata = seoData.metadata;

const Zusatzqualifikationen = () => {
    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
            <div className="grid gap-2 bg-[#fff]">
            <HeaderCarousel />

            <div>
                <MainSection
                    section={heroSection}
                    wide={2}
                    index={0}
                    hasCta
                    ctaTransition={false}
                    customClasses="md:pb-96"
                />

                <section className="bg-[#fff]">
                    <div className="flex flex-col items-center">
                        <div className="mx-auto max-w-4xl p-4 text-center md:-mt-96">
                            <Heading
                                text={"Wir möchten die Psychotherapieausbildung gemeinsam mit Ihnen gestalten."}
                                size="text-2xl"
                                mdSize="md:text-4xl max-w-3xl"
                            />
                        </div>

                        <div className="my-10 w-screen md:w-[40vw] lg:max-w-4xl">
                            <Image src={trioChairsImg} alt="3 green chairs" className="w-full" />
                        </div>

                        <section className="w-screen px-4 py-8 text-center md:py-24 md:pt-16">
                            <div className="mx-auto max-w-4xl">
                                <Heading text={"Gruppenpsychotherapie"} size="text-2xl" mdSize="md:text-4xl" />

                                <p className="md:px-6 md:text-xl md:leading-9">
                                    Gruppentherapeutische Interventionen in der Psychotherapie sind sehr effektiv und
                                    erfolgsversprechend. Patient:innen können gemeinsam gewählte Problemkonstruktionen
                                    in Frage stellen, sich wechselseitig alternative Lösungsangebote machen und
                                    allgemein gegenseitig Hilfe anbieten. Es erwachsen nicht nur soziale Kompetenzen in
                                    der Gruppe, sondern auch das Selbstbewusstsein wird gestärkt und der Therapieprozess
                                    jedes Einzelnen unterstützt. Zusätzlich sind in der Gruppe neben gängigen
                                    systemischen Interventionen, wie Aufstellungs- oder Skulpturarbeiten, auch
                                    Rollenspiele und Enactments möglich.
                                </p>
                            </div>
                        </section>

                        <div className="z-10 mt-5 px-4 md:mt-0 md:px-0">
                            <Image src={roboFamilyImg} alt="robot family of 5" />
                        </div>

                        <section className="-mt-20 w-screen bg-[#eff8f8] px-4 py-8 pt-32 text-left md:-mt-60 md:py-24 md:pt-80 md:text-center">
                            <div className="mx-auto max-w-4xl">
                                <Heading
                                    text={"Kinder- und Jugendlichenpsychotherapie"}
                                    size="text-2xl"
                                    mdSize="md:text-4xl"
                                />

                                <p className="md:px-6 md:text-xl md:leading-9">
                                    Schwieriges psychisches Erleben und Verhalten kann häufig bereits im Kinder- und
                                    Jugendalter auftreten und zahlreiche Spuren bis ins Erwachsenenalter hinterlassen.
                                    Dabei gibt es in der Behandlung junger Patient:innen zahlreiche Besonderheiten
                                    hinsichtlich therapeutischer Techniken und Methoden. Therapeutische Ansätze umfassen
                                    die umfassende Familiendiagnostik und -therapie, als auch einzelpsychotherapeutische
                                    Sitzungen und psychoedukative Ansätze zur Gestaltung eines wohlwollenden
                                    Familienklimas. Die Zusatzqualifikation Kinder- und Jugendlichenpsychotherapie für
                                    Psychologische Psychotherapeut:innen stellt zusätzlich den Erwerb der
                                    kassenärztlichen Abrechnungsgenehmigung dar.
                                </p>
                            </div>
                        </section>
                    </div>
                </section>

                <section>
                    {alternatingGridSection.map((section, index) => (
                        <div key={index} className={`${section.bg ?? ""} py-8 md:py-24`}>
                            <div className={`mx-auto max-w-6xl md:flex md:gap-5 ${section.customClasses}`}>
                                <div className="px-4 text-left md:w-2/3 md:px-5">
                                    <Heading text={section.title} size="text-2xl" mdSize="md:text-4xl " />

                                    <p className="md:text-xl md:leading-8">{section.text}</p>
                                </div>

                                <div className="mt-10 max-w-fit md:my-auto">
                                    <Image src={section.image} alt={`${section.title} photo`} className="md:max-w-lg" />
                                </div>
                            </div>
                        </div>
                    ))}
                </section>

                <section className="mx-auto max-w-6xl px-4 py-8 md:flex md:flex-row-reverse md:py-20">
                    <div className="gap-5 md:grid md:gap-14 md:text-xl">
                        <Heading
                            text={"Psychotherapie gemeinsam gestalten"}
                            size="text-2xl"
                            mdSize="md:text-5xl md:leading-10"
                        />

                        <NavLink href="/bewerbung" target="_self" color="text-[#005859]" text="Jetzt Bewerben" />
                    </div>

                    <div>
                        <Image src={pentaRobotDiceImg} alt="5 robot discussion" />
                    </div>
                </section>
            </div>
            </div>
        </>
    );
};

export default Zusatzqualifikationen;
