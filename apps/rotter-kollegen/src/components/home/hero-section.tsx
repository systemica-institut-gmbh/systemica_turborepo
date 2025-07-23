import React from "react";

import { cn } from "@repo/utils";

import { metropolis } from "@/fonts/metropolis";

import TypewriterText from "./TypewriterText";

export default function HeroSection({ animatedText }: { animatedText: string }) {
    return (
        <section className={"text-secondary grid w-full"}>
            <div className={"mt-16 flex flex-col items-center justify-center md:mt-6 md:flex-row"}>
                <h1
                    className={cn(
                        "font-metropolis grid h-[200px] w-full place-items-center text-wrap text-3xl leading-tight tracking-tight md:mt-16 md:h-60 md:pb-10 md:text-4xl lg:text-6xl",
                        metropolis.className
                    )}
                >
                    {animatedText && <TypewriterText text={animatedText} />}
                </h1>

                <video
                    src={"https://www.bratschi.ch/assets/content/images/stage-videos/bratschi_luchs.webm"}
                    autoPlay
                    muted
                    loop
                    className={"h-[366px] w-full object-cover object-left-top md:block md:h-[450px]"}
                ></video>
            </div>
            <div className={"hidden md:block"}>
                {/* Container for desktop view */}
                <p className={"text-paragraph text-secondary-foreground mt-5 columns-2 gap-8"}>
                    Herausforderungen, Schwierigkeiten und Krisen gehören zu unserem Leben. Gelingt die Anpassung oder
                    Bewältigung nicht aus eigener Kraft, können daraus behandlungswürdige psychische Störungen
                    entstehen, die zusätzlicher Unterstützung und Begleitung bedürfen.
                    <br />
                    <br />
                    Psychotherapie bedeutet für uns den Gewinn an individueller Freiheit und die Wiederentdeckung
                    eigener Ressourcen. Gemeinsam werden wir uns mit Ihnen lösungsorientiert auf die Suche nach neuen
                    Möglichkeitsräumen begeben.
                    <br />
                    <br />
                    Unsere Aufgabe ist dabei die Verstärkung Ihrer eigenen Bewältigungsmöglichkeiten sowie die
                    professionelle Begleitung beim Erschließen neuer und alternativer Fühl-, Denk- und Verhaltensmuster.
                    Hierzu bedienen wir uns verschiedener Methoden, die durch die Systemische Therapie, die kognitive
                    Verhaltenstherapie sowie die Hypno- und Schematherapie motiviert sind.
                    <br />
                    <br />
                    Wir freuen uns mit Ihnen zusammenzuarbeiten und Ihnen eine professionelle und
                    bewältigungsorientierte Hilfe bei Ihren psychischen Problemen und Herausforderungen anzubieten. Im
                    Vordergrund steht dabei für uns eine vertrauensvolle therapeutische Beziehung. Wir legen sehr viel
                    Wert darauf Ihnen und Ihren Schwierigkeiten angemessen Zeit zu geben.
                    <br />
                    <br />
                    Kontaktieren Sie uns gerne für ein unverbindliches Erstgespräch.
                </p>
            </div>
        </section>
    );
}
