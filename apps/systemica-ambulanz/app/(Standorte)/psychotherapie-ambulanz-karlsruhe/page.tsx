import Heading from "@/components/custom/Heading";
import MainSection from "@/components/custom/MainSection";
import { heroSection, workingHours } from "./data";
import NavLink from "@/components/custom/NavLink";
import IconLink from "../psychotherapie-ambulanz-ulm/IconLink";
import SectionFooter from "@/components/custom/SectionFooter";

import phoneIcon from "@/public/images/icons/phone-blue.svg";
import mailIcon from "@/public/images/icons/mail-blue.svg";
import { generateMetadataFactory } from "@rrfo/seo/nextjs";
import { createPageMetadata } from "@/config/seo";

export const generateMetadata = generateMetadataFactory(async () => {
    const title = "Psychotherapieambulanz Karlsruhe | Einzel Und Gruppen";
    const description =
        "Unsere Psychotherapieambulanz Karlsruhe bietet Ihnen durch die Krankenkasse anerkannte systemisch fundierte Einzel- und Gruppentherapie.";

    return createPageMetadata(title, description);
}) as any;

const PsychotherapieAmbulanzKarlsruhe = () => {
    return (
        <div className="grid gap-2 bg-[#fff]">
            <MainSection section={heroSection} wide={2} index={0} ctaType={2} customClass="md:pb-10" />

            <section className="mx-auto mb-10 mt-5 flex w-screen max-w-6xl flex-col gap-8 p-4 md:-mt-8 md:mb-24 md:flex-row lg:pr-64">
                <div className="flex w-full flex-col items-start gap-4 md:text-lg">
                    <Heading text={"Psychotherapieambulanz Karlsruhe"} size="text-lg" mdSize="md:text-xl" />

                    <div className="-mt-5 grid md:gap-1">
                        <span>Systemica Ambulanz</span>
                        <span>Ettlinger Straße 59</span>
                        <span>76137 Karlsruhe</span>
                    </div>

                    <NavLink
                        href="https://www.google.com/maps/place/Systemica+Institut/@48.9962344,8.4025039,17z/data=!3m1!4b1!4m6!3m5!1s0x47970732569b377b:0x7f35346f10672d89!8m2!3d48.9962344!4d8.4046926!16s%2Fg%2F11jz3xg3hl"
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

export default PsychotherapieAmbulanzKarlsruhe;
