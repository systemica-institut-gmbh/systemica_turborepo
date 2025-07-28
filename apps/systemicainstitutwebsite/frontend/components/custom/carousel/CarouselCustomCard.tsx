import Image from "next/image";

import { CarouselCustomCardType } from "@interfaces/index";
import NavLink from "../NavLink";

const CarouselCustomCard = ({ card, cardsBg }: { card: CarouselCustomCardType; cardsBg?: string }) => {
    return (
        <div
            className={`mx-4 flex h-full flex-col justify-start gap-5 rounded-lg px-4 py-6 md:px-10 md:py-10 ${cardsBg}`}
        >
            <div>
                <h3 className="mb-3 text-2xl font-bold text-[#363f4a] md:mb-6 md:text-3xl">{card.title}</h3>

                <div className={`flex flex-col gap-4 md:gap-8`}>
                    {card.content.map((content, index) => (
                        <div key={index} className="md:text-lg">
                            {content}
                        </div>
                    ))}
                </div>
            </div>

            {card.image ? (
                <div className="-mb-6 flex flex-1 flex-col justify-start gap-5 md:-mb-10">
                    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 md:w-full">
                        {card.links?.map((link, index) => (
                            <NavLink
                                href={link.href}
                                text={link.text}
                                key={index}
                                color="text-[#005859] md:text-lg"
                                target={"_self"}
                                inline
                            />
                        ))}
                    </div>

                    {card.image && (
                        <div className="mt-auto">
                            <Image src={card.image} alt={`image of ${card.title}`} />
                        </div>
                    )}
                </div>
            ) : (
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 md:w-fit">
                    {card.links?.map((link, index) => (
                        <NavLink
                            href={link.href}
                            text={link.text}
                            key={index}
                            color="text-[#005859] md:text-lg"
                            target={"_self"}
                            inline
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default CarouselCustomCard;
