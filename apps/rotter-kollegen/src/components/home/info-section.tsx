import React from "react";

import InfoCard from "../ui/info-card";

export default function InfoSection() {
    return (
        <div className={"bg-white py-6 font-serif"}>
            {/* News Section */}
            <section className={"mb-16 grid md:grid-cols-[1fr_3fr]"}>
                <div className={"flex flex-col justify-between"}>
                    <h1 className={"mb-6 text-3xl font-bold md:text-4xl"}>News</h1>
                    <button
                        className={
                            "hidden w-fit rounded-full border px-6 py-2 text-sm font-semibold hover:bg-gray-100 md:block"
                        }
                    >
                        WEITERE NEWS
                    </button>
                </div>

                <InfoCard
                    date={"28.05.2025"}
                    title={
                        "Bratschi berät die Rusterholz Holding AG beim Kauf sämtlicher Aktien der Bacher Garten-Center AG"
                    }
                    subtitle={
                        "Mit dem Erwerb der Bacher Garten-Center AG entsteht auf der linken Seite des Zürichsees unter dem Dach der im kommenden Jahr 100-jährigen..."
                    }
                    cta={"WEITERLESEN"}
                />
                <button className={"rounded-full border px-6 py-2 text-sm font-semibold hover:bg-gray-100 md:hidden"}>
                    WEITERE NEWS
                </button>
            </section>

            {/* Events Section */}
            <section className={"mb-16 grid md:grid-cols-[1fr_3fr]"}>
                <div className={"flex flex-col justify-between"}>
                    <h1 className={"mb-6 text-3xl font-bold md:text-4xl"}>Events</h1>
                    <button
                        className={
                            "hidden w-fit rounded-full border px-6 py-2 text-sm font-semibold hover:bg-gray-100 md:block"
                        }
                    >
                        ALLE EVENTS
                    </button>
                </div>

                <InfoCard
                    date={"10.09.2025"}
                    title={"4. Berner Tagung zum Life Science Recht, 10. September 2025"}
                    subtitle={"Zukunft Medtech: Regulierung, Vergütung und Künstliche Intelligenz"}
                    location={"Bern"}
                    author={"Felix Kesselring"}
                    cta={"EVENTDETAILS"}
                />

                <button className={"rounded-full border px-6 py-2 text-sm font-semibold hover:bg-gray-100 md:hidden"}>
                    ALLE EVENTS
                </button>
            </section>

            {/* Know-How Section */}
            <section className={"grid md:grid-cols-[1fr_3fr]"}>
                <div className={"flex flex-col justify-between"}>
                    <h1 className={"mb-6 text-3xl font-bold md:text-4xl"}>Know-How</h1>
                    <button
                        className={
                            "hidden w-fit rounded-full border px-6 py-2 text-sm font-semibold hover:bg-gray-100 md:block"
                        }
                    >
                        MEHR KNOW-HOW
                    </button>
                </div>
                <InfoCard
                    title={
                        "zivilprozessrecht blog: Die Schutzschrift nach Art. 270 ZPO und die superprovisorische Anordnung bei vorsorglichen Massnahmen (4A_418/2024 vom 20. Dezember 2024)"
                    }
                    description={
                        "Dieser Entscheid klärt, dass eine Schutzschrift zwar ein wichtiges Instrument zur Verteidigung gegen..."
                    }
                />
                <button className={"rounded-full border px-6 py-2 text-sm font-semibold hover:bg-gray-100 md:hidden"}>
                    MEHR KNOW-HOW
                </button>
            </section>
        </div>
    );
}
