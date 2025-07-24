"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@repo/ui-shadcn/sheet";
import { Button } from "@repo/ui-shadcn/button";
import { Card } from "@repo/ui-shadcn/card";
import { Separator } from "@repo/ui-shadcn/separator";
import { Calendar, ChevronLeft, Phone } from "lucide-react";
import { cn } from "@repo/utils";

import { locationsData } from "@/config/location";
import { metropolisSemibold } from "@/fonts/metropolis";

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
                        "bg-primary-foreground group fixed bottom-4 right-4 h-12 w-12 rounded-full shadow-lg hover:bg-teal-700"
                    }
                    aria-label={"Open locations and contact information"}
                >
                    <Phone className={"text-background relative z-10 h-5 w-5"} />
                    {/* Glowing dot */}
                    <span
                        className={
                            "border-background absolute right-[3px] top-0 z-0 h-3 w-3 rounded-full border-[3px] bg-pink-500"
                        }
                    />

                    <span className={"absolute right-[3px] top-0 z-0 h-3 w-3 animate-ping rounded-full bg-pink-500"} />
                </Button>
            </SheetTrigger>
            <SheetContent side={"floating"} className={"flex flex-col bg-white p-0 shadow-lg"}>
                <SheetHeader className={"relative p-0 pb-0"}>
                    <div className={"flex w-fit items-center justify-between"}>
                        {selectedLocationId && (
                            <Button
                                variant={"ghost"}
                                size={"icon"}
                                onClick={handleBack}
                                className={
                                    "ml-6 mt-5 flex h-9 w-9 items-center justify-center rounded-full bg-[#F4F5F5] transition-colors duration-200 hover:bg-[#E6E8E8]"
                                }
                            >
                                <ChevronLeft className={"text-primary h-8 w-8"} />
                            </Button>
                        )}
                        {!selectedLocationId && (
                            <SheetTitle
                                className={cn(
                                    "text-secondary ml-6 mt-5 flex-grow text-center text-lg font-semibold md:text-2xl",
                                    metropolisSemibold.className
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
                        <div className={"w-1/2 shrink-0 overflow-y-auto px-6 pb-6 2xl:pt-4"}>
                            <div className={"text-primary grid space-y-4"}>
                                {locationsData.map((location) => {
                                    return (
                                        <button
                                            key={location.id}
                                            onClick={() => setSelectedLocationId(location.id)}
                                            className={
                                                "md:text-paragraph flex w-fit items-center gap-2 font-medium transition-colors hover:opacity-70"
                                            }
                                        >
                                            {location.name}
                                            <Image
                                                src={"/ChevronRight.svg"}
                                                width={7}
                                                height={12}
                                                alt={"ChevronRight"}
                                            />
                                        </button>
                                    );
                                })}
                            </div>

                            <Separator className={"mt-6 2xl:mt-8"} />

                            <div className={"mt-6 grid 2xl:mt-8"}>
                                <h3 className={"md:text-paragraph text-secondary font-medium"}>Kontaktaufnahme</h3>
                                <p className={"md:text-paragraph text-[#6F7680]"}>
                                    Bitte kontaktieren Sie uns telefonisch oder mittels unseres Kontaktformulars.
                                </p>
                                <Link
                                    href={"tel:+4900000000"}
                                    className={"text-primary-foreground mt-4 flex items-center gap-2 hover:opacity-75"}
                                >
                                    <Phone className={"h-5 w-5"} />
                                    <span className={"md:text-paragraph text-primary-foreground"}>+49 0000 0000</span>
                                </Link>
                                <Link
                                    href={"tel:+4900000000"}
                                    className={
                                        "text-primary-foreground mt-[6px] flex items-center gap-2 hover:opacity-75"
                                    }
                                >
                                    <Calendar className={"h-5 w-5"} />
                                    <span className={"md:text-paragraph text-primary-foreground"}>Termin anfragen</span>
                                </Link>
                            </div>

                            <Card className={"mt-6 rounded-2xl border-[#EF3A5733] bg-[#EF3A571A] p-6 2xl:mt-[120px]"}>
                                <h4 className={"font-medium text-[#EF3A57] opacity-80"}>Akute Notfälle und Krisen</h4>
                                <p className={"text-[#EF3A57] opacity-80"}>
                                    In akuten psychischen Notfällen oder Krisen wenden Sie sich bitte an die bundesweite
                                    Notfallnummer 112.
                                </p>
                            </Card>
                        </div>

                        {/* Location Detail View */}
                        <div className={"w-1/2 shrink-0 overflow-y-auto px-6 pb-5 2xl:pt-4"}>
                            {selectedLocation && (
                                <div className={"grid space-y-4"}>
                                    <div
                                        className={cn(
                                            "text-secondary text-lg font-bold md:text-2xl",
                                            metropolisSemibold.className
                                        )}
                                    >
                                        {selectedLocation?.name}
                                    </div>
                                    <div className={"md:text-paragraph leading-relaxed text-[#6F7680]"}>
                                        {selectedLocation.address.map((line, index) => (
                                            <p key={index}>{line}</p>
                                        ))}
                                    </div>
                                    <Link
                                        href={selectedLocation.navigationLink}
                                        target={"_blank"}
                                        rel={"noopener noreferrer"}
                                        className={
                                            "md:text-paragraph text-primary flex items-center justify-start gap-2 font-medium hover:opacity-70"
                                        }
                                    >
                                        Navigation
                                        <Image src={"/ChevronRight.svg"} width={7} height={12} alt={"ChevronRight"} />
                                    </Link>
                                    <Link
                                        href={selectedLocation.locationLink}
                                        className={
                                            "md:text-paragraph text-primary flex items-center justify-start gap-2 font-medium hover:opacity-70"
                                        }
                                    >
                                        Zum Standort
                                        <Image src={"/ChevronRight.svg"} width={7} height={12} alt={"ChevronRight"} />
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
