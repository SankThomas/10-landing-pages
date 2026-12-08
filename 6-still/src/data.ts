export type Feature = { eyebrow: string; title: string; body: string };

export const features: Feature[] = [
  {
    eyebrow: "A calmer morning",
    title: "Find a softer start.",
    body: "A five-minute ritual with a little more room to breathe.",
  },
  {
    eyebrow: "A softer middle",
    title: "Make space for what matters.",
    body: "Pause between meetings, decisions, and everything else.",
  },
  {
    eyebrow: "An easier evening",
    title: "Let the day settle.",
    body: "A gentle way to close the loop before bed.",
  },
];

export const practices = [
  { label: "Room to breathe", time: "05 min", art: "room-art" },
  { label: "Come back to your body", time: "08 min", art: "body-art" },
  { label: "You're allowed to pause", time: "03 min", art: "pause-art" },
];
