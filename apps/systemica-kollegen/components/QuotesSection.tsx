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
            <div className="lg:mx-0 lg:px-4 xl:px-16 2xl:px-24">
                <div className="bg-[#2C5F5F] min-h-[400px] p-12 lg:p-16 xl:p-20 relative flex flex-col items-center justify-center">
                    {/* Heading */}
                    <Heading level="h2" className="text-white text-center mb-12 lg:mb-16">
                        Zufriedene Patienten
                    </Heading>

                    {/* Navigation and Content Container */}
                    <div className="w-full flex items-center justify-center gap-8 mb-12 lg:mb-16">
                        {/* Left Arrow */}
                        <button
                            onClick={goToPrevious}
                            className="text-orange-500 hover:text-orange-400 transition-colors flex-shrink-0 bg-transparent border-0 p-0"
                            aria-label="Previous testimonial"
                        >
                            <ChevronLeft size={24} />
                        </button>

                        {/* Quote Text */}
                        <div className="max-w-2xl text-center px-4 min-h-[120px] flex items-start overflow-hidden">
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
                            className="text-orange-500 hover:text-orange-400 transition-colors flex-shrink-0 bg-transparent border-0 p-0"
                            aria-label="Next testimonial"
                        >
                            <ChevronRight size={24} />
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
        </section>
    );
}
