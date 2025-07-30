"use client";

import { DotProps } from "react-multi-carousel/lib/types";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import "./style.css";

import {
    BlueBackgroundSectionCardType,
    CarouselCustomCardType,
    CarouselDateCardType,
    CarouselImageCardType,
    OpenPositionType,
    TherapyTypesType,
    VideoCardType,
} from "@interfaces/index";
import CarouselDateCard from "./CarouselDateCard";
import CarouselImageCard from "./CarouselImageCard";
import CarouselButtons from "./CarouselButtons";
import CarouselCustomCard from "./CarouselCustomCard";
import CarouselTherapyCard from "./CarouselTherapyCard";
import CarouselTabCard from "./CarouselTabCard";
import CarouselCareerCard from "./CarouselCareerCard";
import CarouselVideoCard from "./CarouselVideoCard";

interface CarouselProps {
    cards:
        | CarouselDateCardType[]
        | CarouselImageCardType[]
        | CarouselCustomCardType[]
        | TherapyTypesType[]
        | BlueBackgroundSectionCardType[]
        | OpenPositionType[]
        | VideoCardType[];
    arrows?: boolean;
    limitDots?: boolean;
    bg?: string;
    cardsBg?: string;
}

const CustomCarousel = ({ cards, arrows = false, limitDots = false, bg = "bg-[#fff]", cardsBg }: CarouselProps) => {
    const responsive = {
        superLargeDesktop: {
            breakpoint: { max: 4000, min: 3000 },
            items: 5,
        },
        desktop: {
            breakpoint: { max: 3000, min: 1024 },
            items: 3,
        },
        tablet: {
            breakpoint: { max: 1024, min: 768 },
            items: 2,
        },
        mobile: {
            breakpoint: { max: 768, min: 0 },
            items: 1,
        },
    };

    const totalItems = cards.length;
    const maxDots = 8;
    const dotInterval = Math.ceil(totalItems / maxDots);

    const indicesToShowDots = cards.length <= maxDots ? [] : Array.from({ length: maxDots }, (_, i) => i * dotInterval);

    const CustomDot = ({ onClick, ...rest }: DotProps) => {
        const { active, index = -1, carouselState } = rest;

        return (
            <li className={`${indicesToShowDots.includes(index || 0) ? "" : "hidden"} mr-1`}>
                <button
                    // className={`${
                    //   Math.max(
                    //     ...indicesToShowDots.filter((i) => i <= currentSlide)
                    //   ) === index
                    //     ? 'bg-[#686868]'
                    //     : 'bg-[#ddd]'
                    // } rounded-full w-2 h-2`}
                    className={`${active ? "bg-[#686868]" : "bg-[#ddd]"} h-2 w-2 rounded-full`}
                    onClick={onClick}
                />
            </li>
        );
    };

    return (
        <div className={`${bg} -mr-8 pt-6 md:mr-0 md:py-10`}>
            <div className="w-screen max-w-6xl lg:mx-auto">
                <Carousel
                    showDots
                    autoPlay
                    autoPlaySpeed={5000}
                    arrows={false}
                    infinite
                    responsive={responsive}
                    dotListClass="custom-dot-list"
                    customButtonGroup={
                        arrows ? (
                            <CarouselButtons next={undefined} previous={undefined} goToSlide={undefined} />
                        ) : undefined
                    }
                    customDot={limitDots ? <CustomDot /> : undefined}
                >
                    {cards.map((card, index) => {
                        switch (card.type) {
                            case "date":
                                return <CarouselDateCard key={index} card={card} />;
                            case "image":
                                return <CarouselImageCard key={index} card={card} />;
                            case "therapy":
                                return <CarouselTherapyCard key={index} card={card} />;
                            case "tab":
                                return <CarouselTabCard key={index} card={card} />;
                            case "career":
                                return <CarouselCareerCard key={index} card={card} />;
                            case "video":
                                return <CarouselVideoCard key={index} card={card} />;
                            default:
                                return <CarouselCustomCard key={index} card={card} cardsBg={cardsBg} />;
                        }
                    })}
                </Carousel>
            </div>
        </div>
    );
};

export default CustomCarousel;
