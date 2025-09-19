import MainSection from "@/components/custom/MainSection";
import { heroSection } from "./data";
import SectionFooter from "@/components/custom/SectionFooter";
import FormSection from "./FormSection";
import { generateMetadataFactory } from "@rrfo/seo/nextjs";
import { createPageMetadata } from "@/config/seo";

export const generateMetadata = generateMetadataFactory(async () => {
    const title = "Ihr Behandlungserfolg Ist Uns Wichtig | Systemica Ambulanz";
    const description =
        "Behandlungserfolg | Auf dieser Seite können Sie, die bei uns durchgeführte Behandlung anonym evaluieren und uns ein Feedback hinterlassen.";

    return createPageMetadata(title, description);
}) as any;

const IhrBehandlungserfolgIstUnsWichtig = () => {
    return (
        <div className="grid gap-2 bg-[#fff]">
            <MainSection section={heroSection} wide={1} index={0} customClass="mb-14 md:mb-6" />

            <FormSection />

            <div className="mt-4 md:mt-10">
                <SectionFooter />
            </div>
        </div>
    );
};

export default IhrBehandlungserfolgIstUnsWichtig;
