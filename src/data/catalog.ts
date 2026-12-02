import {
  Shirt,
  Flower2,
  Flame,
  Leaf,
  Coffee,
  Gem,
  House,
  Gift,
} from "lucide-react";
import type { Category, Product } from "../types";

export const categories: Category[] = [
  {
    slug: "kiyim-va-matolar",
    name: "Kiyim va matolar",
    icon: Shirt,
    blurb: "Sari, kurta, dupatta va tabiiy ipak matolar — to'g'ridan-to'g'ri Hindistondan.",
  },
  {
    slug: "kosmetika-va-parvarish",
    name: "Kosmetika va parvarish",
    icon: Flower2,
    blurb: "Himalaya, Biotique va boshqa hind brendlarining asl kosmetikasi.",
  },
  {
    slug: "xushboy-tutatqilar",
    name: "Xushbo'y tutatqilar",
    icon: Flame,
    blurb: "Satya Nag Champa va an'anaviy hind tutatqilari.",
  },
  {
    slug: "ayurveda-va-salomatlik",
    name: "Ayurveda va salomatlik",
    icon: Leaf,
    blurb: "Ayurveda an'anasiga asoslangan o'simlik mahsulotlari va moylar.",
  },
  {
    slug: "choy-va-ziravorlar",
    name: "Choy va ziravorlar",
    icon: Coffee,
    blurb: "Masala chai, Assam, Darjeeling choylari va hind ziravorlari.",
  },
  {
    slug: "taqinchoqlar",
    name: "Taqinchoqlar",
    icon: Gem,
    blurb: "Qo'lda yasalgan jhumka sirg'alar, bilakuzuklar va bindi to'plamlari.",
  },
  {
    slug: "uy-uchun-mahsulotlar",
    name: "Uy uchun mahsulotlar",
    icon: House,
    blurb: "Dasturxonlar, yostiq jildlari va uy uchun hind bezaklari.",
  },
  {
    slug: "sovga-toplamlari",
    name: "Sovg'a to'plamlari",
    icon: Gift,
    blurb: "Tayyor sovg'a to'plamlari — bayram qadoqlash bilan.",
  },
];

export const categoryBySlug = new Map(categories.map((c) => [c.slug, c]));

/**
 * ⚠️ DEMO MA'LUMOT. Original saytdagi 5 ta mahsulot (sari, Himalaya
 * kremi, tutatqi, choy, sirg'a) aslidek saqlangan. Qolganlari
 * kategoriya sahifalari bo'sh ko'rinmasligi uchun qo'shilgan demo
 * yozuvlar — haqiqiy assortiment bilan almashtiring.
 */
export const products: Product[] = [
  {
    slug: "tabiiy-ipakdan-sari",
    name: "Tabiiy ipakdan sari",
    category: "kiyim-va-matolar",
    price: 1_290_000,
    oldPrice: 1_490_000,
    rating: 4.9,
    reviews: 128,
    image: "/img/saree.jpg",
    alt: "Oltin hoshiyali qizil ipak sari",
    tag: "Xit savdo",
    inStock: true,
    description:
      "Banaras an'anasida qo'lda to'qilgan tabiiy ipak sari. Oltin rangli zari hoshiya, 5.5 metr uzunlik va mos blauza matosi bilan.",
    specs: [
      { label: "Mato", value: "100% tabiiy ipak" },
      { label: "Uzunlik", value: "5.5 m + 0.8 m blauza" },
      { label: "Ishlab chiqarilgan", value: "Varanasi, Hindiston" },
      { label: "Parvarish", value: "Faqat quruq tozalash" },
    ],
  },
  {
    slug: "himalaya-yuz-kremi-50ml",
    name: "Himalaya yuz kremi (50 ml)",
    category: "kosmetika-va-parvarish",
    price: 89_000,
    rating: 4.8,
    reviews: 342,
    image: "/img/cream.jpg",
    alt: "Himalaya brendining yuz kremi qutisi",
    tag: "Original",
    inStock: true,
    description:
      "Himalaya Herbals namlantiruvchi yuz kremi. Kunduzgi va kechki parvarish uchun, barcha teri turlariga mos.",
    specs: [
      { label: "Hajm", value: "50 ml" },
      { label: "Teri turi", value: "Barcha turlar" },
      { label: "Brend", value: "Himalaya Herbals" },
      { label: "Saqlash muddati", value: "Qadoqda ko'rsatilgan" },
    ],
  },
  {
    slug: "satya-nag-champa-15g",
    name: "Satya Nag Champa tutatqisi (15 g)",
    category: "xushboy-tutatqilar",
    price: 35_000,
    rating: 4.9,
    reviews: 647,
    image: "/img/incense.jpg",
    alt: "Satya Nag Champa tutatqi tayoqchalari qadog'i",
    inStock: true,
    description:
      "Dunyoda eng ko'p sotiladigan hind tutatqisi. Bir qadoqda ~15 tayoqcha, har biri 30–40 daqiqa yonadi.",
    specs: [
      { label: "Og'irlik", value: "15 g (~15 tayoqcha)" },
      { label: "Yonish vaqti", value: "30–40 daqiqa" },
      { label: "Brend", value: "Satya Sai Baba" },
      { label: "Hid", value: "Nag Champa" },
    ],
  },
  {
    slug: "masala-chai-100g",
    name: "Hind choyi Masala Chai (100 g)",
    category: "choy-va-ziravorlar",
    price: 79_000,
    rating: 4.8,
    reviews: 219,
    image: "/img/chai.jpg",
    alt: "Masala chai choy aralashmasi va ziravorlar",
    inStock: true,
    description:
      "Assam choyi asosida, kardamon, dolchin, zanjabil va qalampir aralashmasi. Sut bilan damlash uchun klassik retsept.",
    specs: [
      { label: "Og'irlik", value: "100 g" },
      { label: "Asos", value: "Assam qora choyi" },
      { label: "Ziravorlar", value: "Kardamon, dolchin, zanjabil" },
      { label: "Damlash", value: "Sut bilan, 5–7 daqiqa" },
    ],
  },
  {
    slug: "jhumka-sirgalari",
    name: "Jhumka sirg'alari (qo'l ishi)",
    category: "taqinchoqlar",
    price: 249_000,
    oldPrice: 299_000,
    rating: 4.9,
    reviews: 96,
    image: "/img/earrings.jpg",
    alt: "Qo'lda yasalgan oltin rangli jhumka sirg'alar",
    inStock: true,
    description:
      "Rajasthan ustalari qo'lida yasalgan an'anaviy jhumka sirg'alar. Yengil qotishma, oltin qoplama.",
    specs: [
      { label: "Material", value: "Jez qotishma, oltin qoplama" },
      { label: "Uzunlik", value: "5.5 sm" },
      { label: "Og'irlik", value: "18 g (juft)" },
      { label: "Ishlab chiqarilgan", value: "Jaipur, Hindiston" },
    ],
  },

  /* ---- Quyidagilar demo yozuvlar: kategoriyalar bo'sh qolmasligi uchun ---- */
  {
    slug: "paxta-kurta-ayollar",
    name: "Paxta kurta (ayollar uchun)",
    category: "kiyim-va-matolar",
    price: 349_000,
    rating: 4.7,
    reviews: 54,
    image: "/img/saree.jpg",
    alt: "Naqshli paxta kurta",
    inStock: true,
    description: "Yengil paxta kurta, kundalik kiyim uchun. S–XXL o'lchamlar.",
    specs: [
      { label: "Mato", value: "100% paxta" },
      { label: "O'lchamlar", value: "S, M, L, XL, XXL" },
    ],
  },
  {
    slug: "biotique-shampun",
    name: "Biotique o'simlik shampuni (200 ml)",
    category: "kosmetika-va-parvarish",
    price: 72_000,
    rating: 4.6,
    reviews: 188,
    image: "/img/cream.jpg",
    alt: "Biotique o'simlik shampuni flakoni",
    inStock: true,
    description: "Sulfatsiz, o'simlik asosidagi shampun. Barcha soch turlariga.",
    specs: [
      { label: "Hajm", value: "200 ml" },
      { label: "Brend", value: "Biotique" },
    ],
  },
  {
    slug: "sandal-tutatqi-konusi",
    name: "Sandal tutatqi konuslari (12 dona)",
    category: "xushboy-tutatqilar",
    price: 42_000,
    rating: 4.7,
    reviews: 73,
    image: "/img/incense.jpg",
    alt: "Sandal daraxti hidli tutatqi konuslari",
    inStock: true,
    description: "Sandal daraxti hidli konus tutatqilar, 12 dona qadoqda.",
    specs: [
      { label: "Soni", value: "12 dona" },
      { label: "Hid", value: "Sandal" },
    ],
  },
  {
    slug: "ashwagandha-kapsula",
    name: "Ashwagandha kapsulalari (60 dona)",
    category: "ayurveda-va-salomatlik",
    price: 145_000,
    rating: 4.7,
    reviews: 131,
    image: "/img/cream.jpg",
    alt: "Ashwagandha o'simlik kapsulalari qutisi",
    tag: "Original",
    inStock: true,
    description:
      "Ayurveda an'anasida qo'llaniladigan ashwagandha ildizi ekstrakti. Oziq-ovqat qo'shimchasi.",
    specs: [
      { label: "Soni", value: "60 kapsula" },
      { label: "Tarkib", value: "Withania somnifera ekstrakti" },
    ],
  },
  {
    slug: "kokos-moyi-sovuq-presslangan",
    name: "Kokos moyi, sovuq presslangan (250 ml)",
    category: "ayurveda-va-salomatlik",
    price: 68_000,
    rating: 4.8,
    reviews: 95,
    image: "/img/cream.jpg",
    alt: "Sovuq presslangan kokos moyi bankasi",
    inStock: true,
    description: "Kerala kokoslaridan sovuq presslangan moy. Soch va teri uchun.",
    specs: [
      { label: "Hajm", value: "250 ml" },
      { label: "Ishlab chiqarilgan", value: "Kerala, Hindiston" },
    ],
  },
  {
    slug: "darjeeling-choy-100g",
    name: "Darjeeling choyi, birinchi yig'im (100 g)",
    category: "choy-va-ziravorlar",
    price: 125_000,
    rating: 4.9,
    reviews: 64,
    image: "/img/chai.jpg",
    alt: "Darjeeling qora choyi bargi",
    inStock: true,
    description: "Darjeeling tog'laridan birinchi yig'im qora choy.",
    specs: [
      { label: "Og'irlik", value: "100 g" },
      { label: "Yig'im", value: "First flush" },
    ],
  },
  {
    slug: "ziravor-toplami-5ta",
    name: "Hind ziravorlari to'plami (5 ta)",
    category: "choy-va-ziravorlar",
    price: 98_000,
    rating: 4.7,
    reviews: 112,
    image: "/img/chai.jpg",
    alt: "Besh xil hind ziravori to'plami",
    inStock: false,
    description:
      "Zira, kurkuma, kardamon, dolchin va garam masala — har biri 50 g.",
    specs: [{ label: "Tarkib", value: "5 × 50 g" }],
  },
  {
    slug: "bilakuzuk-toplami",
    name: "Rangli bilakuzuk to'plami (12 dona)",
    category: "taqinchoqlar",
    price: 89_000,
    rating: 4.6,
    reviews: 47,
    image: "/img/earrings.jpg",
    alt: "Rangli shisha bilakuzuklar to'plami",
    inStock: true,
    description: "An'anaviy hind shisha bilakuzuklari, 12 dona to'plamda.",
    specs: [{ label: "Soni", value: "12 dona" }],
  },
  {
    slug: "dasturxon-blok-print",
    name: "Blok-print dasturxon (150×220 sm)",
    category: "uy-uchun-mahsulotlar",
    price: 215_000,
    rating: 4.8,
    reviews: 38,
    image: "/img/saree.jpg",
    alt: "Qo'lda blok-print qilingan paxta dasturxon",
    inStock: true,
    description: "Jaipurda qo'lda blok-print qilingan paxta dasturxon.",
    specs: [
      { label: "O'lcham", value: "150 × 220 sm" },
      { label: "Mato", value: "100% paxta" },
    ],
  },
  {
    slug: "yostiq-jildi-juft",
    name: "Naqshli yostiq jildi (juft)",
    category: "uy-uchun-mahsulotlar",
    price: 134_000,
    rating: 4.6,
    reviews: 29,
    image: "/img/saree.jpg",
    alt: "Hind naqshli yostiq jildlari",
    inStock: true,
    description: "Hind naqshlari bilan bezatilgan paxta yostiq jildlari, 2 dona.",
    specs: [{ label: "O'lcham", value: "45 × 45 sm" }],
  },
  {
    slug: "sovga-toplami-choy-tutatqi",
    name: "Sovg'a to'plami: choy + tutatqi",
    category: "sovga-toplamlari",
    price: 189_000,
    oldPrice: 225_000,
    rating: 4.9,
    reviews: 71,
    image: "/img/chai.jpg",
    alt: "Choy va tutatqidan iborat sovg'a to'plami",
    tag: "Sovg'a",
    inStock: true,
    description:
      "Masala chai (100 g), Nag Champa tutatqisi va keramik piyola — bayram qadog'ida.",
    specs: [
      { label: "Tarkib", value: "Choy, tutatqi, piyola" },
      { label: "Qadoq", value: "Bayram qadog'i kiritilgan" },
    ],
  },
  {
    slug: "sovga-toplami-parvarish",
    name: "Sovg'a to'plami: parvarish",
    category: "sovga-toplamlari",
    price: 245_000,
    rating: 4.7,
    reviews: 43,
    image: "/img/cream.jpg",
    alt: "Teri parvarishi mahsulotlaridan sovg'a to'plami",
    inStock: true,
    description: "Yuz kremi, kokos moyi va sovun — sovg'a qadog'ida.",
    specs: [{ label: "Tarkib", value: "Krem, moy, sovun" }],
  },
];

export const productBySlug = new Map(products.map((p) => [p.slug, p]));

export const popularProducts = products.slice(0, 5);

export function productsByCategory(slug: string) {
  return products.filter((p) => p.category === slug);
}

/** Oddiy matnli qidiruv — nom, tavsif va kategoriya bo'yicha */
export function searchProducts(query: string): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return products.filter((p) => {
    const cat = categoryBySlug.get(p.category)?.name ?? "";
    return (
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      cat.toLowerCase().includes(q)
    );
  });
}
