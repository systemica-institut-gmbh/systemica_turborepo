import Heading from "@/components/custom/Heading";
import MainSection from "@/components/custom/MainSection";
import { heroSection, workingHours } from "./data";
import NavLink from "@/components/custom/NavLink";
import IconLink from "@/app/(Standorte)/psychotherapie-ambulanz-ulm/IconLink";
import SectionFooter from "@/components/custom/SectionFooter";

import phoneIcon from "@/public/images/icons/phone-blue.svg";
import mailIcon from "@/public/images/icons/mail-blue.svg";
import { createPageMetadata } from "@/config/seo";
import { generateMetadataFactory } from "@rrfo/seo/nextjs";

export const generateMetadata = generateMetadataFactory(async () => {
    const title = "Psychotherapieambulanz Stuttgart | Einzel Und Gruppen";
    const description =
        "Unsere Psychotherapieambulanz Stuttgart bietet Ihnen durch die Krankenkasse anerkannte systemisch fundierte Einzel- und Gruppentherapie.";

    return createPageMetadata(title, description);
}) as any;

const PsychotherapieAmbulanzStuttgart = () => {
    return (
        <div className="grid gap-2 bg-[#fff]">
            <MainSection section={heroSection} wide={2} index={0} ctaType={2} customClass="md:pb-10" />

            <section className="mx-auto mb-10 mt-5 flex w-screen max-w-6xl flex-col gap-8 p-4 md:-mt-8 md:mb-24 md:flex-row lg:pr-64">
                <div className="flex w-full flex-col items-start gap-4 md:text-lg">
                    <Heading text={"Psychotherapieambulanz Stuttgart"} size="text-lg" mdSize="md:text-xl" />

                    <div className="-mt-5 grid md:gap-1">
                        <span>Systemica Ambulanz</span>
                        <span>Martin-Luther-Straße 22</span>
                        <span>70372 Stuttgart</span>
                    </div>

                    <NavLink
                        href="https://www.google.com/maps/place/Systemica+Institut/@48.8060975,9.2207097,17z/data=!3m2!4b1!5s0x4799c51727f6364b:0x6074bf69e7295c26!4m6!3m5!1s0x4799db8a23e9b907:0xe698f8a9825a2660!8m2!3d48.806094!4d9.2232846!16s%2Fg%2F11t8fgh80m?entry=ttu&g_ep=EgoyMDI1MDExNS4wIKXMDSoASAFQAw%3D%3D"
                        inline
                    />

                    <Heading text={"Kontaktdaten"} size="text-lg mt-8" mdSize="md:text-xl" />

                    <div className="-mt-6 grid gap-2 font-semibold">
                        <IconLink
                            href="tel:073171886242"
                            text="0731 718 862 42"
                            icon={phoneIcon}
                            color="text-[#1e9091]"
                        />
                        <IconLink
                            href="mailto:kontakt@systemica-ambulanz.de"
                            text="kontakt@systemica-ambulanz.de"
                            icon={mailIcon}
                            color="text-[#1e9091]"
                        />
                    </div>
                </div>

                <div className="flex w-full flex-col items-start gap-5 md:text-lg">
                    <Heading text={"Öffnungszeiten"} size="text-lg mt-5 md:mt-0" mdSize="md:text-xl" />

                    <div className="-mt-5 flex w-full flex-col gap-1">
                        {workingHours.map((time, index) => (
                            <div key={index} className="flex w-full items-center justify-between text-left">
                                <span>{time.day}</span>
                                <span className="w-[60%]">{time.hours}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <div className="mt-20 md:mt-10">
                <SectionFooter />
            </div>
        </div>
    );
};

export default PsychotherapieAmbulanzStuttgart;
