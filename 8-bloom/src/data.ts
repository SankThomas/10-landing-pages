export type Product = {
  name: string;
  detail: string;
  price: string;
  tone: string;
  kind: "cleanser" | "moisturizer" | "serum";
};

export const products: Product[] = [
  {
    name: "Fresh Start cleanser",
    detail: "A gentle, creamy daily wash with aloe and oat.",
    price: "$24",
    tone: "sage",
    kind: "cleanser",
  },
  {
    name: "Daily Dew moisturizer",
    detail: "Lightweight hydration for soft, comfortable skin.",
    price: "$28",
    tone: "sand",
    kind: "moisturizer",
  },
  {
    name: "Green Light serum",
    detail: "A brightening drop of calm, fresh hydration.",
    price: "$32",
    tone: "leaf",
    kind: "serum",
  },
];

export const faqs = [
  [
    "How does Bloom help my skin?",
    "We make gentle formulas with effective plant ingredients, designed to support your everyday routine without making it complicated.",
  ],
  [
    "Where do I start?",
    "Start with Fresh Start cleanser and Daily Dew moisturizer. Add Green Light serum when your skin is ready for a little extra glow.",
  ],
  [
    "Are your products vegan?",
    "Yes. Every Bloom formula is vegan, cruelty-free, and made with ingredients chosen for their kindness to skin and the planet.",
  ],
];
