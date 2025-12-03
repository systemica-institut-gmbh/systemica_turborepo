import React from "react";
import { Heading, Text } from "./ui/typography";

function BackgroundBox() {
    return (
        <section className="w-full bg-white py-16 lg:py-20">
            <div className="lg:container lg:mx-auto lg:px-4 xl:px-16 2xl:px-24">
                <div className="mx-6 max-w-6xl sm:mx-8 lg:mx-auto">
                    <div className="min-h-[300px] border border-gray-200 bg-white p-12 shadow-sm lg:p-16 xl:p-20">
                        <Text variant="subtitle" className="mb-6">
                            Unser Hintergrund, unsere Haltung
                        </Text>
                        <Heading level="h1" className="text-hero text-dark-teal mb-8">
                            Die Menschen hinter Ihrer Behandlung
                        </Heading>
                        <Text variant="body" className="text-dark-teal">
                            Systemica & Kolleg:innen ist eine von privaten Kassen und Beihilfe zugelassene Privatpraxis
                            für Psychologische Psychotherapie. Uns verbindet, dass wir als Ambulanzleitung am Systemica
                            Institut, einer Aus-, Fort- und Weiterbildungsstätte für Psychotherapeut:innen, tätig sind.
                            Entsprechend sind alle Behandler:innen neben der regelmäßigen beruflichen Fortbildung auch
                            selbst in der Lehre tätig. Ergänzt wird unser Team durch approbierte Kolleg:innen, die wir
                            selbst aus- und weitergebildet haben. Unsere Haltung zeichnet sich durch einen ressourcen-
                            und lösungsorientierten Blick auf Schwieriges und Belastendes aus. Wir verstehen
                            Psychotherapie als Gewinn individueller Freiheiten und Verstärkung von
                            Bewältigungsmöglichkeiten unserer Patient:innen. Durch regelmäßigen Austausch und kollegiale
                            Supervision sorgen wir dafür, dass unsere Patient:innen nicht „nur" eine Psychotherapeut:in
                            haben, sondern die Expertise eines ganzen Teams.
                        </Text>
                    </div>
                </div>
            </div>
        </section>
    );
}

export { BackgroundBox };
