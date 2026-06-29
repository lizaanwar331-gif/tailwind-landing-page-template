const features = [
  {
    title: "Responsive cushioning",
    text: "Layered foam absorbs impact without feeling bulky, so the shoe stays light and quick underfoot.",
  },
  {
    title: "Breathable engineered knit",
    text: "Flexible uppers move with your foot and keep airflow steady through long commutes and workouts.",
  },
  {
    title: "All-day stability",
    text: "A sculpted heel counter and grippy outsole help each step feel planted on pavement, gym floors, and travel days.",
  },
  {
    title: "Premium finish",
    text: "Clean profiles, elevated materials, and neutral colorways make every pair easy to dress up or down.",
  },
];

export default function FeaturesPlanet() {
  return (
    <section
      id="fit"
      className="relative overflow-hidden bg-gray-950 text-white"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 py-16 md:grid-cols-[0.9fr_1fr] md:items-center md:py-24">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-gray-400">
              Comfort technology
            </p>
            <h2 className="mt-3 text-3xl font-bold text-white md:text-5xl">
              Designed to feel better from the first wear.
            </h2>
            <p className="mt-5 text-lg text-gray-300">
              Stride Studio pairs performance construction with a polished
              everyday look, so your shoes can keep up without shouting for
              attention.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {features.map((feature, index) => (
              <article
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-6"
                key={feature.title}
              >
                <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-sm font-bold text-gray-950">
                  0{index + 1}
                </div>
                <h3 className="text-lg font-bold text-white">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-gray-400">
                  {feature.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
