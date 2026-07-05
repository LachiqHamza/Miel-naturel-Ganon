import type { Metadata, Viewport } from "next";
import { Amiri, Cairo } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";
import { site } from "@/lib/site";

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-amiri",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Miel Naturel Ganoun | عسل مغربي أصلي مباشرة من مناحلنا",
    template: "%s | Miel Naturel Ganoun",
  },
  description: site.description,
  keywords: [
    "عسل أصلي",
    "عسل مغربي",
    "عسل السدر",
    "عسل الدغموس",
    "عسل أعشاب الجبل",
    "عسل الليمون",
    "بيع العسل بالجملة",
    "miel naturel maroc",
    "miel de jujubier",
    "miel d'euphorbe",
  ],
  openGraph: {
    type: "website",
    locale: "ar_MA",
    url: site.url,
    siteName: site.name,
    title: "Miel Naturel Ganoun | عسل مغربي أصلي مباشرة من مناحلنا",
    description: site.tagline,
    images: [
      {
        url: "/images/og.jpg",
        width: 1200,
        height: 630,
        alt: "برطمان عسل طبيعي فاخر من Miel Naturel Ganoun",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Miel Naturel Ganoun | عسل مغربي أصلي",
    description: site.tagline,
    images: ["/images/og.jpg"],
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#d6931e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${amiri.variable} ${cairo.variable} antialiased`}
    >
      <body className="min-h-screen">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
