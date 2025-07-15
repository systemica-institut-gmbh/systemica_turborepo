"use client";

import { Phone, X, ArrowRight, ArrowLeft } from "lucide-react";
import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const locations = [
  {
    name: "Ulm",
    phone: "+49 000 000 000",
    email: "ulm@rotter-kollegen.de",
  },
  {
    name: "Stuttgart",
    phone: "+49 000 000 000",
    email: "stuttgart@rotter-kollegen.de",
  },
  {
    name: "Karlsruhe",
    phone: "+49 000 000 000",
    email: "karlsruhe@rotter-kollegen.de",
  },
];

export default function AssistantWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);

  const toggleWidget = useCallback(() => {
    setIsOpen((prev) => !prev);
    if (!isOpen) {
      setSelectedLocation(null);
    }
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
    <div className="fixed bottom-0 right-0 z-[99999]">
      {/* Widget Button */}
      {!isOpen && (
        <button
          onClick={toggleWidget}
          className="fixed bottom-4 right-4 w-11 h-11 bg-[--primary-foreground] rounded-full flex items-center justify-center shadow-2xl transition-all active:scale-95 border-1 border-white"
          style={{
            boxShadow: "0 8px 32px rgba(0, 0, 0, 0.2)",
          }}
        >
          <Phone size={20} />
        </button>
      )}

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
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed bottom-4 right-4 w-full max-w-[calc(100vw-2rem)] sm:w-[400px] h-fit bg-white shadow-xl z-[99999] overflow-hidden p-4"
          >
            <div className="relative h-full">
              <AnimatePresence mode="wait">
                {selectedLocation ? (
                  <motion.div
                    key="detail"
                    initial={{ x: "100%", opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: "-100%", opacity: 0 }}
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
                            href={`https://www.google.com/maps/search/${selectedLocation}+Bratschi`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between w-full py-2 text-base hover:bg-gray-50 active:bg-gray-100"
                          >
                            <span>Zu Google Maps</span>
                            <ArrowRight size={20} />
                          </a>
                          {/* <motion.div 
                            className="absolute bottom-0 left-0 right-0 h-[1px] bg-black"
                            initial={{ scaleX: 0 }}
                            whileHover={{ scaleX: 1 }}
                            style={{ originX: 0 }}
                            transition={{ duration: 0.3 }}
                          /> */}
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
                    initial={{ opacity: 0, x: "-100%" }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: "100%" }}
                    transition={{ type: "spring", damping: 25, stiffness: 200 }}
                  >
                    <h2 className="h4 text-[32px] font-semibold">
                      Unsere Standorte
                    </h2>
                    <div className="space-y-0">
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
            <div className="flex justify-end">
              <button
                onClick={handleClose}
                className="w-12 h-12 bg-[--primary] text-white rounded-full flex items-center justify-center hover:bg-[#00b371] transition-colors"
              >
                <X size={24} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
