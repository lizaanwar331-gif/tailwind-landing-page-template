export default function Cta() {
  return (
    <section>
      <div className="mx-auto max-w-6xl px-4 pb-10 sm:px-6">
        <div className="overflow-hidden rounded-[2rem] bg-gray-950 shadow-xl">
          <div className="grid gap-8 px-6 py-10 md:grid-cols-[1fr_0.8fr] md:items-center md:px-12 md:py-14">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-gray-400">
                Limited launch offer
              </p>
              <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">
                Step into the season with 15% off your first pair.
              </h2>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row md:justify-end">
              <a
                className="btn bg-white text-gray-950 shadow-sm hover:bg-gray-100"
                href="#collection"
              >
                Shop now
              </a>
              <a
                className="btn border border-white/20 bg-white/5 text-white hover:bg-white/10"
                href="#0"
              >
                Size guide
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
