"use client";

import { Phone, X, ArrowRight, ArrowLeft } from "lucide-react";
import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const locations = [
  {
    name: "Ulm",
    phone: "+49 000 000 000",
    email: "ulm@rotter-kollegen.de",
    location:
      "https://www.google.com/maps/place/M%C3%BCnsterplatz+40%2C+89077+Ulm",
  },
  {
    name: "Stuttgart",
    phone: "+49 000 000 000",
    email: "stuttgart@rotter-kollegen.de",
    location:
      "https://www.google.com/maps/place/Martin-Luther-Stra%C3%9Fe+22%2C+70372+Stuttgart",
  },
  {
    name: "Karlsruhe",
    phone: "+49 000 000 000",
    email: "karlsruhe@rotter-kollegen.de",
    location:
      "https://www.google.com/maps/place/Ettlinger+Str.+59%2C+76137+Karlsruhe",
  },
];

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
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[99998]"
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
            className="fixed bottom-[72px] left-[calc(50%-calc(100vw-2rem)/2)] sm:left-[calc(50%-200px)] w-[calc(100vw-2rem)] sm:w-[400px] h-fit bg-white shadow-xl z-[99999] overflow-hidden p-4 rounded-xl"
          >
            <div className="relative h-full">
              <AnimatePresence mode="wait">
                {selectedLocation ? (
                  <motion.div
                    key="detail"
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -100, opacity: 0 }}
                    transition={{ type: "spring", damping: 25, stiffness: 200 }}
                  >
                    <button
                      onClick={handleBack}
                      className="flex items-center text-[--primary] mb-6 hover:underline active:opacity-80 text-base"
                    >
                      <ArrowLeft size={20} className="mr-2" />
                      ZURÜCK
                    </button>

                    <h2 className="text-[32px] font-normal mb-6">
                      {selectedLocation}
                    </h2>

                    {locations.find((loc) => loc.name === selectedLocation) && (
                      <div className="space-y-4">
                        <p className="text-base border-b-2 border-gray-200 py-2">
                          {
                            locations.find(
                              (loc) => loc.name === selectedLocation
                            )?.phone
                          }
                        </p>
                        <p className="text-[--primary] text-base border-b-2 border-gray-200 py-2">
                          {
                            locations.find(
                              (loc) => loc.name === selectedLocation
                            )?.email
                          }
                        </p>
                        <div className="relative group border-b-2 border-gray-200">
                          <a
                            href={
                              locations.find(
                                (loc) => loc.name === selectedLocation
                              )?.location
                            }
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between w-full py-2 text-base hover:bg-gray-50 active:bg-gray-100"
                          >
                            <span>Zu Google Maps</span>
                            <ArrowRight size={20} />
                          </a>
                        </div>
                        <div className="relative group border-b-2 border-gray-200">
                          <a
                            href="#"
                            className="flex items-center justify-between w-full py-2 text-base font-medium hover:bg-gray-50 active:bg-gray-100"
                          >
                            <span>ZUM STANDORT</span>
                            <ArrowRight size={20} />
                          </a>
                          <motion.div
                            className="absolute bottom-0 left-0 right-0 h-[1px] bg-black"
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
                    key="list"
                    initial={{ opacity: 0, y: -100 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 100 }}
                    transition={{ type: "spring", damping: 25, stiffness: 200 }}
                  >
                    <h2 className="h4 text-[32px] font-semibold">
                      Unsere Standorte
                    </h2>
                    <div className="space-y-4">
                      {locations.map((location) => (
                        <div
                          key={location.name}
                          className="group relative border-b-2 border-gray-200"
                        >
                          <button
                            onClick={() => handleLocationClick(location.name)}
                            className="flex items-center justify-between w-full py-3 text-base hover:bg-gray-50 active:bg-gray-100"
                          >
                            <span>{location.name}</span>
                            <ArrowRight size={20} />
                          </button>
                          <motion.div
                            className="absolute bottom-0 left-0 right-0 h-[1px] bg-black"
                            initial={{ scaleX: 0 }}
                            whileHover={{ scaleX: 1 }}
                            style={{ originX: 0 }}
                            transition={{ duration: 0.3 }}
                          />
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 relative group">
                      <a
                        href="#"
                        className="flex items-center justify-between w-full pb-4 text-base font-medium uppercase hover:bg-gray-50 active:bg-gray-100"
                      >
                        <span>Kontaktformular</span>
                        <ArrowRight size={20} />
                      </a>
                      <motion.div
                        className="absolute bottom-0 left-0 right-0 h-[1px] bg-black"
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
              className="absolute top-4 right-4 w-10 h-10 bg-[--primary] text-white rounded-full flex items-center justify-center hover:bg-[#00b371] transition-colors z-10"
            >
              <X size={20} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button*/}
      <button
        onClick={toggleWidget}
        className="fixed bottom-4 left-1/2 transform -translate-x-1/2 flex items-center bg-[--chart-2] text-white h-12 rounded-[12px] overflow-hidden shadow-lg border border-gray-500 transition-all active:scale-95 z-[999999]"
      >
        <div className="px-3 h-full flex items-center border-r border-gray-500">
          <span className="text-xl font-bold">⎋</span>
        </div>
        <p className="px-4 text-sm font-semibold whitespace-nowrap">
          Einen Tisch reservieren
        </p>
        <div className="px-3 h-full flex items-center">
          <Phone size={18} />
        </div>
      </button>
    </>
  );
}
