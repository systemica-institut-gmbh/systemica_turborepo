// import Image from "next/image";
import React from "react";
import HeroSection from "../../components/home/hero-section";
import { Banner } from "../../components/banner";
import { bannerDetails } from "@/config/nav";
import { TeamWithFour } from "@/components/team-with-four";
// import InfoSection from "../components/home/info-section";

export default function Home() {
    return (
        <div className={"mx-auto mt-12 grid w-full gap-12 overflow-x-hidden md:px-24"}>
            <HeroSection
                animatedText={"Privatpraxis für Psychotherapie, Beratung & Coaching."}
                subtitle={
                    "Herausforderungen, Schwierigkeiten und Krisen gehören zu unserem Leben. Gelingt die Anpassung oder Bewältigung nicht aus eigener Kraft, können daraus behandlungswürdige psychische Störungen entstehen, die zusätzlicher Unterstützung und Begleitung bedürfen."
                }
            />

            <p className={"text-muted-foreground-subtle tracking-[-0.32px] md:hidden"}>
                Unsere Aufgabe ist dabei die Verstärkung Ihrer eigenen Bewältigungsmöglichkeiten sowie die
                professionelle Begleitung beim Erschließen neuer und alternativer Fühl-, Denk- und Verhaltensmuster.
                Hierzu bedienen wir uns verschiedener Methoden, die durch die Systemische Therapie, die kognitive
                Verhaltenstherapie sowie die Hypno- und Schematherapie motiviert sind.
                <br />
                Wir freuen uns mit Ihnen zusammenzuarbeiten und Ihnen eine professionelle und bewältigungsorientierte
                Hilfe bei Ihren psychischen Problemen und Herausforderungen anzubieten. Im Vordergrund steht dabei für
                uns eine vertrauensvolle therapeutische Beziehung. Wir legen sehr viel Wert darauf Ihnen und Ihren
                Schwierigkeiten angemessen Zeit zu geben.
            </p>
            <p className={"text-muted-foreground-subtle tracking-[-0.32px] md:hidden"}>
                Wir freuen uns mit Ihnen zusammenzuarbeiten und Ihnen eine professionelle und bewältigungsorientierte
                Hilfe bei Ihren psychischen Problemen und Herausforderungen anzubieten. Im Vordergrund steht dabei für
                uns eine vertrauensvolle therapeutische Beziehung. Wir legen sehr viel Wert darauf Ihnen und Ihren
                Schwierigkeiten angemessen Zeit zu geben.
            </p>
            <p className={"text-muted-foreground-subtle tracking-[-0.32px] md:hidden"}>
                Kontaktieren Sie uns gerne für ein unverbindliches Erstgespräch.
            </p>
            <Banner
                title={bannerDetails.title}
                description={bannerDetails.description}
                buttonText={bannerDetails.buttonText}
                buttonUrl={bannerDetails.buttonUrl}
            />

            <TeamWithFour />
        </div>
    );
}
