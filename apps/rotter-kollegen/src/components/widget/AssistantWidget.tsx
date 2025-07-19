"use client";
import Image from "next/image";
import { useState, useCallback } from "react";

import { Phone, X, ArrowRight, ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { locations } from "@/config/location";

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
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 100, opacity: 0 }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className={
                            "fixed bottom-[72px] left-[calc(50%-calc(100vw-2rem)/2)] z-[99999] h-fit w-[calc(100vw-2rem)] overflow-hidden rounded-xl bg-white p-4 shadow-xl sm:left-[calc(50%-200px)] sm:w-[400px]"
                        }
                    >
                        <div className={"relative h-full"}>
                            <AnimatePresence mode={"wait"}>
                                {selectedLocation ? (
                                    <motion.div
                                        key={"detail"}
                                        initial={{ y: 100, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        exit={{ y: -100, opacity: 0 }}
                                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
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
                                                <p className={"border-background border-b-2 py-2 text-base"}>
                                                    {locations.find((loc) => loc.name === selectedLocation)?.phone}
                                                </p>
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
                                                        <ArrowRight size={20} />
                                                    </a>
                                                </div>
                                                <div className={"border-background group relative border-b-2"}>
                                                    <a
                                                        href={"#"}
                                                        className={
                                                            "flex w-full items-center justify-between py-2 text-base font-medium hover:bg-gray-50 active:bg-gray-100"
                                                        }
                                                    >
                                                        <span>ZUM STANDORT</span>
                                                        <ArrowRight size={20} />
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
                                        initial={{ opacity: 0, y: -100 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 100 }}
                                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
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
                                                        <ArrowRight size={20} />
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
                                                <ArrowRight size={20} />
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
                                "text-primary hover:bg-primary absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:text-white"
                            }
                        >
                            <X size={20} />
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Toggle Button*/}
            <button
                onClick={toggleWidget}
                className={
                    "bg-secondary fixed bottom-4 left-1/2 z-[999999] flex h-12 -translate-x-1/2 transform items-center overflow-hidden rounded-[12px] border border-gray-500 text-white shadow-lg transition-all active:scale-95"
                }
            >
                <div className={"flex h-full items-center border-r border-gray-500 px-3"}>
                    <Image
                        src={"/rotter-kollegen-favicon.svg"}
                        width={30}
                        height={30}
                        alt={"rotter-kollegen-favicon"}
                        className={"rounded-md"}
                    />
                </div>
                <p className={"whitespace-nowrap px-4 font-semibold"}>Terminvereinbarung</p>
                <div className={"flex h-full items-center px-3"}>
                    <Phone size={18} />
                </div>
            </button>
        </>
    );
}
