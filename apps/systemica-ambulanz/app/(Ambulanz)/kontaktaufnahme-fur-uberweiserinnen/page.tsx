import Link from "next/link";

import MainSection from "@/components/custom/MainSection";
import { formInputGroups, heroSection } from "./data";
import ContactForm from "@/components/custom/ContactForm";
import Heading from "@/components/custom/Heading";
import { createPageMetadata } from "@/config/seo";
import { generateMetadataFactory } from "@rrfo/seo/nextjs";

export const generateMetadata = generateMetadataFactory(async () => {
    const title = "Kontaktaufnahme Für Überweiser:innen | Systemica Ambulanz";
    const description =
        "Kontaktaufnahme für Überweiser:innen | Als ärztliche oder psychotherapeutische Kolleg:in können Sie an uns verweisen.";

    return createPageMetadata(title, description);
}) as any;

const KontaktaufnahmeFurUberweiserinnen = () => {
    return (
        <div className="grid gap-2 bg-[#fff]">
            <MainSection section={heroSection} wide={1} index={0} ctaType={2} />

            <section className="mx-auto mt-5 w-full max-w-6xl gap-x-10 md:-mt-9 md:grid md:grid-cols-5 lg:gap-x-16">
                <div className="md:col-span-3">
                    <ContactForm btnText="Nachricht absenden" inputs={formInputGroups} bgColor="bg-[#fff]" />
                </div>

                <div className="-mt-6 p-4 md:col-span-2 md:mt-0">
                    <Heading text={"Wichtiger Hinweis"} size="text-lg" mdSize="md:text-2xl" />

                    <div className="mb-14 rounded-xl border border-[#d6d8dc] bg-[#f2f4f5] p-4 text-[#6f7680] md:mt-6 [&_a]:font-[500] [&_a]:text-[#1e9091]">
                        Um einen Termin für eine Therapie oder Beratung zu vereinbaren, können Sie unser{" "}
                        <Link href={"/patientinnenportal"}>digitales Patient:innenportal</Link> benutzen oder uns{" "}
                        <Link href={"tel:073171886242"}>telefonisch</Link> kontaktieren.
                    </div>
                </div>
            </section>
        </div>
    );
};

export default KontaktaufnahmeFurUberweiserinnen;
