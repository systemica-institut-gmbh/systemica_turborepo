import React from 'react';
import InfoCard from "../ui/info-card";

export default function InfoSection() {
  return (
    <div className="py-6 font-serif bg-white">
      {/* News Section */}
      <section className="mb-16 grid md:grid-cols-[1fr_3fr]">
        <div className="flex flex-col justify-between">
            <h1 className="text-3xl md:text-4xl font-bold mb-6">News</h1>
            <button className="hidden md:block w-fit border rounded-full px-6 py-2 text-sm font-semibold hover:bg-gray-100">
            WEITERE NEWS
            </button>
        </div>
        
        <InfoCard
          date="28.05.2025"
          title="Bratschi berät die Rusterholz Holding AG beim Kauf sämtlicher Aktien der Bacher Garten-Center AG"
          subtitle="Mit dem Erwerb der Bacher Garten-Center AG entsteht auf der linken Seite des Zürichsees unter dem Dach der im kommenden Jahr 100-jährigen..."
          cta="WEITERLESEN"
        />
        <button className="md:hidden border rounded-full px-6 py-2 text-sm font-semibold hover:bg-gray-100">
          WEITERE NEWS
          </button>
      </section>

      {/* Events Section */}
      <section className="mb-16 grid md:grid-cols-[1fr_3fr]">
        <div className="flex flex-col justify-between">
          <h1 className="text-3xl md:text-4xl font-bold mb-6">Events</h1>
          <button className="hidden md:block w-fit border rounded-full px-6 py-2 text-sm font-semibold hover:bg-gray-100">
            ALLE EVENTS
          </button>
        </div>
       
        <InfoCard
          date="10.09.2025"
          title="4. Berner Tagung zum Life Science Recht, 10. September 2025"
          subtitle="Zukunft Medtech: Regulierung, Vergütung und Künstliche Intelligenz"
          location="Bern"
          author="Felix Kesselring"
          cta="EVENTDETAILS"
        />

        <button className="md:hidden border rounded-full px-6 py-2 text-sm font-semibold hover:bg-gray-100">
          ALLE EVENTS
        </button>
      </section>

      {/* Know-How Section */}
      <section className="grid md:grid-cols-[1fr_3fr]">
        <div className="flex flex-col justify-between">
            <h1 className="text-3xl md:text-4xl font-bold mb-6">Know-How</h1>
            <button className="hidden md:block w-fit border rounded-full px-6 py-2 text-sm font-semibold hover:bg-gray-100">
              MEHR KNOW-HOW
            </button>
        </div>
        <InfoCard
          title="zivilprozessrecht blog: Die Schutzschrift nach Art. 270 ZPO und die superprovisorische Anordnung bei vorsorglichen Massnahmen (4A_418/2024 vom 20. Dezember 2024)"
          description="Dieser Entscheid klärt, dass eine Schutzschrift zwar ein wichtiges Instrument zur Verteidigung gegen..."
        />
        <button className="md:hidden border rounded-full px-6 py-2 text-sm font-semibold hover:bg-gray-100">
          MEHR KNOW-HOW
        </button>
      </section>
    </div>
  );
}
