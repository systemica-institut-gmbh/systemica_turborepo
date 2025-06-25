// import Image from "next/image";
import React from "react";
import HeroSection from "../components/home/hero-section";
import InfoSection from "../components/home/info-section";
// import TeamSection from "../components/home/team-section";

export default function Home() {
  return (
    <div className="container mx-auto">
      <div className="px-8 sm:px-14 lg:px-24 mx-auto overflow-x-hidden grid gap-5 md:gap-20 my-5 md:my-20">
        <div className="lg:px-2">
          <HeroSection
            animatedText="Willkommen in unserer Privatpraxis für Psychotherapie, Beratung und Coaching"
            subtitle="Herausforderungen, Schwierigkeiten und Krisen gehören zu unserem Leben. Gelingt die Anpassung oder Bewältigung nicht aus eigener Kraft, können daraus behandlungswürdige psychische Störungen entstehen, die zusätzlicher Unterstützung und Begleitung bedürfen."
            chips={["Zur Kontaktaufnahme"]}
          />
        </div>

        <div className="md:px-2">
          <p className="md:columns-2 gap-20">
            Herausforderungen, Schwierigkeiten und Krisen gehören zu unserem
            Leben. Gelingt die Anpassung oder Bewältigung nicht aus eigener
            Kraft, können daraus behandlungswürdige psychische Störungen
            entstehen, die zusätzlicher Unterstützung und Begleitung bedürfen.
            Psychotherapie bedeutet für uns den Gewinn an individueller Freiheit
            und die Wiederentdeckung eigener Ressourcen. Gemeinsam werden wir
            uns mit Ihnen lösungsorientiert auf die Suche nach neuen
            Möglichkeitsräumen begeben. Unsere Aufgabe ist dabei die Verstärkung
            Ihrer eigenen Bewältigungsmöglichkeiten sowie die professionelle
            Begleitung beim Erschließen neuer und alternativer Fühl-, Denk- und
            Verhaltensmuster. Hierzu bedienen wir uns verschiedener Methoden,
            die durch die Systemische Therapie, die kognitive Verhaltenstherapie
            sowie die Hypno- und Schematherapie motiviert sind. Wir freuen uns
            mit Ihnen zusammenzuarbeiten und Ihnen eine professionelle und
            bewältigungsorientierte Hilfe bei Ihren psychischen Problemen und
            Herausforderungen anzubieten. Im Vordergrund steht dabei für uns
            eine vertrauensvolle therapeutische Beziehung. Wir legen sehr viel
            Wert darauf Ihnen und Ihren Schwierigkeiten angemessen Zeit zu
            geben. Kontaktieren Sie uns gerne für ein unverbindliches
            Erstgespräch.
          </p>
        </div>
        <div className="lg:px-2">
          <InfoSection />
        </div>
        {/* <TeamSection/> */}
      </div>
    </div>
  );
}
