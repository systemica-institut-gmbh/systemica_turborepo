"use client";

import { useState } from "react";
import Link from "next/link";

import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@repo/ui-shadcn/sheet";
import { Button } from "@repo/ui-shadcn/button";
import { Card } from "@repo/ui-shadcn/card";
import { Separator } from "@repo/ui-shadcn/separator";
import { ArrowLeft, Calendar, ChevronRight, Phone, X } from "lucide-react";
import { cn } from "@repo/utils";

import { locationsData } from "@/config/location";
import { metropolis } from "@/fonts/metropolis";

export default function LocationSheet() {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedLocationId, setSelectedLocationId] = useState<string | null>(null);

    const selectedLocation = selectedLocationId ? locationsData.find((loc) => loc.id === selectedLocationId) : null;

    const handleBack = () => {
        setSelectedLocationId(null);
    };

    return (
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
                <Button
                    variant={"ghost"}
                    size={"icon"}
                    className={
                        "bg-primary group fixed bottom-4 right-4 h-12 w-12 rounded-full shadow-lg hover:bg-teal-700"
                    }
                    aria-label={"Open locations and contact information"}
                >
                    <Phone className={"relative z-10 h-6 w-6 text-white"} />
                    {/* Glowing dot */}
                    <span className={"absolute right-1 top-0 z-0 h-3 w-3 rounded-full bg-pink-500"} />
                    <span className={"absolute right-1 top-0 z-0 h-3 w-3 animate-ping rounded-full bg-pink-500"} />
                </Button>
            </SheetTrigger>
            <SheetContent side={"floating"} className={"flex flex-col bg-white shadow-lg sm:p-0"}>
                <SheetHeader className={"relative p-4 pb-0"}>
                    <div className={"my-0 flex w-fit items-center justify-between"}>
                        {selectedLocationId && (
                            <Button variant={"ghost"} size={"icon"} onClick={handleBack} className={"-ml-2 mb-4"}>
                                <ArrowLeft className={"h-8 w-8 text-gray-700"} />
                                <span className={"sr-only"}>Back</span>
                            </Button>
                        )}
                        {!selectedLocationId && (
                            <SheetTitle
                                className={cn(
                                    "text-secondary flex-grow text-center text-xl font-semibold",
                                    metropolis.className
                                )}
                            >
                                Unsere Standorte
                            </SheetTitle>
                        )}
                    </div>
                </SheetHeader>

                <div className={"relative flex-1 overflow-hidden"}>
                    {/* Container for both views with sliding animation */}
                    <div
                        className={cn(
                            "flex h-full w-[200%] transition-transform duration-300 ease-in-out",
                            selectedLocationId ? "-translate-x-1/2" : "translate-x-0"
                        )}
                    >
                        {/* Location List View */}
                        <div className={"w-1/2 shrink-0 space-y-3 overflow-y-auto px-5 pb-5"}>
                            <div className={"grid"}>
                                {locationsData.map((location) => (
                                    <button
                                        key={location.id}
                                        onClick={() => setSelectedLocationId(location.id)}
                                        className={
                                            "text-paragraph text-primary hover:text-primary flex items-center py-2 font-medium transition-colors"
                                        }
                                    >
                                        {location.name}
                                        <ChevronRight />
                                    </button>
                                ))}
                            </div>

                            <Separator className={""} />

                            <div className={"grid space-y-2"}>
                                <h3 className={"text-secondary text-lg"}>Kontaktaufnahme</h3>
                                <p className={"text-secondary-foreground"}>
                                    Bitte kontaktieren Sie uns telefonisch oder mittels unseres Kontaktformulars.
                                </p>
                                <Link
                                    href={"tel:+4900000000"}
                                    className={"text-primary flex items-center gap-2 hover:underline"}
                                >
                                    <Phone className={"h-5 w-5"} />
                                    <span className={"font-medium"}>+49 0000 0000</span>
                                </Link>
                                <Link href={"#"} className={"text-primary flex items-center gap-2 hover:underline"}>
                                    <Calendar className={"h-5 w-5"} />
                                    <span className={"font-medium"}>Termin anfragen</span>
                                </Link>
                            </div>

                            <Card className={"border-red-300 bg-red-50 p-4 text-red-700"}>
                                <h4 className={"mb-2"}>Akute Notfälle und Krisen</h4>
                                <p className={"text-sm"}>
                                    In akuten psychischen Notfällen oder Krisen wenden Sie sich bitte an die bundesweite
                                    Notfallnummer 112.
                                </p>
                            </Card>
                        </div>

                        {/* Location Detail View */}
                        <div className={"w-1/2 shrink-0 overflow-y-auto px-4 pb-5"}>
                            {selectedLocation && (
                                <div className={"grid space-y-4"}>
                                    <div className={cn("text-secondary text-2xl font-bold", metropolis.className)}>
                                        {selectedLocation?.name}
                                    </div>
                                    <div className={"text-paragraph text-secondary-foreground leading-relaxed"}>
                                        {selectedLocation.address.map((line, index) => (
                                            <p key={index}>{line}</p>
                                        ))}
                                    </div>
                                    <Link
                                        href={selectedLocation.navigationLink}
                                        target={"_blank"}
                                        rel={"noopener noreferrer"}
                                        className={
                                            "text-paragraph text-primary flex items-center justify-start font-medium hover:underline"
                                        }
                                    >
                                        Navigation
                                        <ChevronRight />
                                    </Link>
                                    <Link
                                        href={selectedLocation.locationLink}
                                        className={
                                            "text-paragraph text-primary flex items-center justify-start font-medium hover:underline"
                                        }
                                    >
                                        Zum Standort
                                        <ChevronRight />
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    );
}
