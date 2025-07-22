"use client";
import { useState, useCallback } from "react";

import { X, ArrowRight, ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@repo/ui-shadcn/button";

import { locations } from "@/config/location";

import { BlinkingBulb } from "./blinking-bulb";

export default function AssistantWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedLocation, setSelectedLocation] = useState<string | null>(null);

    const toggleWidget = useCallback(() => {
        setIsOpen((prev) => !prev);
        if (!isOpen) setSelectedLocation(null);
    }, [isOpen]);

    const handleLocationClick = useCallback((locationName: string) => {
        setSelectedLocation(locationName);
    }, []);

    const handleBack = useCallback(() => {
        setSelectedLocation(null);
    }, []);

    const handleClose = useCallback(() => {
        setIsOpen(false);
        setSelectedLocation(null);
    }, []);

    return (
        <>
            {/* Backdrop */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className={"fixed inset-0 z-[99998] bg-black/50 backdrop-blur-sm"}
                        onClick={handleClose}
                    />
                )}
            </AnimatePresence>

            {/* Widget Panel */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ y: "100%", opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: "100%", opacity: 0 }}
                        transition={{
                            type: "spring",
                            damping: 25,
                            stiffness: 200,
                            opacity: { duration: 0.2 },
                        }}
                        className={
                            "fixed bottom-[72px] left-[calc(50%-calc(100vw-2rem)/2)] z-[99999] h-fit w-[calc(100vw-2rem)] -translate-x-1/2 overflow-hidden rounded-xl bg-white p-4 shadow-xl sm:left-[calc(50%-200px)] sm:w-[400px]"
                        }
                    >
                        <div className={"relative h-full"}>
                            <AnimatePresence mode={"wait"}>
                                {selectedLocation ? (
                                    <motion.div
                                        key={"detail"}
                                        initial={{ x: 300, opacity: 0 }}
                                        animate={{ x: 0, opacity: 1 }}
                                        exit={{ x: 300, opacity: 0 }}
                                        transition={{
                                            x: { type: "spring", stiffness: 300, damping: 30 },
                                            opacity: { duration: 0.2 },
                                        }}
                                    >
                                        <button
                                            onClick={handleBack}
                                            className={
                                                "text-primary mb-6 flex items-center text-base hover:underline active:opacity-80"
                                            }
                                        >
                                            <ArrowLeft size={20} className={"mr-2"} />
                                            ZURÜCK
                                        </button>

                                        <h2 className={"mb-6 text-[32px] font-normal"}>{selectedLocation}</h2>

                                        {locations.find((loc) => loc.name === selectedLocation) && (
                                            <div className={"space-y-4"}>
                                                <p
                                                    className={
                                                        "text-primary border-background border-b-2 py-2 text-base"
                                                    }
                                                >
                                                    {locations.find((loc) => loc.name === selectedLocation)?.email}
                                                </p>
                                                <div className={"border-background group relative border-b-2"}>
                                                    <a
                                                        href={
                                                            locations.find((loc) => loc.name === selectedLocation)
                                                                ?.location
                                                        }
                                                        target={"_blank"}
                                                        rel={"noopener noreferrer"}
                                                        className={
                                                            "flex w-full items-center justify-between py-2 text-base hover:bg-gray-50 active:bg-gray-100"
                                                        }
                                                    >
                                                        <span>Zu Google Maps</span>
                                                        <div className={"h-10 w-10 place-items-center rounded-full"}>
                                                            <div
                                                                className={
                                                                    "flex h-10 w-10 items-center justify-center rounded-full"
                                                                }
                                                            >
                                                                <div
                                                                    className={
                                                                        "flex h-10 w-10 items-center justify-center rounded-full"
                                                                    }
                                                                >
                                                                    <ArrowRight size={20} />
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </a>
                                                    <motion.div
                                                        className={"absolute bottom-0 left-0 right-0 h-[1px] bg-black"}
                                                        initial={{ scaleX: 0 }}
                                                        whileHover={{ scaleX: 1 }}
                                                        style={{ originX: 0 }}
                                                        transition={{ duration: 0.3 }}
                                                    />
                                                </div>
                                                <div className={"border-background group relative border-b-2"}>
                                                    <a
                                                        href={"#"}
                                                        className={
                                                            "flex w-full items-center justify-between py-2 text-base font-medium hover:bg-gray-50 active:bg-gray-100"
                                                        }
                                                    >
                                                        <span>ZUM STANDORT</span>
                                                        <div className={"h-10 w-10 place-items-center rounded-full"}>
                                                            <div
                                                                className={
                                                                    "flex h-10 w-10 items-center justify-center rounded-full"
                                                                }
                                                            >
                                                                <div
                                                                    className={
                                                                        "flex h-10 w-10 items-center justify-center rounded-full"
                                                                    }
                                                                >
                                                                    <ArrowRight size={20} />
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </a>
                                                    <motion.div
                                                        className={"absolute bottom-0 left-0 right-0 h-[1px] bg-black"}
                                                        initial={{ scaleX: 0 }}
                                                        whileHover={{ scaleX: 1 }}
                                                        style={{ originX: 0 }}
                                                        transition={{ duration: 0.3 }}
                                                    />
                                                </div>
                                            </div>
                                        )}
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key={"list"}
                                        initial={{ x: 0, opacity: 1 }}
                                        exit={{ x: -300, opacity: 0 }}
                                        transition={{
                                            x: { type: "spring", stiffness: 300, damping: 30 },
                                            opacity: { duration: 0.2 },
                                        }}
                                    >
                                        <h2 className={"h4 text-[32px] font-semibold"}>Unsere Standorte</h2>
                                        <div className={"space-y-4"}>
                                            {locations.map((location) => (
                                                <div
                                                    key={location.name}
                                                    className={"border-background group relative border-b-2"}
                                                >
                                                    <button
                                                        onClick={() => handleLocationClick(location.name)}
                                                        className={
                                                            "flex w-full items-center justify-between py-3 text-base hover:bg-gray-50 active:bg-gray-100"
                                                        }
                                                    >
                                                        <span>{location.name}</span>
                                                        <div className={"h-10 w-10 place-items-center rounded-full"}>
                                                            <div
                                                                className={
                                                                    "flex h-10 w-10 items-center justify-center rounded-full"
                                                                }
                                                            >
                                                                <div
                                                                    className={
                                                                        "flex h-10 w-10 items-center justify-center rounded-full"
                                                                    }
                                                                >
                                                                    <ArrowRight size={20} />
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </button>
                                                    <motion.div
                                                        className={"absolute bottom-0 left-0 right-0 h-[1px] bg-black"}
                                                        initial={{ scaleX: 0 }}
                                                        whileHover={{ scaleX: 1 }}
                                                        style={{ originX: 0 }}
                                                        transition={{ duration: 0.3 }}
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                        <div className={"group relative mt-4"}>
                                            <a
                                                href={"#"}
                                                className={
                                                    "flex w-full items-center justify-between pb-4 text-base font-medium uppercase hover:bg-gray-50 active:bg-gray-100"
                                                }
                                            >
                                                <span>Kontaktformular</span>

                                                <div className={"h-10 w-10 rounded-full"}>
                                                    <div
                                                        className={
                                                            "flex h-10 w-10 items-center justify-center rounded-full"
                                                        }
                                                    >
                                                        <div
                                                            className={
                                                                "flex h-10 w-10 items-center justify-center rounded-full"
                                                            }
                                                        >
                                                            <ArrowRight size={20} />
                                                        </div>
                                                    </div>
                                                </div>
                                            </a>
                                            <motion.div
                                                className={"absolute bottom-0 left-0 right-0 h-[1px] bg-black"}
                                                initial={{ scaleX: 0 }}
                                                whileHover={{ scaleX: 1 }}
                                                style={{ originX: 0 }}
                                                transition={{ duration: 0.3 }}
                                            />
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Close button */}
                        <button
                            onClick={handleClose}
                            className={
                                "text-primary hover:bg-tertiary absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full transition-colors"
                            }
                        >
                            <X size={20} />
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Toggle Button */}
            <Button
                onClick={toggleWidget}
                className={
                    "text-semibold fixed bottom-4 left-1/2 z-[999999] flex -translate-x-1/2 transform items-center overflow-visible border px-4 py-2 text-white transition-all active:scale-95"
                }
            >
                Terminvereinbarung
                <span className={"absolute -right-1 -top-1 h-3 w-3"}>
                    {/* The stable dot */}
                    <span className={"absolute inset-0 z-10 rounded-full bg-red-500"}></span>

                    {/* The pulsing glow effect */}
                    <span className={"absolute inset-0 animate-ping rounded-full bg-red-500 opacity-75"}></span>
                </span>
            </Button>
        </>
    );
}
