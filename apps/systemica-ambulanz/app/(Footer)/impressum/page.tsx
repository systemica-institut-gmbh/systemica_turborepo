import SectionComponentSwitch from "@/components/custom/SectionComponentSwitch";
import { gridSectionsData } from "./data";
import Heading from "@/components/custom/Heading";
import { createPageMetadata } from "@/config/seo";
import { generateMetadataFactory } from "@rrfo/seo/nextjs";

export const generateMetadata = generateMetadataFactory(async () => {
    const title = "Impressum | Systemica Ambulanz Für Psychotherapie";
    const description =
        "Impressum | Die Systemica Ambulanzen sind kassenärztlich ermächtigt und als Ausbildungsstätte für Systemische Therapie staatlich anerkannt.";

    return createPageMetadata(title, description);
}) as any;

const Impressum = () => {
    return (
        <div className="bg-[#fff] md:-mt-20 md:pt-20">
            <div className="mx-auto mt-5 w-screen max-w-6xl px-4 pt-2">
                <div className="mb-6 mt-4 max-w-xl md:-mb-2 md:mt-0">
                    <Heading text={"Impressum"} size="text-3xl" mdSize="md:text-5xl md:leading-[4rem]" />
                </div>
            </div>

            <div className="[&_h2]:mb-1 md:[&_h2]:mb-3 md:[&_h2]:pt-3 md:[&_h2]:leading-7 lg:[&_h2]:mb-3">
                <SectionComponentSwitch gridSectionsData={gridSectionsData} />
            </div>
        </div>
    );
};

export default Impressum;
