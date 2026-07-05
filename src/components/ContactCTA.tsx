import { site, waLink } from "@/lib/site";
import Reveal from "./Reveal";
import Magnetic from "./fx/Magnetic";
import { HoneycombPattern, PhoneIcon, WhatsAppIcon } from "./icons";

export default function ContactCTA() {
  return (
    <section
      id="contact"
      className="grain relative isolate overflow-hidden bg-gradient-to-br from-honey-deep via-honey to-honey-light py-28"
    >
      <div
        className="pointer-events-none absolute inset-0 text-night/10"
        aria-hidden="true"
      >
        <HoneycombPattern id="hex-contact" />
      </div>

      <Reveal className="relative mx-auto max-w-3xl px-5 text-center">
        <h2 className="font-display text-4xl font-bold leading-snug text-night sm:text-5xl">
          جاهزون للطلب؟ نحن على بعد رسالة واحدة
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-night/80">
          راسلونا على واتساب لطلب أي نوع من الأعسال، أو للاستفسار عن الجملة
          والتسقيط — نرد عليكم بسرعة إن شاء الله.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Magnetic strength={12}>
            <a
              href={waLink("السلام عليكم، أود الطلب من Miel Naturel Ganoun 🍯")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-3 rounded-full bg-night px-9 py-4 text-lg font-bold text-amber-glow shadow-luxe transition-colors hover:bg-cocoa sm:w-auto"
            >
              <WhatsAppIcon className="h-6 w-6" />
              تواصل عبر واتساب
            </a>
          </Magnetic>
          <a
            href={`tel:${site.phoneIntl}`}
            dir="ltr"
            className="flex w-full items-center justify-center gap-3 rounded-full border-2 border-night/50 px-9 py-4 text-lg font-bold text-night transition-colors hover:bg-night/10 sm:w-auto"
          >
            <PhoneIcon className="h-6 w-6" />
            {site.phoneDisplay}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
