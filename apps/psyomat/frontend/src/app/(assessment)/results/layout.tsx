import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Psyomat - Psyomat",
    description:
        "Vielen Dank für Ihre Teilnahme. Anbei erhalten Sie die Ergebnisübersicht. Sie können sich die zentralen Ergebnisse auch als PDF-Datei herunterladen. Wir hoffen, dass wir Ihnen weiterhelfen konnten und würden uns freuen, wenn Sie uns weiterempfehlen würden.",
};

export default function ResultsLayout({ children }: { children: React.ReactNode }) {
    return children;
}
