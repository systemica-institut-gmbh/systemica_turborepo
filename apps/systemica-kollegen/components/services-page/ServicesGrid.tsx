import React from "react";

interface ServiceGridCardProps {
    title: string;
    description: string;
    subtitle?: string;
    isFirst?: boolean;
    showAppointmentText?: boolean;
}

function ServiceGridCard({ title, description, subtitle, isFirst = false, showAppointmentText = false }: ServiceGridCardProps) {
    return (
        <div className={`bg-light-teal p-8 lg:p-10 ${isFirst ? "lg:col-span-2" : ""}`}>
            {subtitle && (
                <p className="text-subtitle text-orange-accent mb-6">
                    {subtitle}
                </p>
            )}
            <h3 className={`mb-4 font-playfair text-dark-teal lg:mb-6 ${isFirst ? "text-[36px] leading-[43px]" : "text-heading-md"}`}>
                {title}
            </h3>
            <p className="text-body text-text-body">
                {description}
            </p>
            {showAppointmentText && (
                <p className="text-body text-orange-accent mt-4">
                    Termin vereinbaren
                </p>
            )}
        </div>
    );
}

export function ServicesGrid() {
    const services = [
        {
            subtitle: "Rundum gut versorgt",
            title: "Leistungen & Kosten",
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
        <section className="w-full bg-white py-16 lg:py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-16 xl:px-24">
                <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-6">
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
            </div>
        </section>
    );
}
