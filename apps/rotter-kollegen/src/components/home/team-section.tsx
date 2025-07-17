import Image from "next/image";

const people = [
  {
    name: "Dominik Rotter, M. Sc.",
    title: "Psychologischer Psychotherapeut",
    location: "Ulm",
    image: "https://picsum.photos/id/1027/600/600",
    email: "dr@psydot.de",
  },
  {
    name: "Dr. Franziska Potocnik",
    title: "Psychologische Psychotherapeutin",
    location: "Stuttgart",
    image: "https://picsum.photos/id/1026/600/600",
    email: "franziska.p@psydot.de",
  },
  {
    name: "K. Stremlow, M. Sc.",
    title: "Psychologischer Psychotherapeut",
    location: "Karlsruhe",
    image: "https://picsum.photos/id/1025/600/600",
    email: "k.stremlow@psydot.de",
  },
];

function TeamSection() {
  return (
    <section className="px-6 py-12 max-w-6xl w-full mx-auto text-center">
      <h2 className="text-4xl font-sans font-bold mb-4 text-gray-900">
        Unser Team bei Psydot®
      </h2>
      <p className="text-lg text-gray-600 mb-10">
        Psychologische Psychotherapeut:innen aus Ulm, Stuttgart und Karlsruhe
      </p>
      <div className="grid md:grid-cols-3 gap-4">
        {people.map((person, index) => (
          <div
            key={index}
            className="shadow-lg border border-gray-200 overflow-hidden "
          >
            <div className="w-full h-80 relative">
              <Image
                src={person.image}
                alt={person.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-6 flex flex-col items-start">
              <h3 className="text-xl font-sans font-semibold text-gray-900 mb-1">
                {person.name}
              </h3>
              <p className="text-sm text-left text-gray-900">{person.title}</p>
              <p className="text-sm text-gray-600">{person.location}</p>
              <p className="text-sm text-[--primary]">{person.email}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export { TeamSection };
