const products = [
  {
    name: "AeroFlex Runner",
    type: "Training",
    price: "$149",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Courtline Pro",
    type: "Lifestyle",
    price: "$129",
    image:
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Metro Knit",
    type: "Everyday",
    price: "$119",
    image:
      "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=900&q=85",
  },
];

export default function BusinessCategories() {
  return (
    <section id="collection">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="py-12 md:py-20">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-gray-500">
                Curated collection
              </p>
              <h2 className="mt-2 text-3xl font-bold text-gray-950 md:text-4xl">
                Built for movement. Styled for everything else.
              </h2>
            </div>
            <a
              className="text-sm font-semibold text-gray-950 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-950"
              href="#0"
            >
              View all footwear
            </a>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {products.map((product) => (
              <article
                className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                key={product.name}
              >
                <div className="overflow-hidden bg-gray-100">
                  <img
                    className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
                    src={product.image}
                    alt={`${product.name} shoe`}
                  />
                </div>
                <div className="flex items-center justify-between gap-4 p-5">
                  <div>
                    <h3 className="font-bold text-gray-950">{product.name}</h3>
                    <p className="mt-1 text-sm text-gray-500">
                      {product.type}
                    </p>
                  </div>
                  <div className="text-lg font-bold text-gray-950">
                    {product.price}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
