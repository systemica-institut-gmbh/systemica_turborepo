"use client";

import React, { useState } from "react";

interface CostItem {
    title: string;
    content: string[];
}

export function CostSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const costItems: CostItem[] = [
        {
            title: "PRIVATE HEALTH INSURANCE:",
            content: [
                "Private health insurance companies and public service health insurance providers typically cover the costs of psychotherapy. However, the extent of reimbursement depends on your individual policy terms. Therefore, please contact your private health insurance company or public service health insurance provider to inquire about the specific conditions before beginning treatment.",
                "I will gladly assist you with the application process and answer any further questions you may have in person. Please note, however, that full coverage by your insurance cannot be guaranteed.",
            ],
        },
        {
            title: "SELF-PAYERS:",
            content: [
                "As a self-payer, you have the flexibility to begin therapy immediately without waiting for insurance approval. This ensures complete confidentiality as no information needs to be shared with insurance providers.",
                "The fees are based on the official fee schedule for psychotherapists and physicians (GOPf/GOÄ). We will discuss the specific costs during our initial consultation.",
            ],
        },
        {
            title: "STATUTORY HEALTH INSURANCE:",
            content: [
                "Unfortunately, we cannot directly bill statutory health insurance companies. However, you may be eligible for reimbursement through the cost coverage procedure (Kostenerstattungsverfahren).",
                "We are happy to provide you with detailed information about this option and support you in the application process.",
            ],
        },
        {
            title: "COUPLES THERAPY AND COUNSELING / COACHING:",
            content: [
                "Couples therapy and counseling/coaching services are typically not covered by health insurance and must be paid privately.",
                "The fees are calculated according to the official fee schedule (GOPf/GOÄ), and we will discuss the exact costs with you in advance.",
            ],
        },
        {
            title: "CANCELLATION FEE:",
            content: [
                "If you need to cancel an appointment, please do so at least 24 hours in advance. Cancellations made with less than 24 hours' notice may be subject to a cancellation fee.",
                "We understand that unexpected situations can arise and will handle each case individually.",
            ],
        },
    ];

    const toggleAccordion = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="w-full bg-white py-16 lg:py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-16 xl:px-24">
                <div className="mx-auto max-w-6xl">
                    {/* Section Title */}
                    <h2 className="text-hero font-playfair text-dark-teal mb-8">
                        COST
                    </h2>

                    {/* Description */}
                    <p className="text-body text-dark-teal mb-8">
                        The billing for therapy sessions and additional services (e.g. diagnostics, written reports) is based on the{" "}
                        <span className="underline">fee schedule for psychotherapists and physicians</span> (GOPf/GOÄ).
                    </p>

                    {/* Billing Options Subheading */}
                    <h3 className="text-heading-md font-playfair text-dark-teal mb-6">
                        Billing options:
                    </h3>

                    {/* Accordion Items */}
                    <div className="space-y-4">
                        {costItems.map((item, index) => (
                            <div
                                key={index}
                                className="border border-gray-200 bg-light-teal overflow-hidden"
                            >
                                {/* Accordion Header */}
                                <button
                                    onClick={() => toggleAccordion(index)}
                                    className="flex w-full items-center justify-between p-6 text-left lg:p-8"
                                >
                                    <span className="text-body font-medium text-dark-teal uppercase">
                                        {item.title}
                                    </span>
                                    <span className="flex-shrink-0 ml-4">
                                        <svg
                                            width="24"
                                            height="24"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <circle
                                                cx="12"
                                                cy="12"
                                                r="10"
                                                stroke="currentColor"
                                                strokeWidth="1.5"
                                                className="text-orange-accent"
                                            />
                                            {openIndex === index ? (
                                                <path
                                                    d="M8 12H16"
                                                    stroke="currentColor"
                                                    strokeWidth="1.5"
                                                    strokeLinecap="round"
                                                    className="text-orange-accent"
                                                />
                                            ) : (
                                                <path
                                                    d="M12 8V16M8 12H16"
                                                    stroke="currentColor"
                                                    strokeWidth="1.5"
                                                    strokeLinecap="round"
                                                    className="text-orange-accent"
                                                />
                                            )}
                                        </svg>
                                    </span>
                                </button>

                                {/* Accordion Content */}
                                {openIndex === index && (
                                    <div className="px-6 pb-6 lg:px-8 lg:pb-8">
                                        <div className="space-y-4 border-t border-gray-200 pt-6">
                                            {item.content.map((paragraph, pIndex) => (
                                                <p key={pIndex} className="text-body text-dark-teal">
                                                    {paragraph}
                                                </p>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
