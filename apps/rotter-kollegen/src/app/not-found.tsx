"use client";

import React from "react";
import Link from "next/link";
import { Heading, Text } from "@/components/ui/typography";
import { ChevronRight } from "lucide-react";

export default function NotFound() {
    return (
        <div className="relative mb-64 md:mb-80">
            <div className={"grid w-full space-y-20 overflow-x-hidden md:space-y-32 md:px-24"}>
                <div className="grid grid-cols-1 overflow-x-hidden lg:grid-cols-3 lg:gap-0">
                    <div className="space-y-8 lg:col-span-2 lg:pr-8">
                        {/* Error Heading */}
                        {/* add the 404 page  */}
                        <Heading level="h1" className="mb-6">
                            Fehler
                        </Heading>

                        {/* Error Message */}
                        <Text variant="body" className="mb-8 max-w-2xl">
                            Das von Ihnen angeforderte Dokument oder die von Ihnen angeforderte Seite konnten wir leider
                            nicht finden.
                        </Text>

                        {/* Back to Homepage Link */}
                        <Link href="/" className="md:text-paragraph text-primary flex w-fit items-center font-medium">
                            Zurück zur Startseite
                            <ChevronRight className="ml-1 h-4 w-4" />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
