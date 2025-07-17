// import Image from "next/image";
import React from "react";
import HeroSection from "../components/home/hero-section";
import { Banner } from "../components/home/banner";
import { TeamSection } from "../components/home/team-section";
import { Button } from "@repo/ui-shadcn/button";
// import InfoSection from "../components/home/info-section";

export default function Home() {
  return (
    <div className="mx-auto max-w-screen-2xl px-9 md:px-24 font-sans w-full overflow-x-hidden  grid gap-5 md:gap-20  md:my-10 ">
      <div className="lg:px-2">
        <HeroSection
          animatedText="Privatpraxis für Psychotherapie, Beratung & Coaching."
          subtitle="Herausforderungen, Schwierigkeiten und Krisen gehören zu unserem Leben. Gelingt die Anpassung oder Bewältigung nicht aus eigener Kraft, können daraus behandlungswürdige psychische Störungen entstehen, die zusätzlicher Unterstützung und Begleitung bedürfen."
          chips={["Zur Kontaktaufnahme"]}
        />
      </div>

      <div className="md:px-2">
        <p className="md:columns-2 gap-20">
          Psychotherapie bedeutet für uns den Gewinn an individueller Freiheit
          und die Wiederentdeckung eigener Ressourcen. Gemeinsam werden wir uns
          mit Ihnen lösungsorientiert auf die Suche nach neuen
          Möglichkeitsräumen begeben. Unsere Aufgabe ist dabei die Verstärkung
          Ihrer eigenen Bewältigungsmöglichkeiten sowie die professionelle
          Begleitung beim Erschließen neuer und alternativer Fühl-, Denk- und
          Verhaltensmuster. Hierzu bedienen wir uns verschiedener Methoden, die
          durch die Systemische Therapie, die kognitive Verhaltenstherapie sowie
          die Hypno- und Schematherapie motiviert sind. Wir freuen uns mit Ihnen
          zusammenzuarbeiten und Ihnen eine professionelle und
          bewältigungsorientierte Hilfe bei Ihren psychischen Problemen und
          Herausforderungen anzubieten. Im Vordergrund steht dabei für uns eine
          vertrauensvolle therapeutische Beziehung. Wir legen sehr viel Wert
          darauf Ihnen und Ihren Schwierigkeiten angemessen Zeit zu geben.
          Kontaktieren Sie uns gerne für ein unverbindliches Erstgespräch.
        </p>
      </div>
      <div className="lg:px-2">
        <Banner />
      </div>
      {/* <div className="lg:px-2">
        <InfoSection />
      </div> */}
      <TeamSection />
    </div>
  );
}
