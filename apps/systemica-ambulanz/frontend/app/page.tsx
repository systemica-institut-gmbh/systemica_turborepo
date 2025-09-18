import MainSection from "@/components/custom/MainSection";
import { homeShadedSection, homeWhiteSections } from "./data";

export default function Home() {
    return (
        <div className="mb-2 grid gap-2 bg-[#fff]">
            <>
                {homeWhiteSections.map((section, index) => (
                    <MainSection
                        key={index}
                        section={section}
                        wide={index === 0 ? 2 : 0}
                        index={index}
                        customClass=""
                    />
                ))}
            </>

            <div className="grid gap-2 bg-[#fff] md:grid-cols-2 md:[&_.image-div]:max-w-3xl">
                {homeShadedSection.map((section, index) => (
                    <MainSection key={index} section={section} index={index} hasCta={false} />
                ))}
            </div>
        </div>
    );
}
