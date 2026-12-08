export type Product = {
  name: string;
  note: string;
  price: string;
  image: string;
  roast: string;
};

export const products: Product[] = [
  {
    name: "Daybreak",
    note: "Chocolate, Caramel, Hazelnut",
    price: "$18.00",
    roast: "Medium roast",
    image:
      "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "A little brighter",
    note: "Citrus, Stone Fruit, Honey",
    price: "$20.00",
    roast: "Light roast",
    image:
      "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Easy does it",
    note: "Cocoa, Brown Sugar, Almond",
    price: "$19.00",
    roast: "Medium roast",
    image:
      "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=900&q=85",
  },
];

export const rituals = [
  {
    title: "The slow morning",
    copy: "A little more time, a little more ritual.",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "The cafe for now",
    copy: "A gathering place for good coffee and good people.",
    image:
      "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "The little pick-me-up",
    copy: "Just what you need to make a good day better.",
    image:
      "https://images.unsplash.com/photo-1511081692775-05d0f180a065?auto=format&fit=crop&w=900&q=85",
  },
];
