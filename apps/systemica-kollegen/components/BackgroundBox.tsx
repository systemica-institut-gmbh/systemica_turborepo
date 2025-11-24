import React from "react";

function BackgroundBox() {
    return (
        <section className="w-full bg-white py-16 lg:py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-16 xl:px-24">
                <div className="mx-auto max-w-6xl">
                    <div className="border border-gray-200 bg-white p-12 lg:p-16 xl:p-20 min-h-[300px] shadow-sm">
                        <p
                            className="font-poppins mb-6 text-[16px] font-light uppercase leading-[16px]"
                            style={{ color: "rgb(225, 113, 65)", letterSpacing: "0.3em" }}
                        >
                            Unser Hintergrund, unsere Haltung
                        </p>
                        <h2
                            className="font-playfair font-bold mb-8"
                            style={{
                                fontSize: "54px",
                                lineHeight: "65px",
                                fontWeight: 500,
                                fontStyle: "normal",
                                color: "rgb(32, 53, 65)",
                            }}
                        >
                            Die Menschen hinter Ihrer Behandlung
                        </h2>
                        <p
                            className="font-poppins text-[16px] font-light leading-[28px]"
                            style={{ color: "rgb(32, 53, 65)" }}
                        >
                            Systemica & Kolleg:innen ist eine von privaten Kassen und Beihilfe zugelassene Privatpraxis für Psychologische Psychotherapie. Uns verbindet, dass wir als Ambulanzleitung am Systemica Institut, einer Aus-, Fort- und Weiterbildungsstätte für Psychotherapeut:innen, tätig sind. Entsprechend sind alle Behandler:innen neben der regelmäßigen beruflichen Fortbildung auch selbst in der Lehre tätig. Ergänzt wird unser Team durch approbierte Kolleg:innen, die wir selbst aus- und weitergebildet haben. Unsere Haltung zeichnet sich durch einen ressourcen- und lösungsorientierten Blick auf Schwieriges und Belastendes aus. Wir verstehen Psychotherapie als Gewinn individueller Freiheiten und Verstärkung von Bewältigungsmöglichkeiten unserer Patient:innen. Durch regelmäßigen Austausch und kollegiale Supervision sorgen wir dafür, dass unsere Patient:innen nicht „nur" eine Psychotherapeut:in haben, sondern die Expertise eines ganzen Teams.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export { BackgroundBox };
