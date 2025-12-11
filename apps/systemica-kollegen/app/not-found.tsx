"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Heading, Text } from "@/components/ui/typography";

export default function NotFound() {
    return (
        <div className="min-h-screen bg-white">
            <div className="py-20 lg:container md:py-32 lg:mx-auto lg:px-4 xl:px-16 2xl:px-24">
                <div className="mx-6 max-w-2xl sm:mx-8 lg:mx-0">
                    {/* Error Heading */}
                    <Heading
                        level="h1"
                        className="text-primary-text mb-8 font-[family-name:var(--font-playfair)] text-[54px] leading-[65px]"
                    >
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
                        className="flex w-fit items-center font-[family-name:var(--font-poppins)] text-[16px] leading-[24px] text-[hsl(var(--orange-accent))] transition-all hover:underline"
                    >
                        Zurück zur Startseite
                        <ChevronRight className="ml-1 h-5 w-5" />
                    </Link>
                </div>
            </div>
        </div>
    );
}
