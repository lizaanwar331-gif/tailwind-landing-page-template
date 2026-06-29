import PageIllustration from "@/components/page-illustration";

const stats = [
  ["12K+", "pairs shipped"],
  ["4.9/5", "customer rating"],
  ["30-day", "easy returns"],
];

export default function HeroHome() {
  return (
    <section className="relative overflow-hidden">
      <PageIllustration />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 pb-16 pt-32 md:grid-cols-[1fr_0.9fr] md:items-center md:pb-24 md:pt-40">
          <div data-aos="zoom-y-out">
            <div className="mb-5 inline-flex rounded-full border border-gray-200 bg-white px-4 py-1.5 text-sm font-medium text-gray-700 shadow-sm">
              New summer collection is live
            </div>
            <h1 className="max-w-3xl text-5xl font-bold text-gray-950 md:text-7xl">
              Premium shoes for every stride.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-gray-700">
              Performance comfort, refined silhouettes, and durable materials
              made for long days, city walks, and sharp everyday style.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                className="btn group bg-gray-950 text-white shadow-sm hover:bg-gray-800"
                href="#collection"
              >
                <span className="relative inline-flex items-center">
                  Shop collection
                  <span className="ml-1 transition-transform group-hover:translate-x-0.5">
                    -&gt;
                  </span>
                </span>
              </a>
              <a
                className="btn bg-white text-gray-900 shadow-sm hover:bg-gray-50"
                href="#fit"
              >
                Find your fit
              </a>
            </div>
            <div className="mt-10 grid max-w-xl grid-cols-3 divide-x divide-gray-200 border-y border-gray-200 py-5">
              {stats.map(([value, label]) => (
                <div className="px-4 first:pl-0" key={label}>
                  <div className="text-2xl font-bold text-gray-950">
                    {value}
                  </div>
                  <div className="mt-1 text-sm text-gray-500">{label}</div>
                </div>
              ))}
            </div>
          </div>

          <div
            className="relative"
            data-aos="zoom-y-out"
            data-aos-delay={250}
          >
            <div className="relative overflow-hidden rounded-[2rem] bg-gray-950 shadow-2xl">
              <img
                className="aspect-[4/5] h-full w-full object-cover opacity-95"
                src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1100&q=85"
                alt="Premium athletic shoe in a studio product scene"
              />
              <div className="absolute inset-x-5 bottom-5 rounded-2xl bg-white/92 p-5 shadow-xl backdrop-blur">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="text-sm font-medium text-gray-500">
                      Featured drop
                    </div>
                    <div className="text-xl font-bold text-gray-950">
                      AeroFlex Runner
                    </div>
                  </div>
                  <div className="rounded-full bg-gray-950 px-4 py-2 text-sm font-semibold text-white">
                    $149
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -right-6 -top-6 hidden rounded-2xl bg-white p-4 shadow-xl md:block">
              <div className="text-sm font-semibold text-gray-950">
                Cloud-step foam
              </div>
              <div className="text-xs text-gray-500">Lightweight support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
