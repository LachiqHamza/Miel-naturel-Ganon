import { waLink } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

export default function WhatsAppButton() {
  return (
    <a
      href={waLink("السلام عليكم، أود الاستفسار عن منتجات العسل 🍯")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل معنا عبر واتساب"
      className="wa-pulse fixed bottom-6 left-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-luxe transition-transform duration-300 hover:scale-110 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]/50"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
