type Product = {
  name: string;
  type: string;
  price: string;
  image: string;
};

export const images = {
  hero: "/hero.png",
  chair:
    "/volume-chair.png",
  table:
    "/fold-table.png",
  sofa: "/arc-sofa.png",
  workshop:
    "/studio.png",
  lounge:
    "/structure.png",
  dining:
    "/space-1.png",
  detail:
    "/space-2.png",
  craft:
    "https://images.unsplash.com/photo-1549497538-303791108f95?auto=format&fit=crop&w=1200&q=85",
};

export const products: Product[] = [
  {
    name: "Volume chair",
    type: "Lounge chair · Natural oak / wool",
    price: "€1,240",
    image: images.chair,
  },
  {
    name: "Fold table",
    type: "Coffee table · Oiled European oak",
    price: "€890",
    image: images.table,
  },
  {
    name: "Arc sofa",
    type: "Three-seat sofa · Oat bouclé",
    price: "€3,800",
    image: images.sofa,
  },
];
