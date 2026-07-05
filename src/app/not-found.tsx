import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 bg-night px-6 text-center">
      <p className="font-display text-7xl font-bold text-amber-glow">404</p>
      <p className="max-w-md text-lg text-cream/75">
        هذه الصفحة غير موجودة — لكن العسل موجود دائماً 🍯
      </p>
      <Link
        href="/"
        className="rounded-full bg-honey px-8 py-3.5 font-bold text-night transition-colors hover:bg-honey-light"
      >
        العودة إلى الرئيسية
      </Link>
    </main>
  );
}
