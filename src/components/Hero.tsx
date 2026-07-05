import Image from "next/image";
import { site, waLink } from "@/lib/site";
import CountUp from "./fx/CountUp";
import FlyingBees from "./fx/FlyingBees";
import HeroParticles from "./fx/HeroParticles";
import Magnetic from "./fx/Magnetic";
import MouseParallax from "./fx/MouseParallax";
import { ArrowIcon, WhatsAppIcon } from "./icons";

const stats = [
  { to: 6, prefix: "+", label: "أنواع من العسل" },
  { to: 100, suffix: "%", label: "طبيعي وأصلي" },
  { to: 2, label: "متاجر في خدمتكم" },
] as const;

function FloatingHex({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <polygon
        points="50,4 93,27 93,73 50,96 7,73 7,27"
        stroke="currentColor"
        strokeWidth="2.5"
      />
    </svg>
  );
}

export default function Hero() {
  return (
    <section
      id="top"
      className="grain relative isolate flex min-h-svh items-center overflow-hidden bg-night"
    >
      {/* cinematic bee backdrop with mouse-parallax depth */}
      <MouseParallax strength={18} className="absolute -inset-[2.5%] -z-10">
        <div className="hero-bg absolute inset-0">
          <Image
            src="/images/bees-hero.webp"
            alt="نحل العسل يعمل على أقراص الشمع الذهبية بإضاءة سينمائية دافئة"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      </MouseParallax>
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-l from-night/95 via-night/55 to-night/25"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 bg-[radial-gradient(120%_90%_at_75%_10%,transparent_40%,rgba(32,21,5,0.65)_100%)]"
        aria-hidden="true"
      />

      <HeroParticles />
      <FlyingBees />

      <FloatingHex className="animate-float absolute left-[10%] top-[16%] h-24 w-24 text-amber-glow/20 max-lg:hidden" />
      <FloatingHex className="animate-float absolute bottom-[26%] left-[30%] h-12 w-12 rotate-12 text-honey/25 [animation-delay:2.2s] max-lg:hidden" />

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-32 pt-32 lg:px-8">
        <div className="max-w-2xl">
          <p className="hero-fade mb-6 inline-flex items-center gap-2 rounded-full border border-amber-glow/40 bg-night/40 px-4 py-2 text-sm font-semibold text-amber-glow backdrop-blur-sm [animation-delay:0.1s]">
            🐝 من المنحل إلى مائدتكم — بدون وسطاء
          </p>

          <h1 className="font-display text-5xl font-bold leading-[1.12] text-cream sm:text-6xl lg:text-7xl">
            <span className="hero-line">
              <span>عسل أصلي</span>
            </span>
            <span className="hero-line">
              <span className="text-shimmer">بمذاقات متنوعة</span>
            </span>
            <span className="hero-line">
              <span>وجودة مضمونة</span>
            </span>
          </h1>

          <p className="hero-fade mt-6 max-w-xl text-lg leading-relaxed text-cream/85 [animation-delay:0.85s] sm:text-xl">
            {site.name} — نجني لكم أجود أنواع العسل الحر مباشرة من مناحلنا في
            الجبال والسهول المغربية: السدر، أعشاب الجبل، الليمون، الدغموس
            وأنواع أخرى.
          </p>

          <div className="hero-fade mt-10 flex flex-wrap items-center gap-4 [animation-delay:1.05s]">
            <Magnetic strength={12}>
              <a
                href={waLink("السلام عليكم، أود طلب عسل أصلي من مناحلكم 🍯")}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-full bg-honey px-8 py-4 text-lg font-bold text-night shadow-gold transition-colors hover:bg-honey-light"
              >
                <WhatsAppIcon className="h-6 w-6 transition-transform group-hover:rotate-12" />
                اطلب عبر واتساب
              </a>
            </Magnetic>
            <a
              href="#products"
              className="flex items-center gap-2 rounded-full border-2 border-cream/40 px-8 py-4 text-lg font-bold text-cream transition-all hover:border-amber-glow hover:text-amber-glow"
            >
              اكتشف منتجاتنا
              <ArrowIcon className="h-5 w-5" />
            </a>
          </div>

          <dl className="hero-fade mt-14 flex max-w-md divide-x divide-x-reverse divide-cream/20 [animation-delay:1.25s]">
            {stats.map((stat) => (
              <div key={stat.label} className="flex-1 px-5 first:pr-0">
                <dt className="order-2 text-sm text-cream/70">{stat.label}</dt>
                <dd className="font-display text-3xl font-bold text-amber-glow">
                  <CountUp
                    to={stat.to}
                    prefix={"prefix" in stat ? stat.prefix : ""}
                    suffix={"suffix" in stat ? stat.suffix : ""}
                  />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <a
        href="#trust"
        aria-label="انتقل إلى الأسفل"
        className="hero-fade absolute bottom-10 left-1/2 hidden -translate-x-1/2 text-cream/70 transition-colors [animation-delay:1.5s] hover:text-amber-glow sm:block"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-8 w-8 animate-bounce"
          aria-hidden="true"
        >
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </a>
    </section>
  );
}
