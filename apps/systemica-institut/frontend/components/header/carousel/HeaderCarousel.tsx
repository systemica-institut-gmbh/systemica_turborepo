import CustomCarousel from "@components/custom/carousel";
import { carouselCards } from "./carouselData";
import CarouselImageCard from "@components/custom/carousel/CarouselImageCard";
import { CarouselImageCardType } from "@interfaces/index";

const HeaderCarousel = ({ cards = carouselCards }: { cards?: CarouselImageCardType[] }) => {
    const maxWidth = cards.length < 4 ? "max-w-6xl" : "max-w-[90rem]";
    return (
        <>
            <div className="md:hidden">
                <CustomCarousel cards={cards} arrows />
            </div>

            <div className="hidden py-4 md:block">
                <div className={`w-screen ${maxWidth} flex h-full items-center justify-end md:items-end lg:mx-auto`}>
                    {cards.map((card, index) => (
                        <CarouselImageCard key={index} card={card} />
                    ))}
                </div>
            </div>
        </>
    );
};

export default HeaderCarousel;
