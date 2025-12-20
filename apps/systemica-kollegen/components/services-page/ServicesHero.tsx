import React from "react";
import Link from "next/link";
import { Heading, Text } from "../ui/typography";

interface ServiceGridCardProps {
    title: string;
    description: string;
    subtitle?: string;
    isFirst?: boolean;
    showAppointmentText?: boolean;
}

function ServiceGridCard({
    title,
    description,
    subtitle,
    isFirst = false,
    showAppointmentText = false,
}: ServiceGridCardProps) {
    return (
        <div className={`flex h-full flex-col bg-white p-8 lg:p-10 ${isFirst ? "lg:col-span-2" : ""}`}>
            <div>
                {subtitle && (
                    <Text variant="accent" className="mb-6">
                        {subtitle}
                    </Text>
                )}
                <Heading
                    level="h3"
                    className={`font-playfair text-primary-text mb-4 lg:mb-6 ${isFirst ? "text-[36px] leading-[43px]" : "text-heading-md text-primary-text"}`}
                >
                    {title}
                </Heading>
                <Text variant="body" className="text-primary-text">
                    {description}
                </Text>
            </div>
            {showAppointmentText && (
                <div className="mt-auto pt-6">
                    <Link href="/kontakt#terminvereinbarung" className="inline-block">
                        <Text variant="accent">Erstgespräch vereinbaren</Text>
                    </Link>
                </div>
            )}
        </div>
    );
}

export function ServicesHero() {
    const services = [
        {
            subtitle: "Rundum gut versorgt",
            title: "Unsere Angebote",
            description:
                "In einem sicheren und wertschätzenden Rahmen unterstützen wir Sie dabei heilsame Erfahrungen zu machen und Strategien zu entwickeln, die zu Ihrer persönlichen Situation und Ihren individuellen Ressourcen passen. Gemeinsam finden wir den passenden Weg für Ihre psychische Gesundheit. Ob Psychotherapie, psychologische Beratung, Coaching oder Paartherapie – wir stimmen jede Form der Begleitung auf Ihre persönlichen Ziele ab, um langfristige Veränderungen zu ermöglichen. Dabei nutze wir wissenschaftlich fundierte und evidenzbasierte Verfahren und Techniken, wie die Systemische Therapie, die Verhaltenstherapie, die Schema- und die Hypnotherapie. Wir legen viel Wert darauf, Ihnen und Ihrem Anliegen Zeit zu widmen und Ihre persönlichen Stärken miteinzubeziehen.",
            isFirst: true,
        },
        {
            title: "Einzeltherapie",
            description:
                "In der Einzeltherapie stehen Ihre persönlichen Anliegen im Mittelpunkt. Gemeinsam erkunden wir äußere Auslöser und innere Muster, die zu Ihrer Belastung beitragen. Daraus leiten wir klare Behandlungsziele ab und wählen passende Techniken und Methoden aus. Ziel ist, konkrete Strategien zu entwickeln, mit denen Sie neue, hilfreiche Wege des Fühlens, Denkens und Handelns unter therapeutischer Begleitung ausprobieren können.",
            showAppointmentText: true,
        },
        {
            title: "Gruppentherapie",
            description:
                "Gruppentherapie ist eine wirksame Ergänzung zur Einzelbehandlung. In einer geschützten und sicheren Atmosphäre, bieten Feedback und gemeinsames Üben die Möglichkeit, sich selbst und andere besser zu verstehen und neue Perspektiven zu entwickeln. Wir bieten sowohl themenspezifische Gruppen als auch offenere Formate an, die sich an den individuellen Zielen der Teilnehmer:innen orientieren.",
            showAppointmentText: true,
        },
        {
            title: "Videosprechstunde und Onlinetherapie",
            description:
                "Neben persönlichen Terminen in der Praxis können Sie an Sitzungen auch digital per Video teilnehmen. Das Online-Format erleichtert es – besonders bei beruflichen Verpflichtungen oder eingeschränkter Mobilität oder auch Zeitschwierigkeiten – Psychotherapie verlässlich in den Alltag zu integrieren.",
            showAppointmentText: true,
        },
        {
            title: "Beratung und Coaching",
            description:
                "Im Laufe des Lebens treten Phasen und Herausforderungen auf, in denen zusätzliche, zielorientierte psychologische Unterstützung sinnvoll sein kann. In Beratung und Coaching erarbeiten wir mit Ihnen individuelle Lösungen und fokussieren die nächsten Schritte. So gewinnen Sie mehr Handlungsfreiheiten und stärken nachhaltig Ihre Selbstwirksamkeit.",
            showAppointmentText: true,
        },
    ];

    return (
        <section
            className="relative px-6 pb-16 pt-12 md:pb-24 md:pt-16 lg:px-[calc(50vw-50%+6rem)] lg:pb-32"
            style={{
                background:
                    "linear-gradient(to bottom, hsl(180 38% 92%) 0%, hsl(180 38% 88%) 20%, hsl(180 38% 90%) 40%, hsl(180 38% 91%) 60%, hsl(180 38% 93%) 75%, hsl(180 38% 95%) 88%, white 100%)",
                marginLeft: "calc(-50vw + 50%)",
                marginRight: "calc(-50vw + 50%)",
                width: "100vw",
                boxShadow: "inset 0 8px 12px -8px rgba(0, 0, 0, 0.15)",
            }}
        >
            <Heading level="h1" className="text-hero font-playfair text-primary-text mb-12 text-center lg:mb-16">
                Unsere Leistungen
            </Heading>
            <div className="mb-6 grid grid-cols-1 gap-6 lg:auto-rows-fr lg:grid-cols-2 lg:gap-6">
                {services.map((service, index) => (
                    <ServiceGridCard
                        key={index}
                        title={service.title}
                        description={service.description}
                        subtitle={"subtitle" in service ? service.subtitle : undefined}
                        isFirst={"isFirst" in service ? service.isFirst : false}
                        showAppointmentText={"showAppointmentText" in service ? service.showAppointmentText : false}
                    />
                ))}
            </div>
        </section>
    );
}
