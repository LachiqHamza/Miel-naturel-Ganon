import { stores, waLink } from "@/lib/site";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { PinIcon, WhatsAppIcon } from "./icons";

export default function Stores() {
  return (
    <section id="stores" className="bg-cream py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="متاجرنا"
          title="زورونا وذوقوا قبل أن تشتروا"
          subtitle="متجران في خدمتكم — العسل معروض للتذوق، ومرحباً بكم في أي وقت."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          {stores.map((store, i) => (
            <Reveal key={store.id} delay={i * 150}>
              <article className="overflow-hidden rounded-3xl border-t-4 border-honey/80 bg-parchment shadow-card transition-shadow hover:shadow-luxe">
                <div className="map-frame">
                  <iframe
                    src={store.embedUrl}
                    title={`خريطة ${store.name} — ${store.area}`}
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-cocoa">
                        {store.name}
                      </h3>
                      <p className="mt-1 flex items-center gap-2 text-bark/75">
                        <PinIcon className="h-5 w-5 text-honey-deep" />
                        {store.area}
                      </p>
                    </div>
                    <span className="rounded-full bg-honey/10 px-4 py-1.5 text-xs font-bold text-honey-deep">
                      تذوق مجاني
                    </span>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={store.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-full bg-cocoa px-6 py-3 font-bold text-cream transition-all hover:-translate-y-0.5 hover:bg-night"
                    >
                      <PinIcon className="h-5 w-5" />
                      افتح في خرائط جوجل
                    </a>
                    <a
                      href={waLink(
                        `السلام عليكم، أود زيارة ${store.name} — هل يمكنكم تأكيد أوقات العمل؟`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-full border-2 border-honey px-6 py-3 font-bold text-honey-deep transition-colors hover:bg-honey hover:text-night"
                    >
                      <WhatsAppIcon className="h-5 w-5" />
                      واتساب
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
