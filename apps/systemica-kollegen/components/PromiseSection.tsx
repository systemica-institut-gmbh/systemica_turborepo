import React from "react";

function PromiseSection() {
    const promises = [
        {
            title: "Psychotherapie lege artis",
            description:
                "Fort- und Weiterbildung sind für uns selbstverständlich, nicht nur weil wir selbst ausbilden, sondern auch weil wir Ihnen evidenzbasierte Methoden und Techniken anbieten wollen.",
        },
        {
            title: "Nachhaltige Unterstützung",
            description:
                "Wir wollen nicht nur Symptome bekämpfen, sondern die Ursachen angehen. Wir werden alles tun, um unseren Patient:innen nachhaltig zu helfen.",
        },
        {
            title: "Ausreichend Zeit",
            description: "Wir legen sehr viel Wert darauf Ihnen und Ihren Schwierigkeiten angemessen Zeit zu geben.",
        },
        {
            title: "Minimale Wartezeit",
            description:
                "Bei uns werden Sie nie lange im Wartezimmer sitzen. Ebenso ist uns wichtig, dass wir möglichst kurzfristig Termine für Sie finden.",
        },
        {
            title: "Vertrauensvoller Umgang",
            description:
                "Empathie und therapeutisches Wissen ergänzen sich bei uns, sodass Sie sich bei uns immer gut aufgehoben fühlen können.",
        },
        {
            title: "Fachlich qualifiziert",
            description:
                "Mit Systemica im Rücken und dank hervorragender Aus- und Weiterbildung unserer Mitarbeiter:innen sind Sie bei uns ganz sicher gut aufgehoben.",
        },
    ];

    return (
        <section className="w-full bg-white py-24 lg:py-28">
            <div className="container mx-auto px-4 sm:px-6 lg:px-16 xl:px-24">
                {/* Section Header */}
                <div className="mb-16 text-left">
                    <p className="text-subtitle text-orange-accent mb-6">Unser Versprechen an sie</p>
                    <h2 className="text-hero text-dark-teal">Ihre Vorteile bei Systemica & Kolleg:innen</h2>
                </div>

                {/* Grid of 6 Promise Boxes - 3 rows x 2 columns */}
                <div className="grid-rows-auto grid grid-cols-1 gap-4 md:grid-cols-2 md:grid-rows-3 md:gap-6">
                    {promises.map((promise, index) => (
                        <div
                            key={index}
                            className="bg-footer-background flex min-h-[300px] flex-col items-start gap-4 lg:gap-8 p-12 transition-shadow duration-300 hover:shadow-lg"
                        >
                            {/* Title */}
                            <h3 className="font-playfair text-dark-teal text-[18px] font-semibold leading-[24px] lg:text-[32px] lg:leading-[42px]">
                                {promise.title}
                            </h3>

                            {/* Description */}
                            <p className="font-poppins text-[14px] font-light leading-[21px] text-gray-700 lg:text-[16px] lg:leading-[24px]">
                                {promise.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export { PromiseSection };
