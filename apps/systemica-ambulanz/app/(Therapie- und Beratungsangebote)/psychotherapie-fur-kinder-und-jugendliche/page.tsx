import MainSection from "@/components/custom/MainSection";
import { gridSectionsData, heroSection } from "./data";
import SectionComponentSwitch from "@/components/custom/SectionComponentSwitch";
import { generateMetadataFactory } from "@rrfo/seo/nextjs";
import { createPageMetadata } from "@/config/seo";

export const generateMetadata = generateMetadataFactory(async () => {
    const title = "Systemische Psychotherapie Für Kinder und Jugendliche";
    const description =
        "Systemische Psychotherapie für Kinder und Jugendliche bei herausfordernden Krisen und Problemen. Gemeinsam in die Psychotherapie.";

    return createPageMetadata(title, description);
}) as any;

const PsychotherapieFurKinderUndJugendliche = () => {
    return (
        <div className="bg-[#fff]">
            <MainSection section={heroSection} wide={2} index={0} customClass="mb-20 md:mb-10" />

            <SectionComponentSwitch gridSectionsData={gridSectionsData} />
        </div>
    );
};

export default PsychotherapieFurKinderUndJugendliche;
