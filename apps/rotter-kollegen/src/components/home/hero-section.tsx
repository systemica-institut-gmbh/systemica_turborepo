import React from "react";
import { cn } from "@repo/utils";
import { Heading, Text } from "../ui/typography";
import TypewriterText from "./TypewriterText";

export default function HeroSection({ animatedText }: { animatedText: string }) {
    return (
        <section className={"grid w-full"}>
            <div
                className={
                    "mt-16 flex flex-col items-center justify-center gap-4 overflow-hidden md:mt-6 lg:flex-row lg:gap-8"
                }
            >
                <Heading
                    as="h1"
                    level="h1"
                    className={cn(
                        "h-[254px] w-full py-3 text-left text-3xl sm:h-[184px] md:h-auto md:pb-10 md:text-4xl lg:mt-16 lg:max-w-[50%] lg:text-6xl"
                    )}
                >
                    {animatedText && <TypewriterText text={animatedText} />}
                </Heading>

                <div className={"relative w-full place-content-end lg:max-w-[50%]"}>
                    {/* Fixed height container with aspect ratio to prevent CLS */}
                    <div className="relative h-[20rem] w-full overflow-hidden rounded-lg md:h-[24rem] lg:h-[32rem]">
                        <picture>
                            {/* AVIF format with responsive sizes for modern browsers */}
                            <source
                                type="image/avif"
                                srcSet="/home/rotter-kollegen-home-w320.avif 320w,
                                        /home/rotter-kollegen-home-w384.avif 384w,
                                        /home/rotter-kollegen-home-w480.avif 480w,
                                        /home/rotter-kollegen-home-w640.avif 640w,
                                        /home/rotter-kollegen-home-w768.avif 768w,
                                        /home/rotter-kollegen-home-w960.avif 960w,
                                        /home/rotter-kollegen-home-w1200.avif 1200w,
                                        /home/rotter-kollegen-home-w1600.avif 1600w"
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 640px"
                            />

                            {/* WebP format with responsive sizes as fallback */}
                            <source
                                type="image/webp"
                                srcSet="/home/rotter-kollegen-home-w320.webp 320w,
                                        /home/rotter-kollegen-home-w384.webp 384w,
                                        /home/rotter-kollegen-home-w480.webp 480w,
                                        /home/rotter-kollegen-home-w640.webp 640w,
                                        /home/rotter-kollegen-home-w768.webp 768w,
                                        /home/rotter-kollegen-home-w960.webp 960w,
                                        /home/rotter-kollegen-home-w1200.webp 1200w,
                                        /home/rotter-kollegen-home-w1600.webp 1600w"
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 640px"
                            />

                            {/* Fallback image - use smaller size for mobile-first approach */}
                            <img
                                src="/home/rotter-kollegen-home-w640.webp"
                                srcSet="/home/rotter-kollegen-home-w320.webp 320w,
                                        /home/rotter-kollegen-home-w384.webp 384w,
                                        /home/rotter-kollegen-home-w480.webp 480w,
                                        /home/rotter-kollegen-home-w640.webp 640w,
                                        /home/rotter-kollegen-home-w768.webp 768w"
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 640px"
                                alt="Ausstattung der privaten Praxis für Psychotherapie, Beratung und Coaching."
                                width="640"
                                height="427"
                                className="absolute inset-0 h-full w-full object-cover object-center"
                                loading="eager"
                                fetchPriority="high"
                            />
                        </picture>
                    </div>
                </div>
            </div>
            <div className={"text-secondary-text hidden lg:block"}>
                {/* Container for desktop view */}
                <div className={"text-paragraph mt-5 flex gap-8"}>
                    <Text as="p" variant="paragraph" className="text-secondary-text">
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
                    </Text>
                    <Text as="p" variant="paragraph" className="text-secondary-text">
                        Wir freuen uns mit Ihnen zusammenzuarbeiten und Ihnen eine professionelle und
                        bewältigungsorientierte Hilfe bei Ihren psychischen Problemen und Herausforderungen anzubieten.
                        Im Vordergrund steht dabei für uns eine vertrauensvolle therapeutische Beziehung. Wir legen sehr
                        viel Wert darauf Ihnen und Ihren Schwierigkeiten angemessen Zeit zu geben.
                        <br />
                        <br />
                        Kontaktieren Sie uns für ein Erstgespräch.
                    </Text>
                </div>
            </div>
            <div className={"mt-12 block space-y-4 lg:mt-0 lg:hidden"}>
                <Text variant="body">
                    Herausforderungen, Schwierigkeiten und Krisen gehören zu unserem Leben. Gelingt die Anpassung oder
                    Bewältigung nicht aus eigener Kraft, können daraus behandlungswürdige psychische Störungen
                    entstehen, die zusätzlicher Unterstützung und Begleitung bedürfen.
                </Text>
                <Text variant="body">
                    Psychotherapie bedeutet für uns den Gewinn an individueller Freiheit und die Wiederentdeckung
                    eigener Ressourcen. Gemeinsam werden wir uns mit Ihnen lösungsorientiert auf die Suche nach neuen
                    Möglichkeitsräumen begeben.
                </Text>
                <Text variant="body">
                    Unsere Aufgabe ist dabei die Verstärkung Ihrer eigenen Bewältigungsmöglichkeiten sowie die
                    professionelle Begleitung beim Erschließen neuer und alternativer Fühl-, Denk- und Verhaltensmuster.
                    Hierzu bedienen wir uns verschiedener Methoden, die durch die Systemische Therapie, die kognitive
                    Verhaltenstherapie sowie die Hypno- und Schematherapie motiviert sind.
                </Text>
                <Text variant="body">
                    Wir freuen uns mit Ihnen zusammenzuarbeiten und Ihnen eine professionelle und
                    bewältigungsorientierte Hilfe bei Ihren psychischen Problemen und Herausforderungen anzubieten. Im
                    Vordergrund steht dabei für uns eine vertrauensvolle therapeutische Beziehung. Wir legen sehr viel
                    Wert darauf Ihnen und Ihren Schwierigkeiten angemessen Zeit zu geben.
                </Text>
                <Text variant="body">Kontaktieren Sie uns für ein Erstgespräch.</Text>
            </div>
        </section>
    );
}
