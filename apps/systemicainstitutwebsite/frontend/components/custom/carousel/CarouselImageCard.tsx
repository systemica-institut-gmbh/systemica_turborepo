import Image from "next/image";

import { CarouselImageCardType } from "@interfaces/index";
import Link from "next/link";

const CarouselImageCard = ({ card }: { card: CarouselImageCardType }) => {
    return (
        <Link
            href={card.href}
            className="mx-auto grid h-full place-items-center gap-2 pt-2 text-[#6f7680] md:flex md:flex-col md:justify-end md:gap-3"
        >
            <div className="grid w-52 place-items-center">
                <Image src={card.image} alt={card.type} />
            </div>
            <p className="w-52 pb-2 text-center text-sm md:w-fit">{card.text}</p>
        </Link>
    );
};

export default CarouselImageCard;
