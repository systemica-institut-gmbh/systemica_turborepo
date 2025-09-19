import MainSection from "@/components/custom/MainSection";
import { heroSection, workingHours } from "./data";
import SectionFooter from "@/components/custom/SectionFooter";
import Heading from "@/components/custom/Heading";
import NavLink from "@/components/custom/NavLink";
import IconLink from "./IconLink";

import phoneIcon from "@/public/images/icons/phone-blue.svg";
import mailIcon from "@/public/images/icons/mail-blue.svg";
import { generateMetadataFactory } from "@rrfo/seo/nextjs";
import { createPageMetadata } from "@/config/seo";

export const generateMetadata = generateMetadataFactory(async () => {
    const title = "Psychotherapieambulanz Ulm | Systemische Psychotherapie";
    const description =
        "Unsere Psychotherapieambulanz Ulm bietet systemische Therapie bei schwierigem psychischem Erleben und Verhalten, einzeln oder in Gruppen.";

    return createPageMetadata(title, description);
}) as any;

const PsychotherapieAmbulanzUlm = () => {
    return (
        <div className="grid gap-2 bg-[#fff]">
            <MainSection section={heroSection} wide={2} index={0} ctaType={2} customClass="md:pb-10" />

            <section className="mx-auto mb-10 mt-5 flex w-screen max-w-6xl flex-col gap-8 p-4 md:-mt-8 md:mb-24 md:flex-row lg:pr-64">
                <div className="flex w-full flex-col items-start gap-5 md:text-lg">
                    <Heading text={"Psychotherapieambulanz Ulm"} size="text-lg" mdSize="md:text-xl" />

                    <div className="-mt-5 grid md:gap-1">
                        <span>Systemica Ambulanz</span>
                        <span>Münsterplatz 40</span>
                        <span>89073 Ulm</span>
                    </div>

                    <NavLink
                        href="https://www.google.com/maps/place/M%C3%BCnsterplatz+40,+89073+Ulm,+Deutschland/@48.3976551,9.9861332,17z/data=!3m1!4b1!4m10!1m2!2m1!1sM%C3%BCnsterplatz+40+Systemica!3m6!1s0x479966850be63ced:0xb0342dcffe0d6cca!8m2!3d48.3976516!4d9.9910041!15sChpNw7xuc3RlcnBsYXR6IDQwIFN5c3RlbWljYZIBEWNvbXBvdW5kX2J1aWxkaW5n4AEA!16s%2Fg%2F11c1kpw6yr?entry=ttu"
                        inline
                    />

                    <div className="mt-5 grid md:mt-8 md:gap-1">
                        <span>Systemica Ambulanz</span>
                        <span>Einsteinstraße 35</span>
                        <span>89077 Ulm</span>
                    </div>

                    <NavLink
                        href="https://www.google.com/maps/place/Einsteinstra%C3%9Fe+35,+89077+Ulm,+Deutschland/@48.3962049,9.9603039,17z/data=!3m1!4b1!4m6!3m5!1s0x4799643a44e9dd6f:0x30bb9607a70206fe!8m2!3d48.3962049!4d9.9624926!16s%2Fg%2F11cpjjz2gc"
                        inline
                    />

                    <Heading text={"Kontaktdaten"} size="text-lg" mdSize="md:text-xl mt-9 md:mt-0" />

                    <div className="-mt-6 grid gap-2 font-semibold">
                        <IconLink
                            href="tel:073171886242"
                            text="0731 7188 6242"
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

                <div className="mt-8 flex w-full flex-col items-start gap-5 md:mt-0 md:text-lg">
                    <Heading text={"Öffnungszeiten"} size="text-lg" mdSize="md:text-xl" />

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

export default PsychotherapieAmbulanzUlm;
