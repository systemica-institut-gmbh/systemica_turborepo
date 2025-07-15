import React from "react";

function Banner() {
  return (
    <section className="relative py-10 text-center text-black overflow-hidden ">
      <div
        className="absolute inset-0 z-0"
        style={{
          background: `
        radial-gradient(
          ellipse at center,
          oklch(0.4871 0.1518 253.3380) 0%,
          oklch(0.4871 0.1518 253.3380 / 0.8) 25%,
          oklch(0.55 0.15 260 / 0.6) 50%,
          oklch(0.6 0.1 230 / 0.4) 75%,
          oklch(0.9 0.05 270 / 0.1) 100%
        )
      `,
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto px-4">
        <h2 className="text-4xl font-sans font-extrabold text-black">
          Wenn Sie mit uns in Kontakt treten möchten.
        </h2>
        <p className="mt-4 text-lg text-black">
          Sie suchen psychologischen Beistand? Wir freuen uns auf Ihre
          Mitteilung und nehmen für eine Terminvereinbarung gerne mit Ihnen
          Kontakt auf.
        </p>
        <div className="mt-8">
          <button className="bg-black text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-shadow font-semibold">
            Jetzt Kontakt aufnehmen
          </button>
        </div>
      </div>
    </section>
  );
}

export { Banner };
