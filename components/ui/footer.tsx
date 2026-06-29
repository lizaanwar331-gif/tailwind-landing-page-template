import Link from "next/link";
import Logo from "./logo";

const columns = [
  {
    title: "Shop",
    links: ["Running", "Lifestyle", "Training", "New arrivals"],
  },
  {
    title: "Support",
    links: ["Size guide", "Shipping", "Returns", "Contact"],
  },
  {
    title: "Brand",
    links: ["About", "Materials", "Stores", "Journal"],
  },
];

export default function Footer({ border = false }: { border?: boolean }) {
  return (
    <footer>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          className={`grid gap-10 py-10 sm:grid-cols-12 md:py-14 ${border ? "border-t [border-image:linear-gradient(to_right,transparent,var(--color-slate-200),transparent)1]" : ""}`}
        >
          <div className="space-y-3 sm:col-span-12 lg:col-span-5">
            <Logo />
            <p className="max-w-sm text-sm leading-6 text-gray-600">
              Premium footwear made for daily movement, travel, training, and
              clean modern style.
            </p>
            <div className="text-sm text-gray-500">
              &copy; 2026 Stride Studio. All rights reserved.
            </div>
          </div>

          {columns.map((column) => (
            <div
              className="space-y-3 sm:col-span-4 lg:col-span-2"
              key={column.title}
            >
              <h3 className="text-sm font-semibold text-gray-950">
                {column.title}
              </h3>
              <ul className="space-y-2 text-sm">
                {column.links.map((link) => (
                  <li key={link}>
                    <Link
                      className="text-gray-600 transition hover:text-gray-950"
                      href="#0"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
