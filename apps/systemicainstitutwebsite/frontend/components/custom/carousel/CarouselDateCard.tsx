import { CarouselDateCardType } from "@interfaces/index";
import NavLink from "../NavLink";
import { formatDate } from "@utils/lib";

const CarouselDateCard = ({ card }: { card: CarouselDateCardType }) => {
    return (
        <div className="mr-10 flex w-screen flex-col gap-2 p-4">
            <p className="text-sm">{formatDate(card.date)}</p>
            <h3 className="font-bold text-[#363f4a]">{card.title}</h3>
            <p className="max-w-[22rem] text-sm">{card.description}</p>

            <NavLink href={card.link} text={"Artikel lesen"} color="text-[#005859] text-sm" target="_self" inline />
        </div>
    );
};

export default CarouselDateCard;
