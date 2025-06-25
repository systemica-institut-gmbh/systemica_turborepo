import React from 'react';
import TeamMemberCard from "../ui/team-member-card";

export default function TeamSection() {
  const members = [
    {
      image: "/images/raphael.jpg", 
      name: "RAPHAEL RIEDO",
      role: "Rechtsanwalt",
      location: "Zürich",
    },
    {
      image: "/images/hana.jpg",
      name: "HANA VIRAG",
      role: "Rechtsanwältin",
      location: "Zürich",
    },
    {
      image: "/images/daniel.jpg",
      name: "DANIEL MOSIMANN",
      role: "Rechtsanwalt, Notar",
      location: "Zug",
    },
    {
      image: "/images/sample.jpg",
      name: "MUSTER PERSON",
      role: "care",
      location: "",
    },
  ];

  return (
    <div className="py-16 bg-white font-serif">
      <div className="flex justify-between items-center mb-10 border-b border-gray-300 pb-4">
        <h2 className="text-4xl font-extrabold text-black">Das ist Bratschi</h2>
        <button className="text-sm font-bold uppercase text-black hover:underline tracking-wide flex items-center">
          Zum Team <span className="ml-1">→</span>
        </button>
      </div>

      <div className="flex flex-wrap -mx-2">
        {members.map((member, idx) => (
          <TeamMemberCard key={idx} {...member} />
        ))}
      </div>
    </div>
  );
}
