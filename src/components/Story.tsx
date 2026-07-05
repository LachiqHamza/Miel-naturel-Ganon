import Image from "next/image";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import Parallax from "./fx/Parallax";

export default function Story() {
  return (
    <section id="story" className="relative overflow-hidden bg-cream py-28">
      <span
        className="ghost-word top-6 end-[-6%] opacity-80"
        aria-hidden="true"
      >
        قصتنا
      </span>

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="قصتنا"
          title="من قلب الطبيعة المغربية"
          subtitle="بين مرتفعات الأطلس وواحات الجنوب، يعتني نحّالونا بخلاياهم موسماً بعد موسم ليقدموا لكم عسلاً كما أرادته الطبيعة."
        />

        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative">
            <Parallax speed={0.08}>
              <Reveal className="relative z-10">
                <div className="overflow-hidden rounded-3xl shadow-luxe">
                  <Image
                    src="/images/beekeeper-lifestyle.webp"
                    alt="نحّال مغربي يتفقد إطارات خلية النحل في ضوء الصباح الذهبي"
                    width={880}
                    height={660}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="h-auto w-full object-cover"
                  />
                </div>
              </Reveal>
            </Parallax>
            <Parallax
              speed={-0.06}
              className="relative z-20 -mt-24 mr-auto w-2/3 sm:w-1/2 lg:-mt-32"
            >
              <Reveal delay={200}>
                <div className="overflow-hidden rounded-3xl border-4 border-cream shadow-luxe">
                  <Image
                    src="/images/atlas-harvest.webp"
                    alt="جني العسل من المناحل في مرتفعات جبال الأطلس"
                    width={640}
                    height={420}
                    sizes="(max-width: 1024px) 60vw, 30vw"
                    className="h-auto w-full object-cover"
                  />
                </div>
              </Reveal>
            </Parallax>
          </div>

          <Reveal delay={150}>
            <h3 className="font-display text-3xl font-bold leading-snug text-cocoa sm:text-4xl">
              حرفة توارثناها،
              <br />
              <span className="text-honey-deep">وأمانة نحملها في كل برطمان</span>
            </h3>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-bark/85">
              <p>
                في <strong>Miel Naturel Ganoun</strong> لا نشتري العسل لنبيعه —
                نحن من يربي النحل، ومن يتنقل بالخلايا خلف مواسم الإزهار، ومن
                يجني ويصفي ويعبئ بيده.
              </p>
              <p>
                من أزهار السدر إلى أعشاب الجبل البرية، ومن حقول الحوامض إلى صبار
                الدغموس الصحراوي، نتتبع الرحيق أينما كان لنقدم لكم مذاقات نقية
                لا تجدونها إلا عند النحّال نفسه.
              </p>
            </div>

            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                "ترحال موسمي خلف الإزهار",
                "جني يدوي يحافظ على الخلية",
                "تصفية طبيعية بدون تسخين",
                "تعبئة نظيفة في متاجرنا",
              ].map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-3 rounded-2xl bg-parchment px-4 py-3 font-semibold text-cocoa transition-transform hover:-translate-y-0.5"
                >
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full bg-honey"
                    aria-hidden="true"
                  />
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
