import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2"
      aria-label="Stride Studio"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-950 text-sm font-bold text-white">
        S
      </span>
      <span className="text-sm font-semibold tracking-wide text-gray-950">
        Stride Studio
      </span>
    </Link>
  );
}
