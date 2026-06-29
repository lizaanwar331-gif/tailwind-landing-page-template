import Link from "next/link";
import Logo from "./logo";

export default function Header() {
  return (
    <header className="fixed top-2 z-30 w-full md:top-6">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative flex h-14 items-center justify-between gap-4 rounded-2xl bg-white/90 px-4 shadow-lg shadow-black/[0.04] backdrop-blur-xs before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-transparent before:[background:linear-gradient(var(--color-gray-100),var(--color-gray-200))_border-box] before:[mask-composite:exclude_!important] before:[mask:linear-gradient(white_0_0)_padding-box,_linear-gradient(white_0_0)]">
          <Logo />

          <nav className="hidden items-center gap-6 text-sm font-medium text-gray-600 md:flex">
            <Link className="hover:text-gray-950" href="#collection">
              Collection
            </Link>
            <Link className="hover:text-gray-950" href="#fit">
              Comfort
            </Link>
            <Link className="hover:text-gray-950" href="#0">
              Size guide
            </Link>
          </nav>

          <Link
            href="#collection"
            className="btn-sm bg-gray-950 text-white shadow-sm hover:bg-gray-800"
          >
            Shop now
          </Link>
        </div>
      </div>
    </header>
  );
}
