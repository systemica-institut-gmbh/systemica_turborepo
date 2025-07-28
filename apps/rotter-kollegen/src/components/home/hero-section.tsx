import React from "react";

import { cn } from "@repo/utils";

import TypewriterText from "./TypewriterText";

export default function HeroSection({ animatedText }: { animatedText: string }) {
    return (
        <section className={"text-secondary grid w-full"}>
            <div
                className={
                    "mt-16 flex flex-col items-center justify-center gap-4 overflow-hidden md:mt-6 lg:flex-row lg:gap-8"
                }
            >
                <h1
                    className={cn(
                        "h-[254px] w-full py-3 text-left font-serif text-3xl font-bold leading-tight tracking-tight sm:h-[184px] md:h-auto md:pb-10 md:text-4xl lg:mt-16 lg:max-w-[50%] lg:text-6xl"
                    )}
                >
                    {animatedText && <TypewriterText text={animatedText} />}
                </h1>

                <div className={"w-full place-content-end lg:max-w-[50%]"}>
                    <video
                        src={"https://www.bratschi.ch/assets/content/images/stage-videos/bratschi_luchs.webm"}
                        autoPlay
                        muted
                        loop
                        className={"aspect-[3/2.5] w-full object-cover object-top md:object-left-top"}
                    ></video>
                </div>
            </div>
            <div className={"hidden lg:block"}>
                {/* Container for desktop view */}
                <div className={"text-paragraph text-secondary-foreground mt-5 flex gap-8"}>
                    <p>
                        Herausforderungen, Schwierigkeiten und Krisen gehören zu unserem Leben. Gelingt die Anpassung
                        oder Bewältigung nicht aus eigener Kraft, können daraus behandlungswürdige psychische Störungen
                        entstehen, die zusätzlicher Unterstützung und Begleitung bedürfen.
                        <br />
                        <br />
                        Psychotherapie bedeutet für uns den Gewinn an individueller Freiheit und die Wiederentdeckung
                        eigener Ressourcen. Gemeinsam werden wir uns mit Ihnen lösungsorientiert auf die Suche nach
                        neuen Möglichkeitsräumen begeben.
                        <br />
                        <br />
                        Unsere Aufgabe ist dabei die Verstärkung Ihrer eigenen Bewältigungsmöglichkeiten sowie die
                        professionelle Begleitung beim Erschließen neuer und alternativer Fühl-, Denk- und
                        Verhaltensmuster. Hierzu bedienen wir uns verschiedener Methoden, die durch die Systemische
                        Therapie, die kognitive Verhaltenstherapie sowie die Hypno- und Schematherapie motiviert sind.
                        <br />
                        <br />
                    </p>
                    <p>
                        Wir freuen uns mit Ihnen zusammenzuarbeiten und Ihnen eine professionelle und
                        bewältigungsorientierte Hilfe bei Ihren psychischen Problemen und Herausforderungen anzubieten.
                        Im Vordergrund steht dabei für uns eine vertrauensvolle therapeutische Beziehung. Wir legen sehr
                        viel Wert darauf Ihnen und Ihren Schwierigkeiten angemessen Zeit zu geben.
                        <br />
                        <br />
                        Kontaktieren Sie uns gerne für ein unverbindliches Erstgespräch.
                    </p>
                </div>
            </div>
            <div className={"text-md text-secondary-foreground mt-12 block space-y-4 lg:mt-0 lg:hidden"}>
                <p>
                    Herausforderungen, Schwierigkeiten und Krisen gehören zu unserem Leben. Gelingt die Anpassung oder
                    Bewältigung nicht aus eigener Kraft, können daraus behandlungswürdige psychische Störungen
                    entstehen, die zusätzlicher Unterstützung und Begleitung bedürfen.
                </p>
                <p>
                    Psychotherapie bedeutet für uns den Gewinn an individueller Freiheit und die Wiederentdeckung
                    eigener Ressourcen. Gemeinsam werden wir uns mit Ihnen lösungsorientiert auf die Suche nach neuen
                    Möglichkeitsräumen begeben.
                </p>
                <p>
                    Unsere Aufgabe ist dabei die Verstärkung Ihrer eigenen Bewältigungsmöglichkeiten sowie die
                    professionelle Begleitung beim Erschließen neuer und alternativer Fühl-, Denk- und Verhaltensmuster.
                    Hierzu bedienen wir uns verschiedener Methoden, die durch die Systemische Therapie, die kognitive
                    Verhaltenstherapie sowie die Hypno- und Schematherapie motiviert sind.
                </p>
                <p>
                    Wir freuen uns mit Ihnen zusammenzuarbeiten und Ihnen eine professionelle und
                    bewältigungsorientierte Hilfe bei Ihren psychischen Problemen und Herausforderungen anzubieten. Im
                    Vordergrund steht dabei für uns eine vertrauensvolle therapeutische Beziehung. Wir legen sehr viel
                    Wert darauf Ihnen und Ihren Schwierigkeiten angemessen Zeit zu geben.
                </p>
                <p>Kontaktieren Sie uns gerne für ein unverbindliches Erstgespräch.</p>
            </div>
        </section>
    );
}
