"use client";

import React, { useState } from "react";
import { Heading, Text } from "@/components/ui/typography";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
    {
        text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
        text: "Die Leute sahen nur meine Stärke. Aber ich bin sehr sensibel und auch schwach. Was sich geändert hat? Ich mag meine sensible Seite und verstecke meine Schwächen nicht mehr.",
    },
    {
        text: "Die Behandlung war sehr professionell und ich habe mich von Anfang an gut aufgehoben gefühlt. Die Ergebnisse haben meine Erwartungen übertroffen.",
    },
];

export function QuotesSection() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);

    const goToPrevious = () => {
        if (isAnimating) return;
        setIsAnimating(true);
        setCurrentIndex((prevIndex) => (prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1));
        setTimeout(() => setIsAnimating(false), 500);
    };

    const goToNext = () => {
        if (isAnimating) return;
        setIsAnimating(true);
        setCurrentIndex((prevIndex) => (prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1));
        setTimeout(() => setIsAnimating(false), 500);
    };

    return (
        <section className="w-full bg-white py-16 lg:py-12">
            {/* Desktop Version - Contained */}
            <div className="hidden lg:mx-0 lg:block lg:px-4 xl:px-16 2xl:px-24">
                <div className="bg-light-teal relative flex min-h-[400px] flex-col p-12 lg:p-12 xl:p-14">
                    {/* Heading */}
                    <Heading level="h2" className="text-primary-text mb-8 text-center">
                        Zufriedene Patienten
                    </Heading>

                    {/* Content Container with Grid - Centered */}
                    <div className="flex flex-1 items-center">
                        <div className="mx-auto grid w-full max-w-5xl grid-cols-[auto_1fr_auto] items-center gap-8">
                            {/* Left Arrow */}
                            <button
                                onClick={goToPrevious}
                                className="flex-shrink-0 justify-self-start border-0 bg-transparent p-0 text-orange-500 transition-colors hover:text-orange-400"
                                aria-label="Previous testimonial"
                            >
                                <ChevronLeft size={32} />
                            </button>

                            {/* Quote Text */}
                            <div className="justify-self-center overflow-hidden px-4 text-center">
                                <div key={currentIndex} className="animate-slide-in w-full">
                                    <Text variant="body" className="text-primary-text">
                                        {testimonials[currentIndex].text}
                                    </Text>
                                </div>
                            </div>

                            {/* Right Arrow */}
                            <button
                                onClick={goToNext}
                                className="flex-shrink-0 justify-self-end border-0 bg-transparent p-0 text-orange-500 transition-colors hover:text-orange-400"
                                aria-label="Next testimonial"
                            >
                                <ChevronRight size={32} />
                            </button>
                        </div>
                    </div>

                    {/* Pagination Dots - At Bottom */}
                    <div className="mt-8 flex justify-center gap-2">
                        {testimonials.map((_, index) => (
                            <span
                                key={index}
                                onClick={() => setCurrentIndex(index)}
                                style={{
                                    backgroundColor: index === currentIndex ? "hsl(18, 60%, 56%)" : "white",
                                }}
                                className="block h-1.5 w-1.5 cursor-pointer rounded-full transition-colors"
                                tabIndex={0}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter" || e.key === " ") {
                                        setCurrentIndex(index);
                                    }
                                }}
                                aria-label={`Go to testimonial ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* Mobile/Tablet Version - Full Width */}
            <div className="bg-light-teal relative left-[50%] right-[50%] -ml-[50vw] -mr-[50vw] min-h-[400px] w-screen py-12 md:py-16 lg:hidden flex flex-col">
                {/* Heading */}
                <Heading level="h2" className="text-primary-text mb-8 px-6 text-center">
                    Zufriedene Patienten
                </Heading>

                {/* Content Container with Grid - Centered */}
                <div className="flex-1 flex items-center">
                    <div className="grid w-full grid-cols-[28px_1fr_28px] items-center gap-2 px-6 md:grid-cols-[56px_1fr_56px] md:gap-2 md:px-10">
                        {/* Left Arrow */}
                        <button
                            onClick={goToPrevious}
                            className="hover:text-orange-accent text-orange-accent justify-self-start border-0 bg-transparent p-0 transition-colors"
                            aria-label="Previous testimonial"
                        >
                            <ChevronLeft size={28} />
                        </button>

                        {/* Quote Text */}
                        <div className="overflow-hidden px-4 text-center md:px-8">
                            <div key={currentIndex} className="animate-slide-in w-full">
                                <Text variant="body" className="text-primary-text">
                                    {testimonials[currentIndex].text}
                                </Text>
                            </div>
                        </div>

                        {/* Right Arrow */}
                        <button
                            onClick={goToNext}
                            className="text-orange-accent hover:text-orange-accent justify-self-end border-0 bg-transparent p-0 transition-colors"
                            aria-label="Next testimonial"
                        >
                            <ChevronRight size={28} />
                        </button>
                    </div>
                </div>

                {/* Pagination Dots - At Bottom */}
                <div className="flex justify-center gap-2 px-6 mt-8">
                    {testimonials.map((_, index) => (
                        <span
                            key={index}
                            onClick={() => setCurrentIndex(index)}
                            style={{
                                backgroundColor: index === currentIndex ? "hsl(18, 60%, 56%)" : "white",
                            }}
                            className="block h-1.5 w-1.5 cursor-pointer rounded-full transition-colors"
                            tabIndex={0}
                            onKeyDown={(e) => {
                                if (e.key === "Enter" || e.key === " ") {
                                    setCurrentIndex(index);
                                }
                            }}
                            aria-label={`Go to testimonial ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
