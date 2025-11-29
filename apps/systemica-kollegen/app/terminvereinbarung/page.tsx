import type { Metadata } from "next";
import KontaktPage from "@/components/terminvereinbarung/kontakt-page";

export const metadata: Metadata = {
    title: "Terminvereinbarung - Systemica Kollegen",
    description: "Schnelle Terminvereinbarung ohne Wartezeit für Psychotherapie, Beratung und Coaching bei Systemica Kollegen.",
};

export default function TerminvereinbarungPage() {
    return <KontaktPage />;
}
