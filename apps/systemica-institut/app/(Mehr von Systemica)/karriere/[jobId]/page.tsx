import { createSEO, JsonLd } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";

import { jobs, sectionCardData } from "./data";
import locationIcon from "@/public/images/icons/location.svg";
import timeIcon from "@/public/images/icons/time.svg";
import suitcaseIcon from "@/public/images/icons/suitcase.svg";
import Button from "@/components/custom/Button";
import Heading from "@/components/custom/Heading";
import leftChevron from "@/public/images/icons/left-chevron.svg";
import CustomFormAndCard from "@/components/custom/CustomFormAndCard";

// Helper function to generate job-specific data
function getJobSpecificData(jobId: string) {
    switch (jobId) {
        case "initiativbewerbung-m-w-d":
            return {
                title: "Initiativbewerbung (m/w/d) | Systemica Institut Ulm Stuttgart Karlsruhe",
                description:
                    "Initiativbewerbung bei Systemica Institut: Werden Sie Teil unseres Teams in Ulm, Stuttgart oder Karlsruhe. Flexible Arbeitszeiten, Du-Kultur, flache Hierarchien. Psychotherapie, Ausbildung, Innovation.",
                keywords: [
                    "Initiativbewerbung Psychotherapie",
                    "Jobs Systemica Institut",
                    "Psychotherapie Stellenangebote",
                    "Initiativbewerbung Ulm",
                    "Psychotherapeutische Ausbildung Jobs",
                ],
                employmentType: ["FULL_TIME", "PART_TIME"],
                experienceRequirements: "Berufsanfänger und erfahrene Fachkräfte willkommen",
                responsibilities: [
                    "Abhängig vom jeweiligen Bereich",
                    "Eigeninitiative und Innovation",
                    "Teamarbeit und Kommunikation",
                ],
            };

        case "psychotherapeutischer-fachdienst-m-w-d":
            return {
                title: "Psychotherapeutischer Fachdienst (m/w/d) | Systemica Institut Jobs",
                description:
                    "Psychotherapeutischer Fachdienst bei Systemica Institut: Anleitung von Ausbildungskandidaten, Ambulanzbetreuung, Supervisionen. Systemische Therapie Fachkunde erwünscht. Ulm, Stuttgart, Karlsruhe.",
                keywords: [
                    "Psychotherapeutischer Fachdienst Jobs",
                    "Systemische Therapie Jobs",
                    "Supervision Psychotherapie",
                    "Ausbildungsbetreuung Psychotherapie",
                    "Approbation Systemische Therapie",
                ],
                employmentType: ["FULL_TIME", "PART_TIME"],
                experienceRequirements: "Approbation in Systemischer Therapie erwünscht",
                responsibilities: [
                    "Anleitung und Betreuung von Ausbildungskandidaten",
                    "Führung und Anleitung von Mitarbeitern",
                    "Ambulante psychotherapeutische Behandlungen",
                    "Kontakt mit Institutionen und Behörden",
                ],
            };

        case "psychotherapeut-m-w-d":
            return {
                title: "Psychotherapeut (m/w/d) Digital Health | Systemica Institut Karriere",
                description:
                    "Psychotherapeut für digitale Gesundheitsanwendungen bei Systemica: Entwicklung digitaler Behandlungsangebote, Präventionskurse, DiGA. Systemische oder verhaltenstherapeutische Fachkunde bevorzugt.",
                keywords: [
                    "Psychotherapeut Digital Health",
                    "Digitale Gesundheitsanwendung Jobs",
                    "DiGA Entwicklung Psychotherapie",
                    "Präventionskurse digital",
                    "E-Health Psychotherapie",
                ],
                employmentType: ["FULL_TIME", "PART_TIME"],
                experienceRequirements: "Psychotherapeut oder fortgeschrittenes Studium",
                responsibilities: [
                    "Entwicklung digitaler Behandlungsangebote",
                    "Konzeptarbeit für Präventionskurse",
                    "Forschung zu digitalen Therapiemethoden",
                    "Teamarbeit und Produktentwicklung",
                ],
            };

        default:
            return {
                title: "Karriere | Systemica Institut",
                description: "Karrieremöglichkeit bei Systemica Institut",
                keywords: ["Systemica Jobs", "Psychotherapie Karriere"],
                employmentType: ["FULL_TIME", "PART_TIME"],
                experienceRequirements: "Nach Absprache",
                responsibilities: ["Details in der Stellenausschreibung"],
            };
    }
}

// Helper function to generate SEO data for a specific job
function generateJobSEO(jobId: string, job: any) {
    const jobData = getJobSpecificData(jobId);

    return createSEO({
        title: jobData.title,
        description: jobData.description,
        canonical: `${seoConfig.siteUrl}/karriere/${jobId}`,
        openGraph: {
            title: `${job.title} - Systemica Institut`,
            description: jobData.description,
            type: "website",
            url: `${seoConfig.siteUrl}/karriere/${jobId}`,
        },
        structuredData: [
            {
                "@context": "https://schema.org",
                "@type": "JobPosting",
                "@id": `${seoConfig.siteUrl}/karriere/${jobId}#jobposting`,
                title: job.title,
                description: job.description[0]?.text?.toString() || jobData.description,
                identifier: {
                    "@type": "PropertyValue",
                    name: "Systemica Job ID",
                    value: jobId,
                },
                datePosted: new Date().toISOString(),
                validThrough: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(), // 90 days from now
                employmentType: jobData.employmentType,
                jobLocation: [
                    {
                        "@type": "Place",
                        address: {
                            "@type": "PostalAddress",
                            streetAddress: "Einsteinstraße 35",
                            addressLocality: "Ulm",
                            postalCode: "89077",
                            addressCountry: "DE",
                        },
                    },
                    {
                        "@type": "Place",
                        address: {
                            "@type": "PostalAddress",
                            streetAddress: "Martin-Luther-Straße 22",
                            addressLocality: "Stuttgart",
                            postalCode: "70372",
                            addressCountry: "DE",
                        },
                    },
                    {
                        "@type": "Place",
                        address: {
                            "@type": "PostalAddress",
                            streetAddress: "Ettlingerstraße 59",
                            addressLocality: "Karlsruhe",
                            postalCode: "76137",
                            addressCountry: "DE",
                        },
                    },
                ],
                hiringOrganization: {
                    "@type": "EducationalOrganization",
                    name: "Systemica Institut",
                    sameAs: seoConfig.siteUrl,
                    logo: `${seoConfig.siteUrl}/images/logos/systemica-white.svg`,
                    description: "Aus-, Fort- und Weiterbildungsinstitut für Psychotherapie",
                    address: {
                        "@type": "PostalAddress",
                        streetAddress: "Einsteinstraße 35",
                        addressLocality: "Ulm",
                        postalCode: "89077",
                        addressCountry: "DE",
                    },
                    contactPoint: {
                        "@type": "ContactPoint",
                        telephone: "0731 718 862 40",
                        email: "kontakt@systemica-institut.de",
                        contactType: "HR",
                    },
                },
                baseSalary: {
                    "@type": "MonetaryAmount",
                    currency: "EUR",
                    value: {
                        "@type": "QuantitativeValue",
                        value: "Nach Vereinbarung",
                        unitText: "Jahresgehalt",
                    },
                },
                experienceRequirements: jobData.experienceRequirements,
                responsibilities: jobData.responsibilities,
                skills: ["Teamfähigkeit", "Zuverlässigkeit", "Organisationsfähigkeiten", "MS Office Kenntnisse"],
                workHours: "Flexible Arbeitszeiten",
                benefits: [
                    "Home-Office möglich",
                    "Flexible Arbeitszeitmodelle",
                    "Flache Hierarchien",
                    "Du-Kultur",
                    "Fort- und Weiterbildungsmöglichkeiten",
                    "Überdurchschnittlich viele Urlaubstage",
                ],
                industry: "Gesundheitswesen, Psychotherapie, Bildung",
                qualifications:
                    job.description
                        .find(
                            (section: any) =>
                                section.title.includes("Qualifikation") || section.title.includes("Anforderung")
                        )
                        ?.text?.toString() || "Details in der Stellenausschreibung",
                applicationContact: {
                    "@type": "ContactPoint",
                    name: "Frau Haase",
                    telephone: "0731 718 862 40",
                    email: "kontakt@systemica-institut.de",
                },
                keywords: jobData.keywords.join(", "),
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
                        name: "Karriere",
                        item: `${seoConfig.siteUrl}/karriere`,
                    },
                    {
                        "@type": "ListItem",
                        position: 3,
                        name: job.title,
                        item: `${seoConfig.siteUrl}/karriere/${jobId}`,
                    },
                ],
            },
        ],
    });
}

export async function generateMetadata({ params }: { params: Promise<{ jobId: string }> }): Promise<Metadata> {
    const { jobId } = await params;
    const job = jobs.find((job) => job.id === jobId);

    if (!job) {
        return {
            title: "Job nicht gefunden - Systemica Institut",
            description: "Die gesuchte Stellenausschreibung konnte nicht gefunden werden.",
        };
    }

    const seoData = generateJobSEO(jobId, job);
    return seoData.metadata;
}

const SingleJob = async ({ params }: { params: Promise<{ jobId: string }> }) => {
    const { jobId } = await params;
    const job = jobs.find((job) => job.id === jobId);

    if (!job) {
        return <div>Job not found</div>;
    }

    const seoData = generateJobSEO(jobId, job);

    return (
        <>
            {seoData.structuredData && <JsonLd data={seoData.structuredData} />}
            <div className="-mt-[3rem] bg-[#fff] pt-10">
                <div className="mx-auto my-10 max-w-6xl p-4">
                    <Link href="/karriere" className="flex items-center gap-2">
                        <span>
                            <Image src={leftChevron} alt="left-chevron" className="h-3" />
                        </span>
                        <span>Zurück zu den offenen Stellen</span>
                    </Link>
                </div>

                <section className="m-4 mx-auto my-10 flex max-w-6xl flex-col justify-between gap-4 bg-[#f8f9fa] p-4 md:flex-row md:rounded-2xl">
                    <div>
                        <Heading text={job.title} size="text-2xl" mdSize="md:text-4xl md:-mt-10" />

                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 [&_span]:flex [&_span]:items-center [&_span]:gap-2">
                            <span>
                                <Image src={locationIcon} alt="location icon" />
                                {job.location}
                            </span>
                            <span>
                                <Image src={timeIcon} alt="time icon" />
                                {job.date}
                            </span>
                            <span>
                                <Image src={suitcaseIcon} alt="suitcase icon" />
                                {job.type}
                            </span>
                        </div>
                    </div>

                    <div className="mb-4">
                        <Button href="#bewerbung" text="Jetzt Bewerben" textColor="text-[#fff]" />
                    </div>
                </section>

                <section className="mx-auto my-10 max-w-6xl md:mb-20 [&_h3]:font-bold [&_h3]:text-[#363f4a] md:[&_h3]:text-2xl md:[&_p]:text-lg">
                    {job.description.map((paragraph, index) => (
                        <div key={index} className="max-w-3xl p-4">
                            <Heading text={paragraph.title} size="text-xl" mdSize="md:text-2xl" />

                            <div className="mt-4 md:text-lg">{paragraph.text}</div>
                        </div>
                    ))}
                </section>

                <div id="bewerbung"></div>
                <CustomFormAndCard
                    text="Bitte fügen Sie Ihrer Bewerbung Ihren Lebenslauf sowie
              weitere relevante Anlagen bei. Ein Motivationsschreiben
              ist nicht zwingend erforderlich."
                    card={sectionCardData}
                />
            </div>
        </>
    );
};

export default SingleJob;
