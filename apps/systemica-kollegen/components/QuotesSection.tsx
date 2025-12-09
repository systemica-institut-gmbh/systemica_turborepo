"use client";
import React, { useState } from "react";
import { Heading, Text } from "./ui/typography";

function QuotesSection() {
    const [currentQuote, setCurrentQuote] = useState(0);
    const [direction, setDirection] = useState<"next" | "prev">("next");

    const quotes = [
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.",
        "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.",
        "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore.",
    ];

    const handlePrevQuote = () => {
        setDirection("prev");
        setCurrentQuote((prev) => (prev === 0 ? quotes.length - 1 : prev - 1));
    };

    const handleNextQuote = () => {
        setDirection("next");
        setCurrentQuote((prev) => (prev === quotes.length - 1 ? 0 : prev + 1));
    };

    return (
        <section className="w-full bg-dark-teal py-24 lg:py-28">
            <div className="container mx-auto px-4 lg:px-4 xl:px-16 2xl:px-24">
                {/* Title */}
                <div className="mb-16 text-center">
                    <Heading level="h2" className="text-white">
                        Zufriedene Patienten
                    </Heading>
                </div>

                {/* Quote Carousel */}
                <div className="flex items-center justify-center gap-6 lg:gap-12">
                    {/* Left Arrow */}
                    <button
                        onClick={handlePrevQuote}
                        className="text-coral flex-shrink-0 bg-transparent transition-opacity hover:opacity-70"
                        aria-label="Previous quote"
                    >
                        <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-8 w-8 lg:h-10 lg:w-10"
                        >
                            <path
                                d="M15 18L9 12L15 6"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </button>

                    {/* Quote Text */}
                    <div className="flex min-h-[120px] flex-1 items-center justify-center overflow-hidden lg:min-h-[100px]">
                        <div className="relative w-full max-w-2xl">
                            {quotes.map((quote, index) => {
                                const isActive = index === currentQuote;
                                const isPrev =
                                    direction === "next"
                                        ? index === currentQuote - 1 ||
                                          (currentQuote === 0 && index === quotes.length - 1)
                                        : index === currentQuote + 1 ||
                                          (currentQuote === quotes.length - 1 && index === 0);

                                return (
                                    <div
                                        key={index}
                                        className={`transition-all duration-500 ease-in-out ${
                                            isActive
                                                ? "translate-x-0 opacity-100"
                                                : isPrev
                                                  ? direction === "next"
                                                      ? "absolute left-0 top-0 w-full -translate-x-full opacity-0"
                                                      : "absolute left-0 top-0 w-full translate-x-full opacity-0"
                                                  : direction === "next"
                                                    ? "absolute left-0 top-0 w-full translate-x-full opacity-0"
                                                    : "absolute left-0 top-0 w-full -translate-x-full opacity-0"
                                        }`}
                                    >
                                        <Text
                                            variant="body"
                                            weight="light"
                                            className="font-poppins text-center text-[16px] leading-[24px] text-white lg:text-[18px] lg:leading-[27px]"
                                        >
                                            {quote}
                                        </Text>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Right Arrow */}
                    <button
                        onClick={handleNextQuote}
                        className="text-coral flex-shrink-0 bg-transparent transition-opacity hover:opacity-70"
                        aria-label="Next quote"
                    >
                        <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-8 w-8 lg:h-10 lg:w-10"
                        >
                            <path
                                d="M9 18L15 12L9 6"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </button>
                </div>

                {/* Dots Indicator */}
                <div className="mt-12 flex items-center justify-center gap-3">
                    {quotes.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentQuote(index)}
                            className={`h-2.5 w-2.5 rounded-full transition-colors lg:h-3 lg:w-3 ${
                                currentQuote === index ? "bg-white" : "bg-coral"
                            }`}
                            aria-label={`Go to quote ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

export { QuotesSection };
