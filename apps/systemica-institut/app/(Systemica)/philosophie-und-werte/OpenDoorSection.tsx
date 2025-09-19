import Image from "next/image";

import NavLink from "@components/custom/NavLink";
import Heading from "@components/custom/Heading";
import { HomeSectionType } from "@interfaces/index";

const OpenDoorSection = ({ doorSection }: { doorSection: HomeSectionType }) => {
    return (
        <section className="mx-auto max-w-6xl px-4 py-10 md:z-10 md:grid md:grid-cols-2 md:items-center md:justify-between md:gap-10 md:px-0">
            <div className="mx-auto mb-6 w-1/2 md:mb-2 md:w-full">
                <Image src={doorSection.image!} alt="Open door image" />
            </div>

            <div>
                <Heading text={doorSection.title} size="text-2xl" mdSize="md:text-4xl" />
                <p>{doorSection.text}</p>

                <ul className="hidden md:mt-5 md:block">
                    {doorSection.links?.map((link, index) => (
                        <NavLink
                            href={link.href}
                            text={link.text}
                            key={index}
                            color="text-[#005859]"
                            inline
                            target={link.target ?? "_self"}
                        />
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default OpenDoorSection;
