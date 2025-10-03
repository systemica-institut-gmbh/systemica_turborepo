import { Metadata } from "next";
import { createMetadata } from "@repo/seo/nextjs";
import { seoConfig } from "@/config/seo";

import Heading from "@/components/custom/Heading";

const SystemicaLogoVideo = () => {
    return (
        <video width="full" autoPlay loop muted preload="none">
            <source src="/videos/systemicaWhiteVideoLogo.mp4" type="video/mp4" />
            Your browser does not support the video tag.
        </video>
    );
};

const Patientinnenportal = () => {
    return (
        <div className="grid gap-2 bg-[#fff] pt-5">
            <section className="mx-auto max-w-5xl">
                <div className="mx-auto">
                    <SystemicaLogoVideo />
                </div>

                <div className="mx-auto mb-20 grid max-w-[22rem] gap-2 text-center md:-mt-20">
                    <Heading text={"In Umsetzung"} size="text-3xl" mdSize="md:pt-10 md:text-5xl" />
                    <p className="px-4 md:text-lg">
                        Diese Funktion wird derzeit gestaltet und steht bald zur Verfügung.
                    </p>
                </div>
            </section>
        </div>
    );
};

export default Patientinnenportal;
