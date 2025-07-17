import React from "react";
import TypewriterText from "./TypewriterText";

export default function HeroSection({ animatedText, subtitle }: { animatedText: string; subtitle: string }) {
    return (
        <section className="md:h-[572px]">
            <div className="grid w-full items-center md:grid-cols-2">
                <div className="max-w-xl space-y-6 text-left md:space-y-20">
                    <h1 className="grid h-[200px] place-items-center text-wrap text-3xl leading-tight tracking-tight md:h-60 md:pt-10 md:text-4xl lg:text-6xl">
                        {animatedText && <TypewriterText text={animatedText} />}
                    </h1>

                    <video
                        src="https://www.bratschi.ch/assets/content/images/stage-videos/bratschi_luchs.webm"
                        autoPlay
                        muted
                        loop
                        className="h-[366px] w-full object-cover md:hidden"
                    ></video>

                    <p className="text-muted-foreground-subtle mt-10 tracking-[-0.32px]">{subtitle}</p>
                </div>
                <video
                    src="https://www.bratschi.ch/assets/content/images/stage-videos/bratschi_luchs.webm"
                    autoPlay
                    muted
                    loop
                    className="hidden w-full object-cover md:block md:h-[572px]"
                ></video>
            </div>
        </section>
    );
}
