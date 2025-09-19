import Heading from "@/components/custom/Heading";
import { generateMetadataFactory } from "@rrfo/seo/nextjs";
import { createPageMetadata } from "@/config/seo";

export const generateMetadata = generateMetadataFactory(async () => {
    const title = "Patient:innenportal | Systemica Ambulanz";
    const description =
        "Unsere Ambulanz für systemische Psychotherapie bietet Einzel- und Gruppenbehandlungen. Anerkannt durch alle gesetzlichen und privaten Krankenkassen.";

    return createPageMetadata(title, description);
}) as any;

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
        <div className="grid gap-2 bg-[#fff]">
            <section className="mx-auto max-w-6xl">
                <div className="mx-auto">
                    <SystemicaLogoVideo />
                </div>

                <div className="mx-auto mb-20 grid max-w-[22rem] gap-6 text-center text-lg md:-mt-20">
                    <Heading text={"In Umsetzung"} size="text-[2.6rem]" mdSize="md:pt-10" />
                    <p>Diese Funktion wird derzeit überarbeitet und wird in Kürze zur Vefügung stehen.</p>
                </div>
            </section>
        </div>
    );
};

export default Patientinnenportal;
