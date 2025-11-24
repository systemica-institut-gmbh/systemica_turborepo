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
                <div className="mb-24 text-center">
                    <p
                        className="font-poppins mb-6 text-[16px] font-light uppercase leading-[16px]"
                        style={{ color: "rgb(225, 113, 65)", letterSpacing: "0.3em" }}
                    >
                        Unser Versprechen an sie
                    </p>
                    <h2
                        className="font-playfair font-medium"
                        style={{
                            fontSize: "54px",
                            lineHeight: "65px",
                            fontWeight: 500,
                            color: "rgb(32, 53, 65)",
                        }}
                    >
                        Ihre Vorteile bei Systemica & Kolleg:innen
                    </h2>
                </div>

                {/* Grid of 6 Promise Boxes - 3 rows x 2 columns */}
                <div className="grid-rows-auto grid grid-cols-1 gap-4 md:grid-cols-2 md:grid-rows-3 md:gap-6">
                    {promises.map((promise, index) => (
                        <div
                            key={index}
                            className="flex min-h-[300px] flex-col items-start gap-8 bg-gray-50 p-12 transition-shadow duration-300 hover:shadow-lg"
                        >
                            {/* Title */}
                            <h3
                                className="font-playfair"
                                style={{
                                    fontSize: "32px",
                                    lineHeight: "42px",
                                    fontWeight: 600,
                                    color: "rgb(32, 53, 65)",
                                }}
                            >
                                {promise.title}
                            </h3>

                            {/* Description */}
                            <p className="font-poppins text-[16px] font-light leading-[24px] text-gray-700">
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
