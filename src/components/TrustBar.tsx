import Reveal from "./Reveal";
import {
  BadgeCheckIcon,
  BeeIcon,
  MountainIcon,
  TruckIcon,
} from "./icons";

const items = [
  {
    icon: BeeIcon,
    title: "من مناحلنا الخاصة",
    text: "نربي نحلنا بأنفسنا، فنضمن لكم عسلاً أصلياً بدون وسطاء.",
  },
  {
    icon: BadgeCheckIcon,
    title: "جودة مضمونة",
    text: "كل برطمان يمر بفحص دقيق قبل أن يصل إلى مائدتكم.",
  },
  {
    icon: MountainIcon,
    title: "من الجبل والصحراء",
    text: "مناحل موزعة بين مرتفعات الأطلس والسهول والواحات.",
  },
  {
    icon: TruckIcon,
    title: "جملة وتسقيط",
    text: "أثمنة مناسبة للتجار والأسر، مع خدمة قريبة منكم.",
  },
] as const;

export default function TrustBar() {
  return (
    <section id="trust" aria-label="لماذا تختاروننا" className="bg-cream py-16">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {items.map((item, i) => (
          <Reveal
            key={item.title}
            delay={i * 120}
            className="flex items-start gap-4"
          >
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-honey/10 text-honey-deep">
              <item.icon className="h-7 w-7" />
            </span>
            <div>
              <h3 className="mb-1 font-bold text-cocoa">{item.title}</h3>
              <p className="text-sm leading-relaxed text-bark/75">
                {item.text}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
