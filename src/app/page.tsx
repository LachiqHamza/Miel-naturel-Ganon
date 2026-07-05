import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HoneyBand from "@/components/HoneyBand";
import Marquee from "@/components/Marquee";
import Navbar from "@/components/Navbar";
import Products from "@/components/Products";
import Services from "@/components/Services";
import Stores from "@/components/Stores";
import Story from "@/components/Story";
import TrustBar from "@/components/TrustBar";
import WhatsAppButton from "@/components/WhatsAppButton";
import CustomCursor from "@/components/fx/CustomCursor";
import GsapFX from "@/components/fx/GsapFX";
import ScrollProgress from "@/components/fx/ScrollProgress";
import { products } from "@/lib/products";
import { site, stores } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: site.url,
      description: site.tagline,
      logo: `${site.url}/images/og.jpg`,
      contactPoint: {
        "@type": "ContactPoint",
        telephone: site.phoneIntl,
        contactType: "customer service",
        availableLanguage: ["ar", "fr"],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      inLanguage: "ar",
      publisher: { "@id": `${site.url}/#organization` },
    },
    ...stores.map((store, i) => ({
      "@type": "Store",
      "@id": `${site.url}/#${store.id}`,
      name: `${site.name} — ${store.name}`,
      url: site.url,
      telephone: site.phoneIntl,
      parentOrganization: { "@id": `${site.url}/#organization` },
      geo: {
        "@type": "GeoCoordinates",
        latitude: store.lat,
        longitude: store.lng,
      },
      hasMap: store.mapsUrl,
      address: {
        "@type": "PostalAddress",
        addressRegion: store.area,
        addressCountry: "MA",
      },
      position: i + 1,
    })),
    {
      "@type": "ItemList",
      "@id": `${site.url}/#products`,
      name: "منتجات العسل",
      itemListElement: products.map((product, i) => ({
        "@type": "Product",
        position: i + 1,
        name: product.name,
        alternateName: product.latinName,
        description: product.description,
        image: `${site.url}${product.image}`,
        brand: { "@id": `${site.url}/#organization` },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CustomCursor />
      <ScrollProgress />
      <GsapFX />
      <Navbar />
      <main>
        <Hero />
        <div className="relative z-20 -mt-6">
          <Marquee />
        </div>
        <TrustBar />
        <Products />
        <Story />
        <HoneyBand />
        <Services />
        <Stores />
        <ContactCTA />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
