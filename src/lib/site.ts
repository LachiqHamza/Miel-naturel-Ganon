export const site = {
  name: "Miel Naturel Ganoun",
  domain: "MielNaturel.ma",
  url: "https://mielnaturel.ma",
  tagline: "عسل أصلي بمذاقات متنوعة وجودة مضمونة مباشرة من مناحلنا 🐝",
  description:
    "ميال ناتوريل ݣنون — عسل مغربي أصلي 100% من مناحلنا: عسل السدر، أعشاب الجبل، الليمون، الدغموس وأنواع أخرى. بيع بالتقسيط وبالجملة بأثمنة مناسبة وجودة مضمونة.",
  phoneDisplay: "+212 652-273665",
  phoneIntl: "+212652273665",
  whatsapp: "https://wa.me/212652273665",
} as const;

export function waLink(message: string): string {
  return `${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const stores = [
  {
    id: "store-1",
    name: "المتجر الرئيسي",
    area: "بني ملال",
    lat: 32.356245,
    lng: -6.35551,
    mapsUrl: "https://maps.app.goo.gl/ikcdUsS9hn2aDeXt9",
    embedUrl:
      "https://maps.google.com/maps?q=32.356245,-6.355510&z=16&hl=ar&output=embed",
  },
  {
    id: "store-2",
    name: "الفرع الثاني",
    area: "جهة بني ملال - خنيفرة",
    lat: 32.205531,
    lng: -6.838894,
    mapsUrl: "https://maps.app.goo.gl/gxYXMvR9xYp7WGjBA",
    embedUrl:
      "https://maps.google.com/maps?q=32.205531,-6.838894&z=16&hl=ar&output=embed",
  },
] as const;

export const navLinks = [
  { href: "#products", label: "منتجاتنا" },
  { href: "#story", label: "قصتنا" },
  { href: "#services", label: "خدماتنا" },
  { href: "#stores", label: "متاجرنا" },
  { href: "#contact", label: "تواصل معنا" },
] as const;
