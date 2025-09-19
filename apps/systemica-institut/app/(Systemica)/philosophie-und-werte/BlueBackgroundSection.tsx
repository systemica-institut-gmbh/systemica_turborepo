import Heading from "@components/custom/Heading";
import { BlueBackgroundSectionCardType } from "@interfaces/index";
import Image from "next/image";

const BlueBackgroundSection = ({ cards }: { cards: BlueBackgroundSectionCardType[] }) => {
    return (
        <section className="bg-[#eff8f8] px-4 py-14 md:-mt-28 md:pb-28 md:pt-40">
            <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-10 md:gap-10">
                {cards.map((card, index) => (
                    <div key={index} className={`rounded-2xl bg-[#fff] ${card.gridClasses}`}>
                        <div className="p-6">
                            <Heading text={card.title} size="text-2xl" mdSize="md:text-3xl" />

                            <p>{card.text}</p>
                        </div>

                        <div className={`${index === 1 ? "" : "p-6"} grid w-full place-items-center`}>
                            <Image src={card.image} alt={`${card.title} photo`} />
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default BlueBackgroundSection;
