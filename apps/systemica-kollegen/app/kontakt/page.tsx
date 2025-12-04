import type { Metadata } from "next";
import KontaktPage from "@/components/terminvereinbarung/kontakt-page";

export const metadata: Metadata = {
    title: "Kontakt - Systemica Kollegen",
    description: "Kontaktieren Sie uns für Psychotherapie, Beratung und Coaching bei Systemica Kollegen.",
};

export default function ContactPage() {
    return <KontaktPage />;
}
