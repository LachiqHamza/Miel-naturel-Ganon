import Image from "next/image";
import Reveal from "./Reveal";
import Parallax from "./fx/Parallax";

export default function HoneyBand() {
  return (
    <section
      aria-label="شعارنا"
      className="honeyband grain relative isolate overflow-hidden bg-night py-32"
    >
      <Parallax speed={0.16} className="absolute -inset-y-[22%] inset-x-0 -z-10">
        <Image
          src="/images/honeycomb-macro.webp"
          alt="نسيج شمع العسل الذهبي عن قرب — خلايا سداسية مضيئة"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </Parallax>
      <div className="absolute inset-0 -z-10 bg-night/55" aria-hidden="true" />

      <Reveal className="honeyband-quote relative mx-auto max-w-3xl px-5 text-center">
        <p className="font-display text-3xl font-bold leading-relaxed text-cream sm:text-5xl">
          «النحلة لا تغش،
          <br />
          <span className="text-shimmer">ونحن تعلمنا منها»</span>
        </p>
        <p className="mt-6 text-lg text-amber-glow">
          عسل يُجنى بصبر، ويُقدَّم بأمانة
        </p>
      </Reveal>
    </section>
  );
}
