import React from "react";
import Image from "next/image";

function WelcomeSection() {
    return (
        <section className="w-full py-24 lg:py-28">
            <div className="container mx-auto px-4 sm:px-6 lg:px-16 xl:px-24">
                {/* Grid Layout: Image Left, Text Right */}
                <div className="grid min-h-[500px] grid-cols-1 lg:min-h-[650px] lg:grid-cols-2">
                    {/* Image on Left */}
                    <div className="relative h-[400px] w-full lg:h-full">
                        <Image src="/welcome-image.jpeg" alt="Welcome" fill className="object-cover" />
                    </div>

                    {/* Text on Right */}
                    <div className="bg-primary text-primary-foreground flex flex-col justify-center gap-6 px-8 py-16 lg:px-16 lg:py-20">
                        <p
                            className="font-poppins text-[16px] font-light uppercase leading-[16px]"
                            style={{ color: "rgb(225, 113, 65)", letterSpacing: "0.3em" }}
                        >
                            Willkommen
                        </p>
                        <p className="font-playfair text-[28px] leading-[36px] font-medium text-white mb-4">
                            Schön, dass Ihr erster Schritt in Richtung Heilung zu uns geführt hat.
                        </p>
                        <p className="font-poppins text-[16px] leading-[24px] font-light text-white">
                            Wir bieten Ihnen Psychotherapie, Beratung und Coaching für Privatversicherte und
                            Selbstzahler:innen. So finden Sie bei uns:
                        </p>
                        <ul className="flex flex-col gap-4">
                            <li className="flex gap-3">
                                <span className="flex-shrink-0 mt-1" style={{ color: "rgb(225, 113, 65)" }}>✓</span>
                                <p className="font-poppins text-[16px] leading-[24px] font-light text-white">
                                    Einen Ort voller psychotherapeutischer Kompetenz und Empathie. Feinfühliges Gespür
                                    und fachliches Wissen gehen bei uns Hand in Hand.
                                </p>
                            </li>
                            <li className="flex gap-3">
                                <span className="flex-shrink-0 mt-1" style={{ color: "rgb(225, 113, 65)" }}>✓</span>
                                <p className="font-poppins text-[16px] leading-[24px] font-light text-white">
                                    Einen Ort, an dem Sie ankommen und Sie selbst sein dürfen. Wir nehmen uns die
                                    notwendige Zeit für Sie.
                                </p>
                            </li>
                            <li className="flex gap-3">
                                <span className="flex-shrink-0 mt-1" style={{ color: "rgb(225, 113, 65)" }}>✓</span>
                                <p className="font-poppins text-[16px] leading-[24px] font-light text-white">
                                    Ein Ort der Zuversicht und langfristigen Heilung. Mit individuell auf Sie
                                    abgestimmter Behandlung und persönlicher Begleitung.
                                </p>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}

export { WelcomeSection };
