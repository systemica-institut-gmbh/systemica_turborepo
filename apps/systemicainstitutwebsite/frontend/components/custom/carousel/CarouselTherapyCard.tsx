import Image from "next/image";

import { TherapyTypesType } from "@interfaces/index";
import Button from "../Button";

const CarouselTherapyCard = ({ card }: { card: TherapyTypesType }) => {
    return (
        <div className="mr-8 px-6 pb-5 md:mr-0 md:px-2 md:pb-0">
            <div className="text-center">
                <Image src={card.image} alt={"therapy type representation"} className="mx-auto h-44 w-auto" />

                <h3 className="text-xl font-bold text-[#363f4a]">{card.title}</h3>
                <div className="mb-4 mt-2">{card.subTitle}</div>

                <Button href={card.btnHref ?? "/"} text={card.title} bgColor="bg-[#1e9091] px-4 py-2" />
            </div>

            <div className="mt-10 border-t bg-[#f7fbfb]">
                {card.cards.map((item, index) => (
                    <div key={index} className="flex flex-col items-center gap-5 py-5 md:h-36">
                        <Image src={item.icon} alt="icon image" />
                        <div className="max-w-[15rem] px-2 text-center text-[#363f4a] md:max-w-sm">{item.text}</div>
                    </div>
                ))}
            </div>

            <div className="mx-auto mt-5 w-fit">
                <Button href={card.btnHref ?? "/"} text={card.title} bgColor="bg-[#1e9091] px-4 py-2" />
            </div>
        </div>
    );
};

export default CarouselTherapyCard;
