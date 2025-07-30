import Image from "next/image";

import Heading from "../Heading";
import { BlueBackgroundSectionCardType } from "@interfaces/index";

const CarouselTabCard = ({ card }: { card: BlueBackgroundSectionCardType }) => {
    return (
        <div
            className={`mr-8 grid h-full justify-between rounded-2xl bg-[#fff] md:mr-0 md:flex md:h-auto md:flex-col ${card.gridClasses}`}
        >
            <div className="p-6">
                <Heading text={card.title} size="text-2xl" mdSize="md:text-3xl" />

                <p className="md:text-lg">{card.text}</p>
            </div>

            <div className={`flex w-full flex-col items-center justify-end rounded-b-2xl`}>
                <Image src={card.image} alt={`${card.title} photo`} className="w-auto rounded-b-2xl" />
            </div>
        </div>
    );
};

export default CarouselTabCard;
