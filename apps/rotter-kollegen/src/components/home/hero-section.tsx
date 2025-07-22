import React from "react";

import { cn } from "@repo/utils";

import { metropolis } from "@/fonts/metropolis";

import TypewriterText from "./TypewriterText";

export default function HeroSection({ animatedText, subtitle }: { animatedText: string; subtitle: string }) {
    return (
        <section className={"text-secondary grid w-full md:grid-cols-2"}>
            <div className={"mt-6 max-w-full text-left md:mt-28"}>
                <h1
                    className={cn(
                        "font-metropolis grid h-[200px] w-full place-items-center text-wrap text-3xl leading-tight tracking-tight md:h-60 md:pb-10 md:text-4xl lg:text-6xl",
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
                    className={"h-[366px] w-full object-cover object-top md:hidden"}
                ></video>

                <p className={"text-paragraph text-secondary-foreground mt-5 hidden md:block"}>{subtitle}</p>
                <p className={"text-paragraph text-secondary-foreground mt-5 hidden md:block"}>
                    Psychotherapie bedeutet für uns den Gewinn an individueller Freiheit und die Wiederentdeckung
                    eigener Ressourcen. Gemeinsam werden wir uns mit Ihnen lösungsorientiert auf die Suche nach neuen
                    Möglichkeitsräumen begeben.
                </p>
                <p className={"text-paragraph text-secondary-foreground mt-5 hidden md:block"}>
                    Unsere Aufgabe ist dabei die Verstärkung Ihrer eigenen Bewältigungsmöglichkeiten sowie die
                    professionelle Begleitung beim Erschließen neuer und alternativer Fühl-, Denk- und Verhaltensmuster.
                    Hierzu bedienen wir uns verschiedener Methoden, die durch die Systemische Therapie, die kognitive
                    Verhaltenstherapie sowie die Hypno- und Schematherapie motiviert sind.
                </p>
            </div>
            <div className={"md:space-y-10"}>
                <video
                    src={"https://www.bratschi.ch/assets/content/images/stage-videos/bratschi_luchs.webm"}
                    autoPlay
                    muted
                    loop
                    className={"hidden w-full object-cover object-left-top md:block md:h-[450px]"}
                ></video>
                <div className={"space-y-5 pl-8"}>
                    <p className={"text-paragraph text-secondary-foreground hidden tracking-[-0.32px] md:block"}>
                        Wir freuen uns mit Ihnen zusammenzuarbeiten und Ihnen eine professionelle und
                        bewältigungsorientierte Hilfe bei Ihren psychischen Problemen und Herausforderungen anzubieten.
                        Im Vordergrund steht dabei für uns eine vertrauensvolle therapeutische Beziehung. Wir legen sehr
                        viel Wert darauf Ihnen und Ihren Schwierigkeiten angemessen Zeit zu geben.
                    </p>
                    <p className={"text-paragraph text-secondary-foreground hidden tracking-[-0.32px] md:block"}>
                        Kontaktieren Sie uns gerne für ein unverbindliches Erstgespräch.
                    </p>
                </div>
            </div>
        </section>
    );
}
