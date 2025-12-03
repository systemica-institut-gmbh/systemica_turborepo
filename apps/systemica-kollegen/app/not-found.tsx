"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Heading, Text } from "@/components/ui/typography";

export default function NotFound() {
    return (
        <div className="min-h-screen bg-white">
            <div className="lg:container lg:mx-auto lg:px-4 xl:px-16 2xl:px-24 py-20 md:py-32">
                <div className="max-w-2xl mx-6 sm:mx-8 lg:mx-0">
                    {/* Error Heading */}
                    <Heading level="h1" className="font-[family-name:var(--font-playfair)] text-[54px] leading-[65px] text-[hsl(var(--dark-teal))] mb-8">
                        Fehler
                    </Heading>

                    {/* Error Message */}
                    <Text variant="body" className="mb-8">
                        Das von Ihnen angeforderte Dokument oder die von Ihnen angeforderte Seite konnten wir leider
                        nicht finden.
                    </Text>

                    {/* Back to Homepage Link */}
                    <Link
                        href="/"
                        className="font-[family-name:var(--font-poppins)] text-[16px] leading-[24px] text-[hsl(var(--orange-accent))] flex w-fit items-center hover:underline transition-all"
                    >
                        Zurück zur Startseite
                        <ChevronRight className="ml-1 h-5 w-5" />
                    </Link>
                </div>
            </div>
        </div>
    );
}
