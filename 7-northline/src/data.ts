export type Project = {
  title: string;
  type: string;
  location: string;
  year: string;
  image: string;
  description: string;
};

export const projects: Project[] = [
  {
    title: "Dune House",
    type: "Private residence",
    location: "Skagen, Denmark",
    year: "2024",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=85",
    description:
      "A quiet home shaped by the wind, the light, and the soft edge of the sea.",
  },
  {
    title: "The Common Room",
    type: "Civic / Culture",
    location: "Aarhus, Denmark",
    year: "2023",
    image:
      "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1400&q=85",
    description:
      "A warm public room for learning, gathering, and finding a slower rhythm.",
  },
  {
    title: "Foundry Works",
    type: "Workplace",
    location: "Copenhagen, Denmark",
    year: "2022",
    image:
      "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1400&q=85",
    description:
      "An old workshop made useful again with honest materials and generous daylight.",
  },
];

export const principles = [
  [
    "01",
    "Architecture",
    "Places that belong to their context, not just their address.",
  ],
  ["02", "Interiors", "Material, light, and movement made to feel inevitable."],
  [
    "03",
    "Transformation",
    "Adaptive work that gives existing structures another life.",
  ],
  [
    "04",
    "Strategy & feasibility",
    "Clear decisions that make ambitious work possible.",
  ],
];
