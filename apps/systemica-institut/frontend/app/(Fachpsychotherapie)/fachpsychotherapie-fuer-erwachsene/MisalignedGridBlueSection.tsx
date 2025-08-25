"use client";

import { useState } from "react";

import { Chip } from "@mui/material";

import { BlueBackgroundSectionCardType } from "@interfaces/index";
import CarouselTabCard from "@components/custom/carousel/CarouselTabCard";
import CustomCarousel from "@components/custom/carousel";

const chipGroupTitles = [
    // 'verfahren',
    "zusatzqualifikationen",
    "vertiefung",
];

const MisalignedGridBlueSection = ({ cards }: { cards: BlueBackgroundSectionCardType[] }) => {
    const tabGroups = [
        // cards.slice(0, 3),
        cards.slice(3, 7),
        cards.slice(7),
    ];

    const [activeTabIndex, setActiveTabIndex] = useState(0);

    return (
        <div>
            <section className="bg-[#eff8f8] px-4 py-8 md:pb-36 md:pt-20">
                {/* chip switch */}
                <div className="mx-auto mb-5 flex max-w-fit flex-wrap items-center justify-between rounded-full bg-[#fff] md:mb-14">
                    {chipGroupTitles.map((title, index) => (
                        <Chip
                            key={index}
                            label={title.charAt(0).toUpperCase() + title.slice(1)}
                            className={`m-1 flex-1 md:text-[1rem] ${
                                activeTabIndex === index ? "bg-[#005859] text-[#fff]" : "bg-[#fff] text-[#6f7680]"
                            } hover:bg-[#005859]`}
                            variant={activeTabIndex === index ? "filled" : "outlined"}
                            onClick={() => setActiveTabIndex(index)}
                            sx={{
                                border: "none",
                                fontFamily: "var(--font-body)",
                                "& > *": {
                                    fontFamily: "var(--font-body)",
                                },
                            }}
                        />
                    ))}
                </div>

                <div className="md:hidden">
                    <CustomCarousel cards={tabGroups[activeTabIndex]} bg="bg-[#eff8f8]" cardsBg="bg-[#fff]" />
                </div>

                <div className="mx-auto hidden max-w-6xl gap-4 md:grid md:grid-cols-10 md:gap-10">
                    {tabGroups[activeTabIndex].map((card, index) => (
                        <CarouselTabCard key={index} card={card} />
                    ))}
                </div>
            </section>
        </div>
    );
};

export default MisalignedGridBlueSection;
