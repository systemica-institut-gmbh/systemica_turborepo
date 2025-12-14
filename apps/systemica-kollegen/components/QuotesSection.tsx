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
        setCurrentIndex((prevIndex) =>
            prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
        );
        setTimeout(() => setIsAnimating(false), 500);
    };

    const goToNext = () => {
        if (isAnimating) return;
        setIsAnimating(true);
        setCurrentIndex((prevIndex) =>
            prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
        );
        setTimeout(() => setIsAnimating(false), 500);
    };

    return (
        <section className="w-full bg-white py-16 lg:py-20">
            {/* Desktop Version - Contained */}
            <div className="hidden lg:block lg:mx-0 lg:px-4 xl:px-16 2xl:px-24">
                <div className="bg-[#2C5F5F] min-h-[400px] p-12 lg:p-16 xl:p-20 relative">
                    {/* Heading */}
                    <Heading level="h2" className="text-white text-center mb-12 lg:mb-16">
                        Zufriedene Patienten
                    </Heading>

                    {/* Content Container with Grid */}
                    <div className="grid grid-cols-[auto_1fr_auto] items-center gap-8 mb-12 lg:mb-16 max-w-5xl mx-auto">
                        {/* Left Arrow */}
                        <button
                            onClick={goToPrevious}
                            className="text-orange-500 hover:text-orange-400 transition-colors flex-shrink-0 bg-transparent border-0 p-0 justify-self-start"
                            aria-label="Previous testimonial"
                        >
                            <ChevronLeft size={32} />
                        </button>

                        {/* Quote Text */}
                        <div className="text-center px-4 min-h-[120px] flex items-start overflow-hidden justify-self-center">
                            <div
                                key={currentIndex}
                                className="w-full animate-slide-in"
                            >
                                <Text variant="body" className="text-white">
                                    {testimonials[currentIndex].text}
                                </Text>
                            </div>
                        </div>

                        {/* Right Arrow */}
                        <button
                            onClick={goToNext}
                            className="text-orange-500 hover:text-orange-400 transition-colors flex-shrink-0 bg-transparent border-0 p-0 justify-self-end"
                            aria-label="Next testimonial"
                        >
                            <ChevronRight size={32} />
                        </button>
                    </div>

                    {/* Pagination Dots */}
                    <div className="flex gap-2 justify-center">
                        {testimonials.map((_, index) => (
                            <span
                                key={index}
                                onClick={() => setCurrentIndex(index)}
                                style={{
                                    backgroundColor: index === currentIndex ? 'hsl(18, 60%, 56%)' : 'white',
                                }}
                                className="w-1.5 h-1.5 rounded-full transition-colors cursor-pointer block"
                                tabIndex={0}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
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
            <div className="lg:hidden w-screen relative left-[50%] right-[50%] -ml-[50vw] -mr-[50vw] bg-[#2C5F5F] min-h-[400px] py-12 md:py-16">
                {/* Heading */}
                <Heading level="h2" className="text-white text-center mb-12 md:mb-16 px-6">
                    Zufriedene Patienten
                </Heading>

                {/* Content Container with Grid - Full Width */}
                <div className="grid grid-cols-[28px_1fr_28px] md:grid-cols-[56px_1fr_56px] items-center gap-4 md:gap-6 mb-12 md:mb-16 w-full px-6 md:px-10">
                    {/* Left Arrow */}
                    <button
                        onClick={goToPrevious}
                        className="text-orange-500 hover:text-orange-400 transition-colors bg-transparent border-0 p-0 justify-self-start"
                        aria-label="Previous testimonial"
                    >
                        <ChevronLeft size={28} />
                    </button>

                    {/* Quote Text */}
                    <div className="text-center px-4 md:px-8 min-h-[120px] flex items-center overflow-hidden">
                        <div
                            key={currentIndex}
                            className="w-full animate-slide-in"
                        >
                            <Text variant="body" className="text-white">
                                {testimonials[currentIndex].text}
                            </Text>
                        </div>
                    </div>

                    {/* Right Arrow */}
                    <button
                        onClick={goToNext}
                        className="text-orange-500 hover:text-orange-400 transition-colors bg-transparent border-0 p-0 justify-self-end"
                        aria-label="Next testimonial"
                    >
                        <ChevronRight size={28} />
                    </button>
                </div>

                {/* Pagination Dots */}
                <div className="flex gap-2 justify-center px-6">
                    {testimonials.map((_, index) => (
                        <span
                            key={index}
                            onClick={() => setCurrentIndex(index)}
                            style={{
                                backgroundColor: index === currentIndex ? 'hsl(18, 60%, 56%)' : 'white',
                            }}
                            className="w-1.5 h-1.5 rounded-full transition-colors cursor-pointer block"
                            tabIndex={0}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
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
