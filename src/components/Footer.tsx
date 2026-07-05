import { navLinks, site, stores, waLink } from "@/lib/site";
import { products } from "@/lib/products";
import { PhoneIcon, PinIcon, WhatsAppIcon } from "./icons";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-night text-cream/80">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <p className="font-display text-2xl font-bold text-amber-glow">
            Miel Naturel Ganoun
          </p>
          <p className="mt-1 text-sm text-cream/60">{site.domain}</p>
          <p className="mt-4 leading-relaxed">{site.tagline}</p>
        </div>

        <nav aria-label="روابط الموقع">
          <h3 className="mb-4 font-bold text-cream">الموقع</h3>
          <ul className="space-y-2.5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="transition-colors hover:text-amber-glow"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="mb-4 font-bold text-cream">منتجاتنا</h3>
          <ul className="space-y-2.5">
            {products.map((product) => (
              <li key={product.id}>
                <a
                  href="#products"
                  className="transition-colors hover:text-amber-glow"
                >
                  {product.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-bold text-cream">تواصلوا معنا</h3>
          <ul className="space-y-3">
            <li>
              <a
                href={waLink("السلام عليكم 🍯")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition-colors hover:text-amber-glow"
              >
                <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
                واتساب
              </a>
            </li>
            <li>
              <a
                href={`tel:${site.phoneIntl}`}
                className="flex items-center gap-3 transition-colors hover:text-amber-glow"
              >
                <PhoneIcon className="h-5 w-5 text-honey" />
                <span dir="ltr">{site.phoneDisplay}</span>
              </a>
            </li>
            {stores.map((store) => (
              <li key={store.id}>
                <a
                  href={store.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 transition-colors hover:text-amber-glow"
                >
                  <PinIcon className="h-5 w-5 text-honey" />
                  {store.name} — {store.area}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10 py-6 text-center text-sm text-cream/50">
        <p>
          © {year} {site.name} — جميع الحقوق محفوظة. صُنع بحب في المغرب 🇲🇦🐝
        </p>
      </div>
    </footer>
  );
}
