"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 bg-night px-6 text-center">
      <p className="font-display text-5xl font-bold text-amber-glow">
        وقع خطأ غير متوقع
      </p>
      <p className="max-w-md text-lg text-cream/75">
        نعتذر عن هذا الخلل — يمكنكم إعادة المحاولة، أو التواصل معنا مباشرة عبر
        واتساب.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <button
          type="button"
          onClick={reset}
          className="rounded-full bg-honey px-8 py-3.5 font-bold text-night transition-colors hover:bg-honey-light"
        >
          إعادة المحاولة
        </button>
        <a
          href="https://wa.me/212652273665"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border-2 border-cream/40 px-8 py-3.5 font-bold text-cream transition-colors hover:border-amber-glow hover:text-amber-glow"
        >
          واتساب
        </a>
      </div>
    </main>
  );
}
