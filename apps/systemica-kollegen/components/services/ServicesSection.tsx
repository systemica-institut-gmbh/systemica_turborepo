import React from "react";
import { ServiceCard } from "./ServiceCard";

export function ServicesSection() {
    const services = [
        {
            subtitle: "Unsere Leistungen",
            title: "Psychologisch fundiert, psychotherapeutisch ausgeführt",
            description:
                "Durch unseren allgemein-psychotherapeutischen Ansatz können wir verschiedene psychische Störungen und Symptome behandeln. Unser Team ist in verschiedenen psychotherapeutischen Verfahren, wie der Verhaltenstherapie, Systemische Therapien, Schematherapie und Hpnotherapie ausgebildet. Wir freuen uns mit Ihnen zusammenzuarbeiten und Ihnen eine professionelle und bewältigungsorientierte Hilfe anzubieten. Im Vordergrund steht dabei für uns eine vertrauensvolle therapeutische Beziehung.",
            imageSrc: "/service.jpg",
            imageAlt: "Unsere Leistungen",
        },
        {
            title: "Einzeltherapie",
            description:
                "Im Rahmen der Einzeltherapie steht die gezielte und professionelle Behandlung Ihrer psychischen Beschwerden im Vordergrund. Wir nehmen uns die Zeit gemeinsam zu verstehen, welche äußeren und inneren Dynamiken zu Ihrer Belastung beitragen. Wir definieren Ihre individuellen Behandlungsziele und wählen darauf abgestimmte psychotherapeutische Techniken und Methoden aus. Ziel der Therapie ist es, konkrete Strategien zu erarbeiten, um alternative heilsame und neue Fühl-, Denk- und Verhaltensmuster einzunehmen.",
            imageSrc: "/service.jpg",
            imageAlt: "Einzeltherapie",
        },
        {
            title: "Gruppentherapie",
            description:
                "Gruppentherapie gilt als wirkungsvolle Ergänzung einzeltherapeutischer Sitzungen. So entsteht in der Gruppe in geschützter Rahmen für Austausch, Feedback und gemeinsames Lernen und Wachsen. Die Dynamik in der Gruppe ermöglicht es sich selbst und andere besser zu verstehen und neue heilsame Perspektiven einzunehmen. Wir bieten Ihnen sowohl themenspezifische als auch zieloffene Gruppen an.",
            imageSrc: "/service.jpg",
            imageAlt: "Gruppentherapie",
        },
        {
            title: "Videosprechstunde und Onlinetherapie",
            description:
                "Zusätzlich zur Möglichkeit Termine in unseren Praxen persönlich wahrzunehmen, bieten wir Ihnen auch Videosprechstunden. Das digitale Format bietet uns wechselseitig mehr Flexibilität und erleichtert – insbesondere bei beruflichen Verpflichtungen oder Mobilitätseinschränkungen – Psychotherapie gut in den Alltag zu integrieren.",
            imageSrc: "/service.jpg",
            imageAlt: "Videosprechstunde und Onlinetherapie",
        },
        {
            title: "Beratung und Coaching",
            description:
                "Im Laufe des Lebens durchlaufen wir immer wieder schwierige Phasen oder stoßen auf Herausforderungen, in denen eine zusätzliche Unterstützung und Begleitung sinnvoll sein kann. Im Rahmen einer Beratung oder eines Coachings erarbeiten wir mit Ihnen individuelle Lösungen, um Ihre persönliche Entwicklung zu fokussieren. Dadurch gelingt es die Oberhand über Probleme zu gewinnen und mit mehr Klarheit und Orientierung nachhaltig selbstwirksam zu werden.",
            imageSrc: "/service.jpg",
            imageAlt: "Beratung und Coaching",
        },
    ];

    return (
        <section className="w-full bg-white py-24 lg:py-28">
            <div className="lg:container lg:mx-auto lg:px-4 xl:px-16 2xl:px-24">
                {/* Service Items with Alternating Layout */}
                <div className="flex flex-col items-center space-y-24 mx-6 sm:mx-8 lg:space-y-32 lg:mx-0">
                    {services.map((service, index) => (
                        <ServiceCard
                            key={index}
                            title={service.title}
                            description={service.description}
                            imageSrc={service.imageSrc}
                            imageAlt={service.imageAlt}
                            imagePosition={index % 2 === 0 ? "right" : "left"}
                            subtitle={"subtitle" in service ? service.subtitle : undefined}
                            titleLevel={index === 0 ? "h1" : undefined}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
