import React from "react";

import { Banner } from "@/components/banner";

import { TeamWithFour } from "@/components/team-with-four";
import { bannerDetails } from "@/config/nav";
import { teamMembers } from "@/config/team-member";
import HeroSection from "@/components/home/hero-section";

export default function Home() {
    return (
        <div className={"mx-auto grid w-full overflow-x-hidden md:px-24"}>
            <HeroSection
                animatedText={"Privatpraxis für Psychotherapie, Beratung & Coaching."}
                subtitle={
                    "Herausforderungen, Schwierigkeiten und Krisen gehören zu unserem Leben. Gelingt die Anpassung oder Bewältigung nicht aus eigener Kraft, können daraus behandlungswürdige psychische Störungen entstehen, die zusätzlicher Unterstützung und Begleitung bedürfen."
                }
            />
            <div className={"text-paragraph mt-12 block md:mt-0 md:hidden"}>
                <p className={"text-secondary tracking-[-0.32px] md:hidden"}>
                    Herausforderungen, Schwierigkeiten und Krisen gehören zu unserem Leben. Gelingt die Anpassung oder
                    Bewältigung nicht aus eigener Kraft, können daraus behandlungswürdige psychische Störungen
                    entstehen, die zusätzlicher Unterstützung und Begleitung bedürfen.
                </p>
                <p className={"text-secondary tracking-[-0.32px] md:hidden"}>
                    Psychotherapie bedeutet für uns den Gewinn an individueller Freiheit und die Wiederentdeckung
                    eigener Ressourcen. Gemeinsam werden wir uns mit Ihnen lösungsorientiert auf die Suche nach neuen
                    Möglichkeitsräumen begeben.
                </p>
                <p className={"text-secondary tracking-[-0.32px] md:hidden"}>
                    Unsere Aufgabe ist dabei die Verstärkung Ihrer eigenen Bewältigungsmöglichkeiten sowie die
                    professionelle Begleitung beim Erschließen neuer und alternativer Fühl-, Denk- und Verhaltensmuster.
                    Hierzu bedienen wir uns verschiedener Methoden, die durch die Systemische Therapie, die kognitive
                    Verhaltenstherapie sowie die Hypno- und Schematherapie motiviert sind.
                </p>
                <p className={"text-secondary tracking-[-0.32px] md:hidden"}>
                    Wir freuen uns mit Ihnen zusammenzuarbeiten und Ihnen eine professionelle und
                    bewältigungsorientierte Hilfe bei Ihren psychischen Problemen und Herausforderungen anzubieten. Im
                    Vordergrund steht dabei für uns eine vertrauensvolle therapeutische Beziehung. Wir legen sehr viel
                    Wert darauf Ihnen und Ihren Schwierigkeiten angemessen Zeit zu geben.
                </p>
                <p className={"text-secondary tracking-[-0.32px] md:hidden"}>
                    Kontaktieren Sie uns gerne für ein unverbindliches Erstgespräch.
                </p>
            </div>
            <TeamWithFour teamMembers={teamMembers} />
            <Banner
                title={bannerDetails.title}
                description={bannerDetails.description}
                buttonText={bannerDetails.buttonText}
                buttonUrl={bannerDetails.buttonUrl}
            />
        </div>
    );
}
