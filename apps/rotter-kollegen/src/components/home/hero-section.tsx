import React from "react";
import TypewriterText from "./TypewriterText";

export default function HeroSection({
  animatedText,
  subtitle,
  chips,
}: {
  animatedText: string;
  subtitle: string;
  chips?: string[];
}) {
  return (
    <section className="h-container text-black">
      <div className="grid md:grid-cols-2 w-full items-center">
        <div className="max-w-xl text-left">
          <h1 className="text-2xl sm:text-4xl xl:text-[50px] font-sans font-bold min-h-[200px] 2xl:min-h-[400px] grid place-items-center pt-10 xl:pt-0 text-wrap">
            {animatedText && (
              <TypewriterText className="leading-normal" text={animatedText} />
            )}
          </h1>

          <video
            src="https://www.bratschi.ch/assets/content/images/stage-videos/bratschi_luchs.webm"
            autoPlay
            muted
            loop
            className="w-full h-auto object-cover md:hidden"
          ></video>

          <p className="mt-10 text-gray-800 text-sm md:text-base font-sans leading-relaxed">
            {subtitle}
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            {chips &&
              chips.map((label) => (
                <button
                  key={label}
                  className="px-6 py-2 border border-[#0003] rounded-full font-semibold text-sm hover:bg-black hover:text-white transition-colors"
                >
                  {label}
                </button>
              ))}
          </div>
        </div>
        <video
          src="https://www.bratschi.ch/assets/content/images/stage-videos/bratschi_luchs.webm"
          autoPlay
          muted
          loop
          className="w-full h-auto object-cover hidden md:block"
        ></video>
      </div>
    </section>
  );
}
