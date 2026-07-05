export type Product = {
  id: string;
  name: string;
  latinName: string;
  description: string;
  image: string;
  alt: string;
  badge?: string;
  notes: string[];
};

export const products: Product[] = [
  {
    id: "sidr",
    name: "عسل السدر",
    latinName: "Sidr Honey",
    description:
      "ملك الأعسال. لون عنبري داكن ومذاق غني يدوم، يُجنى من أزهار شجرة السدر المباركة.",
    image: "/images/sidr-honey.webp",
    alt: "برطمان عسل السدر الفاخر بلون عنبري داكن مع أغصان السدر",
    badge: "الأكثر طلباً",
    notes: ["قوام كثيف", "مذاق غني", "قيمة غذائية عالية"],
  },
  {
    id: "mountain-herbs",
    name: "عسل أعشاب الجبل",
    latinName: "Mountain Herbs Honey",
    description:
      "خلاصة الزعتر والإكليل وأزهار الجبال البرية، بنكهة عطرية تحمل نقاء مرتفعات الأطلس.",
    image: "/images/mountain-herbs-honey.webp",
    alt: "برطمان عسل أعشاب الجبل الذهبي محاط بالزعتر البري وأزهار الجبل",
    notes: ["نكهة عطرية", "أعشاب برية", "من مرتفعات الأطلس"],
  },
  {
    id: "lemon-blossom",
    name: "عسل الليمون",
    latinName: "Citrus Blossom Honey",
    description:
      "من أزهار حقول الحوامض، عسل ذهبي فاتح بنكهة منعشة ورائحة زهر الليمون الزكية.",
    image: "/images/lemon-blossom-honey.webp",
    alt: "برطمان عسل الليمون الذهبي الفاتح مع أزهار الحوامض والليمون الطازج",
    notes: ["نكهة منعشة", "لون ذهبي فاتح", "رائحة زكية"],
  },
  {
    id: "daghmous",
    name: "عسل الدغموس",
    latinName: "Daghmous Honey",
    description:
      "العسل الحر الشهير بقوته. يُجنى من صبار الدغموس الصحراوي، بمذاق حار مميز وفوائد عظيمة.",
    image: "/images/daghmous-honey.webp",
    alt: "برطمان عسل الدغموس الداكن مع نبتة الدغموس الصبارية الصحراوية",
    badge: "نادر وقوي",
    notes: ["مذاق حار مميز", "من الصحراء المغربية", "شهرة عالمية"],
  },
  {
    id: "eucalyptus",
    name: "عسل الأوكالبتوس",
    latinName: "Eucalyptus Honey",
    description:
      "من غابات الكاليتوس، عسل بنكهة منعشة مميزة، الرفيق المفضل لراحة الحلق والتنفس.",
    image: "/images/eucalyptus-honey.webp",
    alt: "برطمان عسل الأوكالبتوس مع أوراق الكاليتوس الخضراء",
    notes: ["منعش للحلق", "نكهة مميزة", "من غابات الكاليتوس"],
  },
  {
    id: "pure-natural",
    name: "عسل حر طبيعي",
    latinName: "Pure Natural Honey",
    description:
      "تشكيلة أعسال حرة متعددة الأزهار مباشرة من مناحلنا، وأنواع أخرى موسمية اسألونا عنها.",
    image: "/images/pure-natural-honey.webp",
    alt: "برطمان عسل حر طبيعي متعدد الأزهار مع قطع شمع العسل",
    notes: ["متعدد الأزهار", "أنواع موسمية", "مباشرة من المنحل"],
  },
];
