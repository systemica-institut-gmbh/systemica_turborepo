import React from "react";

function TreatmentsSection() {
    const treatmentsColumn1 = [
        "Depressive Störungen",
        "Angststörungen",
        "Zwangsstörungen",
        "Posttraumatische Belastungsstörungen",
    ];

    const treatmentsColumn2 = [
        "Anpassungsstörungen",
        "Essstörungen",
        "Persönlichkeitsstörungen",
        "Burnout und Stressbewältigung",
    ];

    const treatmentsColumn3 = [
        "Schlafstörungen",
        "Psychosomatische Beschwerden",
        "Selbstwertproblematiken",
        "Beziehungsprobleme",
    ];

    return (
        <section className="w-full bg-white py-24 lg:py-28">
            <div className="container mx-auto px-4 sm:px-6 lg:px-16 xl:px-24">
                {/* Section Header */}
                <div className="mb-16 text-center">
                    <p
                        className="font-poppins mb-6 text-[16px] font-light uppercase leading-[16px]"
                        style={{ color: "rgb(225, 113, 65)", letterSpacing: "0.3em" }}
                    >
                        Unser Behandlungsspektrum
                    </p>
                    <h2
                        className="font-playfair font-bold"
                        style={{
                            fontSize: "54px",
                            lineHeight: "65px",
                            fontWeight: 500,
                            fontStyle: "normal",
                            color: "rgb(32, 53, 65)",
                        }}
                    >
                        Unser Behandlungsspektrum
                    </h2>
                </div>

                {/* Three Column List with Checkmarks */}
                <div className="mx-auto grid max-w-6xl grid-cols-1 gap-x-12 gap-y-6 md:grid-cols-2 lg:grid-cols-3">
                    {/* Column 1 */}
                    <div className="space-y-6">
                        {treatmentsColumn1.map((treatment, index) => (
                            <div key={index} className="flex items-start gap-4">
                                {/* Checkmark Icon */}
                                <div className="flex-shrink-0" style={{ color: "rgb(225, 113, 65)" }}>
                                    <svg
                                        width="24"
                                        height="24"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            d="M20 6L9 17L4 12"
                                            stroke="currentColor"
                                            strokeWidth="2.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </div>
                                {/* Treatment Text */}
                                <p
                                    className="font-poppins text-[16px] font-light leading-[24px]"
                                    style={{ color: "rgb(32, 53, 65)" }}
                                >
                                    {treatment}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Column 2 */}
                    <div className="space-y-6">
                        {treatmentsColumn2.map((treatment, index) => (
                            <div key={index} className="flex items-start gap-4">
                                {/* Checkmark Icon */}
                                <div className="flex-shrink-0" style={{ color: "rgb(225, 113, 65)" }}>
                                    <svg
                                        width="24"
                                        height="24"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            d="M20 6L9 17L4 12"
                                            stroke="currentColor"
                                            strokeWidth="2.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </div>
                                {/* Treatment Text */}
                                <p
                                    className="font-poppins text-[16px] font-light leading-[24px]"
                                    style={{ color: "rgb(32, 53, 65)" }}
                                >
                                    {treatment}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Column 3 */}
                    <div className="space-y-6">
                        {treatmentsColumn3.map((treatment, index) => (
                            <div key={index} className="flex items-start gap-4">
                                {/* Checkmark Icon */}
                                <div className="flex-shrink-0" style={{ color: "rgb(225, 113, 65)" }}>
                                    <svg
                                        width="24"
                                        height="24"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            d="M20 6L9 17L4 12"
                                            stroke="currentColor"
                                            strokeWidth="2.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </div>
                                {/* Treatment Text */}
                                <p
                                    className="font-poppins text-[16px] font-light leading-[24px]"
                                    style={{ color: "rgb(32, 53, 65)" }}
                                >
                                    {treatment}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export { TreatmentsSection };
