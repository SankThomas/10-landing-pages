export type Product = {
  name: string;
  location: string;
  ingredients: string[],
  description: string;
  price: string;
  weight: string;
  image: string;
};

export const products: Product[] = [
  {
    name: "Daybreak",
    location: "Brazil + Colombia",
    ingredients: ["Chocolate", "Caramel", "Hazelnut"],
    description: "Our dependable, full-bodied house blend. Especially lovely with milk.",
    price: "$12.00",
    weight: "250 G",
    image: "/daybreak.png"
  },
  {
    name: "A little brighter",
    location: "Ethiopia",
    ingredients: ["Bergamot", "Apricot", "Honey"],
    description: "A washed single origin with a clean, tea-like finish. Made for slow filter mornings.",
    price: "$20.00",
    weight: "250 G",
    image: "/apricot.png"
  },
  {
    name: "Easy does it",
    location: "Colombia",
    ingredients: ["Cocoa", "Red apple", "Toffee"],
    description: "Sugarcane-process decaf. All the comfort of a good cup, at any hour.",
    price: "$19.00",
    weight: "250 G",
    image: "/decaf.png"
  },
];

export const recipes = [
  {
    title: "The slow morning",
    eyebrow: "V60 / 3 minutes",
    copy: "15 g coffee · 250 g water · Medium-fine grind. A bright, clear cup with a little room for ritual.",
    image: "/slow-morning.png"
  },
  {
    title: "The table for two",
    eyebrow: "Cafetiere / 4 minutes",
    copy: "30 g coffee · 500 g water · Coarse grind. Full-bodied, forgiving, and made for sharing.",
    image: "/table-for-two.png"
  },
  {
    title: "The little pick-me-up",
    eyebrow: "Espresso / 28 seconds",
    copy: "18 g in · 36 g out · Fine grind. Start here, taste, and adjust until it makes you smile.",
    image: "/pick-me-up.png"
  },
];
