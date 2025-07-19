import React from "react";

import TypewriterText from "./TypewriterText";

export default function HeroSection({ animatedText, subtitle }: { animatedText: string; subtitle: string }) {
    return (
        <section className={"grid w-full md:grid-cols-2"}>
            <div className={"max-w-full space-y-6 text-left md:space-y-12"}>
                <h1
                    className={
                        "grid h-[200px] w-full place-items-center text-wrap text-3xl leading-tight tracking-tight md:h-60 md:pb-10 md:text-4xl lg:text-6xl"
                    }
                >
                    {/* w-full max-w-full px-4 py-10 text-3xl leading-tight tracking-tight text-wrap break-words md:text-4xl lg:text-6xl */}
                    {animatedText && <TypewriterText text={animatedText} />}
                </h1>

                <video
                    src={"https://www.bratschi.ch/assets/content/images/stage-videos/bratschi_luchs.webm"}
                    autoPlay
                    muted
                    loop
                    className={"h-[366px] w-full object-cover object-top md:hidden"}
                ></video>

                <p className={"text-muted-foreground-subtle mt-10 tracking-[-0.32px]"}>{subtitle}</p>
                <p className={"text-muted-foreground-subtle mt-10 hidden tracking-[-0.32px] md:block"}>
                    Psychotherapie bedeutet für uns den Gewinn an individueller Freiheit und die Wiederentdeckung
                    eigener Ressourcen. Gemeinsam werden wir uns mit Ihnen lösungsorientiert auf die Suche nach neuen
                    Möglichkeitsräumen begeben.
                </p>
                <p className={"text-muted-foreground-subtle mt-10 hidden tracking-[-0.32px] md:block"}>
                    Unsere Aufgabe ist dabei die Verstärkung Ihrer eigenen Bewältigungsmöglichkeiten sowie die
                    professionelle Begleitung beim Erschließen neuer und alternativer Fühl-, Denk- und Verhaltensmuster.
                    Hierzu bedienen wir uns verschiedener Methoden, die durch die Systemische Therapie, die kognitive
                    Verhaltenstherapie sowie die Hypno- und Schematherapie motiviert sind.
                </p>
            </div>
            <div className={"space-y-10"}>
                <video
                    src={"https://www.bratschi.ch/assets/content/images/stage-videos/bratschi_luchs.webm"}
                    autoPlay
                    muted
                    loop
                    className={"hidden w-full object-cover object-left-top md:block md:h-[450px]"}
                ></video>
                <div className={"space-y-12 pl-8"}>
                    <p className={"text-muted-foreground-subtle hidden gap-20 tracking-[-0.32px] md:block"}>
                        Wir freuen uns mit Ihnen zusammenzuarbeiten und Ihnen eine professionelle und
                        bewältigungsorientierte Hilfe bei Ihren psychischen Problemen und Herausforderungen anzubieten.
                        Im Vordergrund steht dabei für uns eine vertrauensvolle therapeutische Beziehung. Wir legen sehr
                        viel Wert darauf Ihnen und Ihren Schwierigkeiten angemessen Zeit zu geben.
                    </p>
                    <p className={"text-muted-foreground-subtle hidden gap-20 tracking-[-0.32px] md:block"}>
                        Kontaktieren Sie uns gerne für ein unverbindliches Erstgespräch.
                    </p>
                </div>
            </div>
        </section>
    );
}
