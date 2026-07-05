import Image from "next/image";
import { waLink } from "@/lib/site";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import TiltCard from "./fx/TiltCard";
import { LeafIcon, TruckIcon, WhatsAppIcon } from "./icons";

export default function Services() {
  return (
    <section
      id="services"
      className="grain relative isolate overflow-hidden bg-night py-28"
    >
      <Image
        src="/images/sahara-beekeeping.webp"
        alt=""
        role="presentation"
        fill
        sizes="100vw"
        className="-z-10 object-cover opacity-20"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-b from-night via-night/80 to-night"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="خدماتنا"
          title="للتجار وللأسر على حد سواء"
          subtitle="سواء كنتم محلاً تجارياً تبحثون عن مورد موثوق، أو أسرة تريد عسلها الشهري — عندنا ما يناسبكم."
          tone="dark"
        />

        <div className="grid gap-8 lg:grid-cols-2">
          <Reveal>
            <TiltCard max={4} className="gsap-rise anim-border h-full rounded-3xl">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-cocoa/60 shadow-luxe backdrop-blur-sm">
                <div className="shine relative aspect-[16/9] overflow-hidden">
                  <Image
                    src="/images/wholesale-banner.webp"
                    alt="صناديق وبراميل عسل معدة للبيع بالجملة في مستودع المنحل"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-cocoa via-transparent to-transparent"
                    aria-hidden="true"
                  />
                </div>
                <div className="flex flex-1 flex-col p-8">
                  <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-honey text-night">
                    <TruckIcon className="h-7 w-7" />
                  </span>
                  <h3 className="font-display text-3xl font-bold text-cream">
                    📦 البيع بالجملة
                  </h3>
                  <p className="mt-3 flex-1 text-lg leading-relaxed text-cream/80">
                    أثمنة جملة مناسبة وجودة موثوقة وثابتة في كل دفعة. نوفر كميات
                    كبيرة لمحلات العطارة والمواد الغذائية وشركات التوزيع، مع
                    إمكانية التوصيل.
                  </p>
                  <a
                    href={waLink(
                      "السلام عليكم، أنا تاجر وأود الاستفسار عن أثمنة البيع بالجملة 📦",
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-honey px-6 py-3.5 font-bold text-night shadow-gold transition-all hover:-translate-y-0.5 hover:bg-honey-light"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    اطلب عرض أسعار الجملة
                  </a>
                </div>
              </article>
            </TiltCard>
          </Reveal>

          <Reveal delay={150}>
            <TiltCard max={4} className="gsap-rise anim-border h-full rounded-3xl">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-cocoa/60 shadow-luxe backdrop-blur-sm">
                <div className="shine relative aspect-[16/9] overflow-hidden">
                  <Image
                    src="/images/promo-banner.webp"
                    alt="تشكيلة برطمانات عسل متنوعة معروضة بإضاءة ذهبية دافئة"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-cocoa via-transparent to-transparent"
                    aria-hidden="true"
                  />
                </div>
                <div className="flex flex-1 flex-col p-8">
                  <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-olive text-cream">
                    <LeafIcon className="h-7 w-7" />
                  </span>
                  <h3 className="font-display text-3xl font-bold text-cream">
                    🌿 التسقيط
                  </h3>
                  <p className="mt-3 flex-1 text-lg leading-relaxed text-cream/80">
                    خدمة التسقيط متوفرة لزبنائنا الكرام بشروط ميسّرة. تواصلوا معنا
                    عبر واتساب لمعرفة التفاصيل والكميات المتوفرة.
                  </p>
                  <a
                    href={waLink(
                      "السلام عليكم، أود الاستفسار عن خدمة التسقيط 🌿",
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border-2 border-olive px-6 py-3.5 font-bold text-cream transition-all hover:bg-olive"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    استفسر عن التسقيط
                  </a>
                </div>
              </article>
            </TiltCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
