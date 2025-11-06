import SceneCaption from "@/components/scene-caption";
import SurrealCanvas from "@/components/surreal-canvas";

const timelines = [
  {
    title: "Auroral Waterfall",
    copy:
      "Water flows upward in shimmering ribbons, lifting fragments of memory like lanterns toward a lavender moon."
  },
  {
    title: "Levitating Orchard",
    copy:
      "Fruit carved from prismed light spins slowly, each rotation revealing a different season whispering in reverse."
  },
  {
    title: "Whale of Obsidian",
    copy:
      "Its silent song rearranges constellations into calligraphy, etching poems that only dreams can translate."
  }
];

export default function Page() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#131633]/70 to-[#05050d]" />
      <SurrealCanvas />

      <div className="relative z-10 flex flex-col min-h-screen">
        <header className="px-6 pt-10 md:pt-16">
          <div className="max-w-5xl mx-auto text-center md:text-left">
            <span className="inline-flex items-center gap-3 text-auroraGreen/70 text-xs tracking-[0.4em] uppercase">
              <span className="h-px w-8 bg-auroraGreen/40" />
              dream log
              <span className="h-px w-8 bg-auroraGreen/40" />
            </span>
            <h2 className="mt-6 font-display text-5xl md:text-6xl text-coralDream drop-shadow-[0_10px_40px_rgba(255,143,163,0.25)]">
              Surreal Reverie
            </h2>
            <p className="mt-6 text-neonMist/80 max-w-xl leading-relaxed">
              Step beyond the ordinary horizon and witness a scene stitched together from lucid twilight,
              gravity poems, and echoes from tomorrow&apos;s tides.
            </p>
          </div>
        </header>

        <SceneCaption />

        <section className="relative z-10 mt-auto px-6 pb-16">
          <div className="max-w-5xl mx-auto grid gap-6 md:grid-cols-3">
            {timelines.map((item) => (
              <article
                key={item.title}
                className="group relative overflow-hidden rounded-3xl border border-white/5 bg-white/5 backdrop-blur-xl transition duration-700 hover:scale-[1.02]"
              >
                <div className="pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100">
                  <div className="absolute inset-0 bg-gradient-to-br from-coralDream/30 via-transparent to-auroraGreen/25 mix-blend-screen" />
                </div>
                <div className="relative p-6 space-y-4">
                  <h3 className="font-display text-2xl text-neonMist">{item.title}</h3>
                  <p className="text-neonMist/80 text-sm leading-relaxed">{item.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
