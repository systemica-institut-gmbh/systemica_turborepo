import SectionComponentSwitch from "@/components/custom/SectionComponentSwitch";
import { gridSectionsData } from "./data";
import Heading from "@/components/custom/Heading";
import { createPageMetadata } from "@/config/seo";
import { generateMetadataFactory } from "@rrfo/seo/nextjs";

const currYear = new Date().getFullYear();

export const generateMetadata = generateMetadataFactory(async () => {
    const title = `Datenschutzerklärung | Systemica Ambulanz ${currYear}`;
    const description =
        "Anbei finden Sie Erklärungen, wie wir Ihre Daten bei Systemica schützen und verarbeiten. In unserer Datenschutzerklärung finden Sie auch Hinweise zu Cookies.";

    return createPageMetadata(title, description);
}) as any;

const Datenschutzerklarung = () => {
    return (
        <div className="bg-[#fff] md:-mt-20 md:pt-20">
            <div className="mx-auto mt-5 w-screen max-w-6xl px-4 pt-2">
                <div className="mb-6 mt-4 max-w-xl md:-mb-2 md:mt-0">
                    <Heading text={"Datenschutzerklärung"} size="text-3xl" mdSize="md:text-5xl md:leading-[4rem]" />
                </div>
            </div>

            <div className="[&_h2]:mb-1 md:[&_h2]:mb-3 md:[&_h2]:pt-3 md:[&_h2]:leading-7 lg:[&_h2]:mb-3">
                <SectionComponentSwitch gridSectionsData={gridSectionsData} />
            </div>
        </div>
    );
};

export default Datenschutzerklarung;
