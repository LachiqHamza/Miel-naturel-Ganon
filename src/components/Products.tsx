import Image from "next/image";
import { products } from "@/lib/products";
import { waLink } from "@/lib/site";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import TiltCard from "./fx/TiltCard";
import { HoneycombPattern, WhatsAppIcon } from "./icons";

export default function Products() {
  return (
    <section
      id="products"
      className="relative overflow-hidden bg-parchment py-28"
    >
      <div
        className="pointer-events-none absolute inset-0 text-honey/8"
        aria-hidden="true"
      >
        <HoneycombPattern id="hex-products" />
      </div>
      <span className="ghost-word -top-8 start-[-4%]" aria-hidden="true">
        عسل
      </span>

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="تشكيلتنا"
          title="مذاقات من كل ربوع المغرب"
          subtitle="كل نوع من أعسالنا يحمل نكهة الأرض التي جُني منها — اختاروا مذاقكم المفضل واطلبوه مباشرة عبر واتساب."
        />

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, i) => (
            <Reveal
              key={product.id}
              delay={(i % 3) * 130}
              className={i % 3 === 1 ? "lg:translate-y-10" : ""}
            >
              <TiltCard max={7} className="h-full rounded-3xl">
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-cream shadow-card transition-shadow duration-500 hover:shadow-luxe">
                  <div className="shine relative aspect-[4/5] overflow-hidden">
                    <Image
                      src={product.image}
                      alt={product.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {product.badge ? (
                      <span className="absolute right-4 top-4 z-10 rounded-full bg-honey px-4 py-1.5 text-xs font-bold text-night shadow-gold">
                        {product.badge}
                      </span>
                    ) : null}
                    <div
                      className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-night/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-semibold uppercase tracking-widest text-honey-deep/70">
                      {product.latinName}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-cocoa">
                      {product.name}
                    </h3>
                    <p className="mt-3 flex-1 leading-relaxed text-bark/80">
                      {product.description}
                    </p>

                    <ul className="mt-4 flex flex-wrap gap-2">
                      {product.notes.map((note) => (
                        <li
                          key={note}
                          className="rounded-full bg-honey/10 px-3 py-1 text-xs font-semibold text-honey-deep"
                        >
                          {note}
                        </li>
                      ))}
                    </ul>

                    <a
                      href={waLink(
                        `السلام عليكم، أود طلب ${product.name} 🍯 — هل هو متوفر حالياً؟`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 flex items-center justify-center gap-2 rounded-full border-2 border-honey px-5 py-3 font-bold text-honey-deep transition-all group-hover:bg-honey group-hover:text-night"
                    >
                      <WhatsAppIcon className="h-5 w-5" />
                      اطلب هذا العسل
                    </a>
                  </div>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
