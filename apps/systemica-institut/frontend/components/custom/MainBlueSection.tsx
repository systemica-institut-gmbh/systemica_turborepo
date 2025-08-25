import Link from "next/link";
import Image from "next/image";

import { MainBlueSectionType } from "@interfaces/index";
import Button from "./Button";
import Heading from "./Heading";

const MainBlueSection = ({
    section,
    colors = "bg-[#e2f2f2]",
    imageClasses = "",
}: {
    section: MainBlueSectionType;
    colors?: string;
    imageClasses?: string;
}) => {
    return (
        <section className={`px-4 py-10 pb-0 ${colors}`}>
            <div className="mx-auto grid gap-8 md:pl-4 lg:max-w-6xl lg:grid-cols-2 lg:gap-16">
                <div className="mx-auto max-w-4xl">
                    {section.logo && <Image src={section.logo} alt={`${section.title} logo`} className="mb-4" />}
                    <Heading
                        text={section.title}
                        size={`text-2xl lg:text-3xl mb-4 ${colors}`}
                        mdSize={`lg:text-3xl ${section.logo ? "md:-mt-8" : "md:pt-10"} lg:leading-[2.6rem]`}
                    />

                    {section.link && (
                        <Link
                            href={section.link.href}
                            className="mx-auto mb-2 flex gap-3 text-center font-[500] lg:text-lg"
                        >
                            <span>{section.link.text}</span>
                        </Link>
                    )}

                    <p className={`mb-4 leading-[1.6] md:mb-6 lg:text-lg`}>{section.text}</p>

                    <div className="flex items-center justify-start gap-6">
                        {section.buttons.map((button, index) => (
                            <Button
                                key={index}
                                text={button.text}
                                href={button.href}
                                bgColor={button.bgColor}
                                textColor={button.color}
                            />
                        ))}
                    </div>
                </div>

                <div className={`grid items-center justify-center ${imageClasses} `}>
                    <Image src={section.img} alt={`${section.title} image`} />
                </div>
            </div>
        </section>
    );
};

export default MainBlueSection;
